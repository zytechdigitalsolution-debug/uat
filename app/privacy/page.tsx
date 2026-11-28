import { LegalPage } from "@/components/LegalPage";
import { privacySections } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy policy",
  description:
    "How Zytech collects, uses, keeps and deletes the personal data you send through our website, in line with India's DPDP Act.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      intro="What we collect through this website, why, how long we keep it, and how to ask us to delete it."
      sections={privacySections}
    />
  );
}
