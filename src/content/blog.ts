export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO
  author: string;
  image: string;
  tag: string;
  body: string[]; // paragraphs; lines starting with "## " are subheadings
};

// DRAFT posts — to be reviewed by the Media & Communications Lead before promotion.
export const posts: Post[] = [
  {
    slug: "teens-in-focus-2025-recap",
    title: "Teens in Focus 2025: Nurturing Purpose, Character & Excellence",
    excerpt: "A look back at our maiden conference — the theme, the sessions, the scholarships and the people who made it happen.",
    date: "2025-11-01",
    author: "Hearts by Charming",
    image: "/images/banners/tif25-158.webp",
    tag: "Event recap",
    body: [
      "On 25 October 2025, teenagers gathered at Winners Foundation School, Benin City, for the maiden edition of Teens in Focus — the flagship conference of Hearts by Charming, organised as our founder's NYSC Community Development Service project.",
      "## The theme",
      "The theme, “Nurturing Purpose, Character & Excellence,” shaped every part of the day. Through inspiring talks, interactive sessions and honest conversations, participants explored who they are, the kind of character they want to build, and what it means to give their best in all they do.",
      "## Facilitators and guests",
      "The conference was hosted by our founder, Ezi Esther Isioma (Charming), with speakers and facilitators including Truth Bakare, Abigail Otolorin, Josephine Abolade and Daniel Olayioye. Waheed Ozeto, Service Innovation Officer at NYSC Edo and co-founder of the Kopa360 Network, joined as Special Guest of Honour.",
      "## Scholarships, certificates and gifts",
      "Every participant received a certificate of participation, and scholarship awards — including one-term school fee support — were presented to deserving teenagers.",
      "## Thank you",
      "Teens in Focus 2025 was made possible by our strategic partners NYSC, Kopa360 and PIC.NG, and by a dedicated team of volunteers. We are deeply grateful — and we can't wait for Teens in Focus 2026.",
    ],
  },
  {
    slug: "why-teenagers-need-mentors",
    title: "Why the teenage years are too important to navigate alone",
    excerpt: "Our founder reflects on why guidance, encouragement and positive influence matter so much between 13 and 18.",
    date: "2026-12-01",
    author: "Hearts by Charming",
    image: "/images/banners/tif25-34.webp",
    tag: "Reflections",
    body: [
      "The teenage years are full of firsts — first big decisions, first real pressures, first serious questions about identity and purpose. Many teenagers face them without someone who will listen, guide and encourage them.",
      "## Guidance changes the story",
      "Our founder's own teenage years taught her how much difference the right people can make. Having someone to help you understand yourself can make decisions easier and help you discover your purpose much earlier.",
      "## What mentorship looks like",
      "Mentorship isn't about having all the answers. It's about showing up consistently, listening well, sharing real-life wisdom and pointing teenagers to the love and truth that can anchor their lives.",
      "## How you can help",
      "Whether you become a mentor, volunteer at an event, partner as a church or school, or give towards our programmes, you can help make sure no teenager has to navigate these years alone.",
    ],
  },
];
