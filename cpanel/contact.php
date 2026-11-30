<?php
// Contact form endpoint for cPanel hosting. Mirrors app/api/contact/route.ts:
// same validation rules, honeypot, minimum fill time, per-IP rate limit and escaping.
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

const MAX_BODY_BYTES = 20000;
const MIN_FILL_TIME_MS = 3000;
const RATE_LIMIT = 5;          // requests
const RATE_WINDOW = 600;       // seconds (10 minutes)

const MSG_SUCCESS = 'Thank you. We will reply within one working day.';
const MSG_ERROR = 'Sorry, we could not send your message just now.';
const MSG_RATE = 'Too many requests. Please wait a few minutes and try again.';

const COMPANY_SIZES = ['1-10', '11-50', '51-200', '201-1000', '1000+'];
const INDUSTRIES = ['Finance and fintech', 'Healthcare', 'Software and SaaS', 'Education',
    'Retail and e-commerce', 'Manufacturing', 'Other'];
const SERVICES = [
    'snapshot' => 'Free Cyber Risk Snapshot',
    'foundation' => 'Foundation plan',
    'managed' => 'Managed plan',
    'complete' => 'Complete plan',
    'audit' => 'Process or technical audit',
    'vciso' => 'vCISO or vDPO',
    'dpdp' => 'DPDP readiness',
    'ai' => 'AI services',
    'other' => 'Something else',
];

function respond(array $body, int $status = 200): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function e(string $s): string
{
    return htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

/** Removes line breaks so a value cannot inject extra mail headers. */
function single_line(string $s): string
{
    return trim(preg_replace('/[\r\n\t]+/', ' ', $s) ?? '');
}

function str_field(array $in, string $key): ?string
{
    if (!array_key_exists($key, $in) || !is_string($in[$key])) {
        return null;
    }
    return trim($in[$key]);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(['ok' => false, 'error' => 'Method not allowed.'], 405);
}

// ---- Rate limit (per IP, stored in a small file outside the web root when possible) ----
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rlFile = rtrim(sys_get_temp_dir(), '/') . '/zytech-contact-' . hash('sha256', $ip . __DIR__);
$now = time();
$hits = [];
if (is_readable($rlFile)) {
    $hits = array_filter(
        array_map('intval', explode(',', (string) file_get_contents($rlFile))),
        fn (int $t) => $t > $now - RATE_WINDOW
    );
}
if (count($hits) >= RATE_LIMIT) {
    header('Retry-After: ' . (min($hits) + RATE_WINDOW - $now));
    respond(['ok' => false, 'error' => MSG_RATE], 429);
}
$hits[] = $now;
@file_put_contents($rlFile, implode(',', $hits), LOCK_EX);

// ---- Parse ----
$raw = file_get_contents('php://input', false, null, 0, MAX_BODY_BYTES + 1);
if ($raw === false || strlen($raw) > MAX_BODY_BYTES) {
    respond(['ok' => false, 'error' => 'Your message is too long.'], 413);
}
$in = json_decode($raw, true);
if (!is_array($in)) {
    respond(['ok' => false, 'error' => 'Invalid request.'], 400);
}

// ---- Validate (same rules and messages as lib/contact-schema.ts) ----
$errors = [];
$len = fn (string $s) => mb_strlen($s, 'UTF-8');

$name = str_field($in, 'name');
if ($name === null || $len($name) < 2) {
    $errors['name'] = 'Please enter your name.';
} elseif ($len($name) > 100) {
    $errors['name'] = 'Please keep your name under 100 characters.';
}

$email = str_field($in, 'email');
if ($email === null || $len($email) > 200 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = 'Please enter a valid work email address.';
}

$phone = str_field($in, 'phone') ?? '';
if ($phone !== '' && !preg_match('/^\+?[\d\s()-]{7,25}$/', $phone)) {
    $errors['phone'] = 'Please enter a valid phone number.';
}

$company = str_field($in, 'company');
if ($company === null || $company === '') {
    $errors['company'] = 'Please enter your company name.';
} elseif ($len($company) > 150) {
    $errors['company'] = 'Please keep the company name under 150 characters.';
}

$companySize = str_field($in, 'companySize');
if (!in_array($companySize, COMPANY_SIZES, true)) {
    $errors['companySize'] = 'Please choose your company size.';
}

$industry = str_field($in, 'industry');
if (!in_array($industry, INDUSTRIES, true)) {
    $errors['industry'] = 'Please choose your industry.';
}

$service = str_field($in, 'service');
if ($service === null || !array_key_exists($service, SERVICES)) {
    $errors['service'] = 'Please choose a service.';
}

$message = str_field($in, 'message');
if ($message === null || $len($message) < 10) {
    $errors['message'] = 'Please tell us a little more (at least 10 characters).';
} elseif ($len($message) > 5000) {
    $errors['message'] = 'Please keep your message under 5000 characters.';
}

if (($in['consent'] ?? null) !== true) {
    $errors['consent'] = 'Please agree to the privacy policy so we can reply.';
}

$elapsed = $in['elapsedMs'] ?? null;
if (!is_int($elapsed) || $elapsed < 0) {
    $errors['elapsedMs'] = 'Invalid input.';
}

if ($errors) {
    respond(['ok' => false, 'error' => 'Please check the highlighted fields.', 'fieldErrors' => $errors], 400);
}

// Honeypot filled: almost certainly a bot. Pretend success so it learns nothing.
$website = $in['website'] ?? '';
if (is_string($website) && trim($website) !== '') {
    respond(['ok' => true, 'message' => MSG_SUCCESS]);
}

if ($elapsed < MIN_FILL_TIME_MS) {
    respond(['ok' => false, 'error' => 'That was very quick. Please check your details and send again.'], 400);
}

// ---- Send ----
$configFile = __DIR__ . '/contact-config.php';
$config = is_readable($configFile) ? require $configFile : [];
$to = array_values(array_filter(array_map('trim', explode(',', (string) ($config['to'] ?? '')))));
$from = single_line((string) ($config['from'] ?? ''));
$fromName = single_line((string) ($config['from_name'] ?? 'Website'));
$resendKey = trim((string) ($config['resend_api_key'] ?? ''));

if (!$to || !filter_var($from, FILTER_VALIDATE_EMAIL) || str_contains($to[0], 'your-domain.com')) {
    error_log('[contact] contact-config.php is not filled in');
    respond(['ok' => false, 'error' => MSG_ERROR], 500);
}

$rows = [
    'Name' => $name,
    'Work email' => $email,
    'Phone' => $phone !== '' ? $phone : 'Not given',
    'Company' => $company,
    'Company size' => $companySize,
    'Industry' => $industry,
    'Service of interest' => SERVICES[$service],
    'Consent to privacy policy' => 'Yes',
];
$submitted = gmdate('Y-m-d\TH:i:s\Z');
$subject = mb_substr(single_line("Website enquiry from $name ($company)"), 0, 200, 'UTF-8');

$htmlRows = '';
$textRows = '';
foreach ($rows as $k => $v) {
    $htmlRows .= '<tr><td style="font-weight:bold;vertical-align:top">' . e($k) . '</td><td>' . e($v) . "</td></tr>\n";
    $textRows .= "$k: $v\n";
}
$html = '<!doctype html><html><body style="font-family:Arial,sans-serif;color:#0E2A33">'
    . '<h2 style="margin:0 0 12px">New website enquiry</h2>'
    . '<table cellpadding="6" style="border-collapse:collapse">' . $htmlRows . '</table>'
    . '<h3 style="margin:16px 0 6px">Message</h3><p style="white-space:pre-wrap">' . e($message) . '</p>'
    . '<p style="color:#4B6068;font-size:12px">Submitted ' . e($submitted) . '. Reply to this email to respond directly.</p>'
    . '</body></html>';
$text = $textRows . "\nMessage:\n$message\n\nSubmitted $submitted";

$firstName = preg_split('/\s+/', $name)[0] ?: $name;
$replySubject = 'We have received your enquiry | Zytech';
$replyText = "Hello $firstName,\n\nThank you for contacting Zytech. We have received your enquiry and will reply within one working day.\n\nIf your enquiry is urgent, reply to this email.\n\nZytech: Find. Fix. Prove.";
$replyHtml = '<!doctype html><html><body style="font-family:Arial,sans-serif;color:#0E2A33;line-height:1.6">'
    . '<p>Hello ' . e($firstName) . ',</p>'
    . '<p>Thank you for contacting Zytech. We have received your enquiry and will reply within one working day.</p>'
    . '<p>If your enquiry is urgent, reply to this email.</p>'
    . '<p style="color:#4B6068">Zytech: Find. Fix. Prove.</p></body></html>';

function send_resend(string $key, string $from, array $to, string $replyTo, string $subject, string $html, string $text): bool
{
    $ch = curl_init('https://api.resend.com/emails');
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 15,
        CURLOPT_HTTPHEADER => ['Authorization: Bearer ' . $key, 'Content-Type: application/json'],
        CURLOPT_POSTFIELDS => json_encode([
            'from' => $from, 'to' => $to, 'reply_to' => $replyTo,
            'subject' => $subject, 'html' => $html, 'text' => $text,
        ]),
    ]);
    $ok = curl_exec($ch) !== false && curl_getinfo($ch, CURLINFO_RESPONSE_CODE) < 300;
    curl_close($ch);
    return $ok;
}

function send_mail(string $from, string $fromName, array $to, string $replyTo, string $subject, string $html, string $text): bool
{
    $boundary = 'b' . bin2hex(random_bytes(12));
    $headers = [
        'From: ' . mb_encode_mimeheader($fromName, 'UTF-8') . " <$from>",
        "Reply-To: $replyTo",
        'MIME-Version: 1.0',
        "Content-Type: multipart/alternative; boundary=\"$boundary\"",
    ];
    $body = "--$boundary\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
        . chunk_split(base64_encode($text))
        . "--$boundary\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
        . chunk_split(base64_encode($html))
        . "--$boundary--\r\n";
    return mail(implode(', ', $to), mb_encode_mimeheader($subject, 'UTF-8'), $body, implode("\r\n", $headers), '-f' . $from);
}

$send = function (array $rcpt, string $replyTo, string $subj, string $h, string $t) use ($resendKey, $from, $fromName): bool {
    return $resendKey !== ''
        ? send_resend($resendKey, "$fromName <$from>", $rcpt, $replyTo, $subj, $h, $t)
        : send_mail($from, $fromName, $rcpt, $replyTo, $subj, $h, $t);
};

$safeEmail = single_line($email);
if (!$send($to, $safeEmail, $subject, $html, $text)) {
    error_log('[contact] Failed to send enquiry email');
    respond(['ok' => false, 'error' => MSG_ERROR], 502);
}

// The enquiry is delivered; a failed auto-reply should not show the visitor an error.
if (!$send([$safeEmail], $to[0], $replySubject, $replyHtml, $replyText)) {
    error_log('[contact] Auto-reply failed');
}

respond(['ok' => true, 'message' => MSG_SUCCESS]);
