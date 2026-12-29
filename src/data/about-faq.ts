import { siteConfig } from "@/lib/site-config";

/**
 * Questions and answers shown on the About page and sent to search engines as
 * FAQPage structured data. Keep the first sentence of every answer a complete,
 * stand-alone answer: that's the part search engines and AI tools quote.
 * Only use facts that are true and public (site, LinkedIn).
 */

export interface AboutFaq {
  question: string;
  answer: string;
}

const profileList = siteConfig.socialProfiles
  .map((profile) => {
    const handle = profile.url
      .replace(/^https?:\/\/(www\.)?/, "")
      .replace(/\/$/, "");
    if (profile.label === "X") {
      return `X (@${handle.split("/").pop()})`;
    }
    return `${profile.label} (${handle})`;
  })
  .join(", ");

const { education } = siteConfig;

export const aboutFaqs: AboutFaq[] = [
  {
    question: "Who is Faizan Khokhar?",
    answer: `I'm Faizan Khokhar, a performance marketing and outbound growth specialist based in ${siteConfig.address.locality}, Pakistan. I run paid ads on Meta, Google and TikTok, set up the conversion tracking behind them, and build cold email and LinkedIn outreach that brings B2B companies qualified leads. This website, ${siteConfig.domain}, is mine.`,
  },
  {
    question: "What does Faizan Khokhar do?",
    answer:
      "Most of my work falls into two areas. The first is paid ads backed by clean tracking (GA4, Google Tag Manager, the Meta Pixel and Conversions API), so you can see which spend turns into sales. The second is outbound: cold email and LinkedIn outreach using tools like Apollo, Instantly, Sales Navigator and Dripify. I also build Shopify and WordPress sites, automate lead follow-up and help with product sourcing from China.",
  },
  {
    question: "Where is Faizan Khokhar based?",
    answer: `I'm based in ${siteConfig.address.locality}, ${siteConfig.address.region}, Pakistan, and I work remotely with clients around the world.`,
  },
  {
    question: "How much experience does Faizan Khokhar have?",
    answer:
      "Over six years. I started freelancing in 2020, running Meta ads and building Shopify stores for international clients, then worked full-time at Wassup and DevDetector IT Services before joining BeetleOPS in 2026. My Experience page has the full timeline.",
  },
  {
    question: "What did Faizan Khokhar study?",
    answer: `I have a ${education.degree} from ${education.school} in ${education.schoolLocality}, Pakistan, which I studied from ${education.years.replace("–", " to ")}.`,
  },
  {
    question: "What kind of businesses does Faizan Khokhar work with?",
    answer:
      "Mainly e-commerce brands, B2B companies and service businesses, in any country. Over the years that's included online stores, real estate, SaaS and professional services.",
  },
  {
    question: "Are there other people called Faizan Khokhar?",
    answer: `Yes, a few, including other people in marketing and software. I'm the performance marketing and outbound growth specialist in ${siteConfig.address.locality}. My own profiles are the ones linked from this site: ${profileList}.`,
  },
  {
    question: "How can I work with Faizan Khokhar?",
    answer:
      "Book a free audit call or send me a message through the contact page. You'll deal with me directly, not an account manager, and I reply to every enquiry within one business day.",
  },
];
