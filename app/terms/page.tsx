import { LegalPage } from "@/components/LegalPage";
import { termsSections } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms of use",
  description: "The terms that apply when you use the Zytech website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      intro="The plain-language terms that apply when you use this website."
      sections={termsSections}
    />
  );
}
