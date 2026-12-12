// Single source of truth for Hearts by Charming's organisational content.
// Text below comes from the organisation's own profile (Dec 2026).
// Anything marked PLACEHOLDER must be replaced with real information before launch.

export const site = {
  name: "Hearts by Charming",
  shortName: "HBC",
  motto: "From the heart, for the next generation.",
  faith: "Christian",
  url: "https://heartsbycharming.vercel.app",
  description:
    "Hearts by Charming is a Christian, teen-focused organisation dedicated to mentoring, guiding, and empowering teenagers to discover their identity, recognise their potential, and embrace their purpose early in life.",
  contact: {
    email: "heartsbycharming@gmail.com",
    phone: "+234 903 119 2151",
    phoneHref: "tel:+2349031192151",
    whatsappHref: "https://wa.me/2349031192151",
    location: "Nigeria",
  },
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/share/1CHSDutB4a/" },
    { label: "TikTok", href: "https://www.tiktok.com/@hbc_teens" },
  ],
};

export const mission =
  "To nurture, guide, and mentor teenagers through meaningful learning experiences, mentorship, and practical life principles, empowering them to discover their identity, purpose, and potential early in life and become confident individuals who make positive contributions to society.";

export const vision =
  "To raise a generation of purpose-driven, value-centered, and confident teenagers who lead with character, compassion, and responsibility, transforming their lives, communities, and the world around them.";

export const values = [
  { name: "Love", text: "Creating an environment where every teenager feels valued, supported, and encouraged." },
  { name: "Integrity", text: "Promoting honesty, accountability, and strong moral character." },
  { name: "Mentorship", text: "Providing guidance, support, and positive role models to help teenagers navigate life." },
  { name: "Purpose", text: "Helping teenagers discover their identity, strengths, interests, and direction in life." },
  { name: "Growth", text: "Encouraging continuous learning, self-development, and personal improvement." },
  { name: "Excellence", text: "Inspiring teenagers to pursue high standards and give their best in all they do." },
  { name: "Service", text: "Developing a spirit of compassion, responsibility, and positive contribution to society." },
];

export const programmes = [
  {
    slug: "teens-in-focus",
    name: "Teens in Focus",
    tag: "Annual Conference",
    summary: "Our flagship annual conference to inspire, educate, empower, and equip teenagers for purposeful living.",
    body: "Teens in Focus is Hearts by Charming's flagship annual conference, created to inspire, educate, empower, and equip teenagers for purposeful living. Through interactive sessions, keynote addresses, practical workshops, panel discussions, and engaging activities, the conference addresses important aspects of teenage development, helping participants build confidence, discover their potential, develop valuable skills, and make informed decisions about their future.",
    image: "/images/banners/tif25-12.webp",
  },
  {
    slug: "webinars",
    name: "Webinars & Community Conversations",
    tag: "Online",
    summary: "Interactive online sessions on identity, purpose, friendships, self-esteem, well-being, and careers.",
    body: "We organize interactive online sessions, webinars, and conversations that address relevant issues and experiences in the lives of teenagers. These sessions create opportunities for learning, engagement, and meaningful discussions around topics such as identity, purpose, friendships, self-esteem, emotional well-being, academic growth, leadership, and career choices.",
    image: "/images/banners/tif25-42.webp",
  },
  {
    slug: "boot-camps",
    name: "Boot Camps",
    tag: "Immersive",
    summary: "Immersive, transformational experiences that build discipline, leadership, teamwork, and confidence.",
    body: "Our boot camps are immersive and transformational experiences designed to challenge, inspire, and develop teenagers. Through structured activities, mentorship, teamwork, interactive learning, and practical experiences, participants develop discipline, leadership, teamwork, confidence, independence, and self-awareness.",
    image: "/images/banners/tif25-24.webp",
  },
  {
    slug: "scholarships",
    name: "Scholarships & Educational Support",
    tag: "Education",
    summary: "Scholarships, exam support, and learning resources that reduce barriers to learning.",
    body: "We provide educational support and scholarship opportunities to teenagers to help reduce barriers to learning and create access to greater opportunities. This includes academic assistance, examination support, learning resources, and opportunities for teenagers to acquire valuable technical and non-technical skills that prepare them for future opportunities.",
    image: "/images/banners/tif25-124.webp",
  },
  {
    slug: "skills",
    name: "Skills Development & Empowerment",
    tag: "Skills",
    summary: "Practical skills in digital literacy, creative arts, communication, and entrepreneurship.",
    body: "We equip teenagers with practical and relevant skills that encourage creativity, innovation, and independence. Through training, workshops, and mentorship, we introduce teenagers to both technical and non-technical skills, including digital literacy, creative arts, communication, entrepreneurship, and other valuable areas of development.",
    image: "/images/banners/tif25-60.webp",
  },
  {
    slug: "school-outreach",
    name: "School Outreach",
    tag: "Schools",
    summary: "Partnering with schools for sessions, mentorship, and awareness programmes.",
    body: "We partner with schools to engage teenagers through educational sessions, interactive discussions, mentorship, and awareness programmes. Our school outreach initiatives address important aspects of teenage life, encouraging positive values, academic responsibility, confidence, personal development, and purposeful living.",
    image: "/images/banners/tif25-86.webp",
  },
  {
    slug: "community-service",
    name: "Community Outreach & Service",
    tag: "Service",
    summary: "Volunteering and service projects that grow compassion and social responsibility.",
    body: "We encourage teenagers to become active contributors to their communities through volunteering, community engagement, and service-oriented initiatives. These activities help develop compassion, empathy, social responsibility, and an understanding of the importance of giving back and making a positive difference in society.",
    image: "/images/banners/tif25-23.webp",
  },
];

// Facts visible on Teens in Focus 2025 materials (certificates, banners).
export const tif2025 = {
  edition: "Maiden Edition",
  theme: "Nurturing Purpose, Character & Excellence",
  date: "25 October 2025",
  venue: "Winners Foundation School, Benin City",
  origin: "A personal NYSC Community Development Service (CDS) project of the founder",
  partners: ["NYSC", "Kopa360", "PIC.NG"],
};

// PLACEHOLDER impact numbers — replace with real figures before promoting the site.
export const impact = [
  { value: 60, suffix: "+", label: "Teens reached at Teens in Focus 2025" },
  { value: 1, suffix: "", label: "Annual conference" },
  { value: 7, suffix: "", label: "Programmes" },
  { value: 15, suffix: "+", label: "Volunteers & facilitators" },
];

export const nav = [
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Who We Are", href: "/about" },
      { label: "Our Story", href: "/about/story" },
      { label: "Mission, Vision & Values", href: "/about/mission" },
      { label: "Founder & Team", href: "/about/team" },
    ],
  },
  {
    label: "Programmes",
    href: "/programmes",
    children: programmes.map((p) => ({ label: p.name, href: `/programmes/${p.slug}` })),
  },
  { label: "Mentorship", href: "/mentorship" },
  {
    label: "Get Involved",
    href: "/get-involved",
    children: [
      { label: "Volunteer", href: "/get-involved/volunteer" },
      { label: "Partner With Us", href: "/get-involved/partner" },
      { label: "Become a Mentor", href: "/get-involved/mentor" },
      { label: "Join as a Teen", href: "/get-involved/join" },
    ],
  },
  {
    label: "Stories",
    href: "/stories",
    children: [
      { label: "Gallery", href: "/gallery" },
      { label: "Testimonials", href: "/stories" },
      { label: "Blog & Resources", href: "/blog" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const upcomingEvent = {
  name: "Teens in Focus 2027",
  edition: "Second Edition",
  date: "Date to be announced", // PLACEHOLDER
  venue: "Venue to be announced", // PLACEHOLDER
  blurb:
    "Our flagship conference returns — a day of inspiring talks, practical workshops, mentorship, scholarships and new friendships for teenagers.",
};

export const mentorshipSteps = [
  { title: "Tell us what's on your mind", text: "Pick a topic — identity, school, friendships, faith, career — and how you'd like to meet." },
  { title: "We match you with a mentor", text: "Our team pairs you with a trusted, trained mentor. A parent or guardian is always kept in the loop." },
  { title: "Meet, talk and grow", text: "Join your session online or in person, in a safe space built around you." },
];

// PLACEHOLDER testimonials — shown only with a visible "Sample" label until real quotes are collected.
export const teenTestimonials = [
  { quote: "Teens in Focus helped me see that my voice matters. I left knowing what I want to work on in myself.", who: "Teen participant", context: "Teens in Focus 2025" },
  { quote: "I came because my friend dragged me along. I stayed because the mentors actually listened to us.", who: "Teen participant, 16", context: "Teens in Focus 2025" },
  { quote: "The session on purpose and excellence changed how I think about school and my future.", who: "Teen participant, 15", context: "Teens in Focus 2025" },
];

export const supporterTestimonials = [
  { quote: "Supporting Hearts by Charming means investing directly in young people's character. We saw the impact first-hand.", who: "Event partner" },
  { quote: "It is rare to find an initiative this intentional about teenagers. Every naira is put to work.", who: "Individual donor" },
];

export const waysToHelp = [
  { title: "Donate", text: "Fund mentorship, learning resources and scholarships for teenagers.", cta: "Give today", href: "/donate" },
  { title: "Volunteer", text: "Share your time and skills at our events, outreaches and programmes.", cta: "Join the team", href: "/get-involved/volunteer" },
  { title: "Partner", text: "Churches, schools and organisations — let's reach more teenagers together.", cta: "Partner with us", href: "/get-involved/partner" },
];

export const galleryPicks = [
  { src: "/images/banners/tif25-12.webp", alt: "Participants at the opening of Teens in Focus 2025" },
  { src: "/images/banners/tif25-24.webp", alt: "Teens playing an energetic team game" },
  { src: "/images/banners/tif25-111.webp", alt: "A teen participant smiling at the camera" },
  { src: "/images/banners/tif25-33.webp", alt: "A volunteer guiding teens during a session" },
  { src: "/images/banners/tif25-136.webp", alt: "Certificates of participation ready to be presented" },
  { src: "/images/banners/tif25-39.webp", alt: "A teen speaking into the microphone" },
  { src: "/images/banners/tif25-160.webp", alt: "The Teens in Focus 2025 team" },
  { src: "/images/banners/tif25-60.webp", alt: "Teens writing during a workshop" },
];

export const audiences = [
  { who: "I'm a teen", text: "Talk to a mentor, join our community and come to Teens in Focus.", links: [["Book a mentor", "/mentorship"], ["Join as a teen", "/get-involved/join"]] },
  { who: "I'm a parent", text: "See how we keep teens safe and what your child can take part in.", links: [["Our programmes", "/programmes"], ["Safeguarding", "/safeguarding"]] },
  { who: "I want to support", text: "Give, volunteer, mentor or partner to help a teenager find their way.", links: [["Donate", "/donate"], ["Get involved", "/get-involved"]] },
] as const;

export const anchorVerse = {
  text: "Let no man despise thy youth; but be thou an example of the believers, in word, in conversation, in charity, in spirit, in faith, in purity.",
  ref: "1 Timothy 4:12 (KJV)",
};
