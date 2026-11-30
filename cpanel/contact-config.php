<?php
// Contact form settings. Edit these three values after uploading.
// This file cannot be opened from a browser (blocked in .htaccess).

return [
    // Where enquiries are delivered. Separate several addresses with commas.
    'to' => 'you@your-domain.com',

    // Sender address. Use a mailbox on YOUR domain (create it in cPanel > Email Accounts),
    // otherwise many providers will mark the email as spam or reject it.
    'from' => 'website@your-domain.com',
    'from_name' => 'Zytech website',

    // Optional: a Resend API key (re_...). Leave empty to send with the server's own mail().
    'resend_api_key' => '',
];
