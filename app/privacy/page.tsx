import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Prose, { type Section } from "@/components/ui/Prose";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What personal information the Sevenroses Technology website collects, why, and the choices you have.",
};

const sections: Section[] = [
  {
    heading: "Who we are",
    paragraphs: [
      `This website is run by ${site.name}, ${site.address.join(" ")} We decide how the personal information collected here is used, which makes us the data controller under the Nigeria Data Protection Act 2023. You can reach us about privacy at ${site.email}.`,
    ],
  },
  {
    heading: "What we collect",
    paragraphs: ["When you send the contact form, we receive what you type into it:"],
    list: [
      "Your name and email address.",
      "Your phone number, if you choose to give it.",
      "The service you’re interested in and your message.",
    ],
    after:
      "Like most websites, our hosting provider also processes technical information, such as your IP address and browser type, to deliver pages and keep the site secure. We use your IP address briefly to limit repeated form submissions.",
  },
  {
    heading: "Why we use it",
    paragraphs: [
      "We use your details to answer your enquiry and, if you ask us to, to prepare a proposal. We rely on your consent when you send the form, on the steps needed before entering a contract with you, and on our legitimate interest in keeping the site secure.",
      "We don’t sell your information, and we don’t add you to a mailing list because you contacted us.",
    ],
  },
  {
    heading: "Who else handles it",
    paragraphs: [
      "We use service providers to run the site: a hosting provider, Amazon Web Services to deliver contact form messages by email, and an email provider that stores our inbox. Our typeface is loaded from Fontshare, so your browser contacts their servers and shares your IP address with them.",
      "Some of these providers may process information outside Nigeria. We may also share information where the law requires it.",
    ],
  },
  {
    heading: "Cookies",
    paragraphs: ["This website doesn’t set advertising or analytics cookies. If that changes, we’ll update this page."],
  },
  {
    heading: "How long we keep it",
    paragraphs: [
      "We keep enquiries for as long as we need them to deal with your request, and longer only if you become a client or the law requires us to keep records. You can ask us to delete your enquiry at any time.",
    ],
  },
  {
    heading: "Your rights",
    paragraphs: ["Under the Nigeria Data Protection Act you can ask us to:"],
    list: [
      "Tell you what information we hold about you and give you a copy.",
      "Correct information that is wrong or incomplete.",
      "Delete your information, or limit how we use it.",
      "Stop using it where you object or withdraw your consent.",
      "Give you your information in a format you can move elsewhere.",
    ],
    after: `Write to ${site.email} to use any of these rights. If you’re unhappy with our answer, you can complain to the Nigeria Data Protection Commission.`,
  },
  {
    heading: "Changes to this policy",
    paragraphs: ["If we change how we use personal information, we’ll update this page and the date at the top."],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy policy" lead="Last updated 24 December 2026" />
      <div className="shell py-16 lg:py-24">
        <Prose sections={sections} />
      </div>
    </>
  );
}
