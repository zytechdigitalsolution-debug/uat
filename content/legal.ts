import { site } from "./site";

export const draftNotice = "Draft: have a lawyer review before publishing.";

/** Decision for the business: how long website enquiries are kept. Update if you choose differently. */
export const enquiryRetention = "24 months";

export const legalLastUpdated = "28 November 2026";

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
}

const company = `${site.legal.companyName} ("${site.name}", "we", "us")`;
const cin = site.legal.cin ? `, CIN ${site.legal.cin}` : "";

export const privacySections: LegalSection[] = [
  {
    heading: "Who we are",
    paragraphs: [
      `This website is run by ${company}${cin}${site.contact.address ? `, ${site.contact.address}` : ""}. We are the data fiduciary for the personal data described here, under India's Digital Personal Data Protection Act, 2023 (DPDP Act).`,
      `For any privacy question or request, email ${site.contact.email}.`,
    ],
  },
  {
    heading: "What the contact form collects",
    list: [
      "Your name",
      "Your work email address",
      "Your phone number (optional)",
      "Your company name, company size and industry",
      "The service you are interested in",
      "Your message",
      "Your consent to this policy, with the date and time",
      "Your IP address, used only for short-term spam and abuse protection",
    ],
  },
  {
    heading: "Why we collect it",
    paragraphs: [
      "We use these details only to reply to your enquiry, arrange a Cyber Risk Snapshot if you ask for one, and discuss our services with you. We process them on the basis of the consent you give when you submit the form.",
      "We do not sell your personal data, and we do not use it for unrelated marketing without asking you first.",
    ],
  },
  {
    heading: "Who we share it with",
    paragraphs: [
      "We share your details only with service providers that help us run this website and reply to you, acting on our instructions:",
    ],
    list: [
      "Our website hosting provider",
      "Our email delivery provider, which sends your enquiry to our inbox and a confirmation to you",
    ],
  },
  {
    heading: "How long we keep it",
    paragraphs: [
      `We keep enquiry details for up to ${enquiryRetention} after our last contact with you, unless you become a client (then our client agreement applies) or the law requires us to keep them longer. IP addresses used for spam protection are held in memory only and are not stored.`,
    ],
  },
  {
    heading: "Cookies and analytics",
    paragraphs: [
      "This website does not set advertising or tracking cookies. If we turn on website analytics, we use a privacy-friendly, cookieless service that counts page views without identifying you.",
    ],
  },
  {
    heading: "Your rights",
    paragraphs: ["Under the DPDP Act you can ask us to:"],
    list: [
      "Tell you what personal data we hold about you and how we use it",
      "Correct, complete or update your data",
      "Delete your data",
      "Withdraw your consent at any time (this does not affect anything we did before you withdrew it)",
      "Nominate another person to exercise your rights if you are unable to",
    ],
  },
  {
    heading: "How to ask us to delete your data",
    paragraphs: [
      `Email ${site.contact.email} with the subject "Delete my data" from the address you used on the form. We will confirm when your data has been deleted, normally within 30 days.`,
      "If you are not satisfied with our response, you can complain to the Data Protection Board of India.",
    ],
  },
  {
    heading: "Security",
    paragraphs: [
      "We protect your data with encryption in transit, access controls and reputable service providers. No system is perfectly secure, and we will notify you and the Data Protection Board of a personal data breach as the DPDP Act requires.",
    ],
  },
  {
    heading: "Changes to this policy",
    paragraphs: ["We may update this policy. The date at the top shows when it last changed."],
  },
];

export const termsSections: LegalSection[] = [
  {
    heading: "About these terms",
    paragraphs: [
      `These terms apply to your use of this website, run by ${company}${cin}. By using the website you agree to them.`,
    ],
  },
  {
    heading: "Information on this website",
    paragraphs: [
      "The content on this website is general information about our services. It is not professional advice for your specific situation. Services are provided only under a separate written agreement.",
      "Examples, such as the example report layout, are illustrations only.",
    ],
  },
  {
    heading: "Security testing",
    paragraphs: [
      "We carry out security testing only with signed, written authorisation from the owner of the systems being tested. Nothing on this website authorises any testing.",
    ],
  },
  {
    heading: "Acceptable use",
    list: [
      "Do not attempt to gain unauthorised access to this website or its systems",
      "Do not submit false, misleading or harmful information through our forms",
      "Do not use automated tools to send enquiries or scrape the website",
    ],
  },
  {
    heading: "Intellectual property",
    paragraphs: [
      `The content, design and logos on this website belong to ${site.legal.companyName} or its licensors. You may not copy them for commercial use without our permission.`,
    ],
  },
  {
    heading: "Third-party names",
    paragraphs: [
      "References to standards, laws and types of partner are for description only and do not imply endorsement.",
    ],
  },
  {
    heading: "Liability",
    paragraphs: [
      "We work to keep this website accurate and available, but we provide it as it is. To the extent the law allows, we are not liable for losses arising from use of the website.",
    ],
  },
  {
    heading: "Governing law",
    paragraphs: [
      site.contact.city
        ? `These terms are governed by the laws of India. Courts in ${site.contact.city} have jurisdiction.`
        : "These terms are governed by the laws of India, and the courts of India have jurisdiction.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [`Questions about these terms: ${site.contact.email}.`],
  },
];
