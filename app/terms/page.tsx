import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Prose, { type Section } from "@/components/ui/Prose";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "The terms that apply when you use the Sevenroses Technology website.",
};

const sections: Section[] = [
  {
    heading: "About these terms",
    paragraphs: [
      `These terms apply when you use this website, which is run by ${site.name}, ${site.address.join(" ")} By using the site you accept them. If you don’t agree, please don’t use the site.`,
      "They cover the website only. Any project we carry out for you is governed by the separate agreement we sign with you.",
    ],
  },
  {
    heading: "Information on this site",
    paragraphs: [
      "We publish information about our services, our work and technology in general. We try to keep it accurate, but it is general information and not advice for your particular situation. Nothing here is a binding offer or quotation.",
    ],
  },
  {
    heading: "Using the site",
    paragraphs: ["You agree not to:"],
    list: [
      "Break the law or infringe anyone’s rights through the site.",
      "Try to gain unauthorised access to the site or the systems behind it.",
      "Send spam, malware or misleading messages through the contact form.",
      "Do anything that disrupts the site for other people.",
    ],
  },
  {
    heading: "Ownership",
    paragraphs: [
      "The text, design and Sevenroses branding on this site belong to us or are used with permission. Client names and logos belong to their owners. You may read, share links to and quote briefly from the site, but please ask before reusing our content in any other way.",
    ],
  },
  {
    heading: "Links to other sites",
    paragraphs: ["Where we link to other websites, we don’t control them and aren’t responsible for what they contain."],
  },
  {
    heading: "Our responsibility to you",
    paragraphs: [
      "We provide the site as it is and can’t promise that it will always be available or free of errors. As far as the law allows, we aren’t liable for losses that result from using the site or relying on its content. Nothing in these terms limits liability that can’t be limited by law.",
    ],
  },
  {
    heading: "Governing law",
    paragraphs: ["These terms are governed by the laws of the Federal Republic of Nigeria, and the Nigerian courts have jurisdiction."],
  },
  {
    heading: "Changes and questions",
    paragraphs: [
      `We may update these terms and will change the date at the top when we do. If you have a question about them, write to ${site.email}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms of service" lead="Last updated 24 December 2026" />
      <div className="shell py-16 lg:py-24">
        <Prose sections={sections} />
      </div>
    </>
  );
}
