export const pathways = [
  {
    slug: "volunteer",
    title: "Volunteer",
    short: "Give your time and skills at events, outreaches and programmes.",
    image: "/images/banners/tif25-160.webp",
    intro:
      "Our volunteers are the hands and hearts behind every Hearts by Charming programme — from welcoming teenagers at the front desk to facilitating sessions and coordinating outreach.",
    roles: [
      "Event support — registration, protocol, welfare and logistics",
      "Facilitation and small-group discussion leadership",
      "Media — photography, video, design and social content",
      "Outreach — school visits and community service projects",
      "Admin, finance and partnerships support",
    ],
    who: [
      "You love God, people and young people",
      "You are reliable, kind and willing to learn",
      "You can commit time to at least one programme or event",
      "You agree to our safeguarding guidelines",
    ],
    cta: "Apply to volunteer",
  },
  {
    slug: "partner",
    title: "Partner With Us",
    short: "Churches, schools, businesses and NGOs — let's reach more teenagers together.",
    image: "/images/banners/tif25-167.webp",
    intro:
      "Teens in Focus 2025 was made possible with the support of strategic partners. We collaborate with churches, schools, organisations and businesses who share our heart for the next generation.",
    roles: [
      "Sponsor a programme, conference or boot camp",
      "Fund scholarships and educational support",
      "Host a school outreach or teen session",
      "Provide venues, materials, media or in-kind support",
      "Co-create content, webinars and skills training",
    ],
    who: [
      "Churches and faith-based organisations",
      "Primary and secondary schools",
      "Businesses with a heart for youth development",
      "NGOs, foundations and youth networks",
    ],
    cta: "Start a partnership conversation",
  },
  {
    slug: "mentor",
    title: "Become a Mentor",
    short: "Offer guidance, encouragement and a positive example to teenagers.",
    image: "/images/banners/tif25-42.webp",
    intro:
      "Mentorship is at the heart of everything we do. As a mentor you provide guidance, encouragement, and a positive role model, helping teenagers navigate life with confidence and purpose.",
    roles: [
      "One-on-one or group mentorship sessions",
      "Conversations on life skills, purpose and faith",
      "Supporting workshops, webinars and outreaches",
      "Following a structured mentorship guide",
    ],
    who: [
      "You are passionate about youth development",
      "You hold strong Christian values and integrity",
      "You can commit time consistently — monthly, bi-weekly or weekly",
      "You communicate with patience and empathy",
    ],
    commitments: [
      "Clear mentorship guidelines and training",
      "A safe, supervised environment for every session",
      "Tools and resources to support your mentees",
      "A community of mentors aligned with our mission",
    ],
    cta: "Apply to become a mentor",
  },
  {
    slug: "join",
    title: "Join as a Teen",
    short: "Be part of a safe community to learn, grow and connect.",
    image: "/images/banners/tif25-111.webp",
    intro:
      "Are you between 13 and 18? Join the Hearts by Charming teen community — a safe, supportive space to learn, grow, make friends and discover who God made you to be.",
    roles: [
      "Confidence and self-esteem",
      "Life skills",
      "Purpose and goals",
      "Relationships and friendships",
      "Leadership",
    ],
    who: [
      "You are aged 13–18",
      "A parent or guardian knows and agrees",
      "You will follow the community rules and be respectful",
      "You understand this is a safe, supportive space for everyone",
    ],
    cta: "Join the teen community",
  },
];

// PLACEHOLDER example amounts — confirm with the finance lead before launch.
export const donationTiers = [
  { amount: "₦5,000", text: "Helps provide notebooks and learning materials for a teen." },
  { amount: "₦20,000", text: "Helps a teenager attend a conference or boot camp." },
  { amount: "₦50,000", text: "Contributes towards a term of school fee support." },
  { amount: "Any amount", text: "Every gift helps us reach, guide and empower more teenagers." },
];

export const mentorshipTopics = [
  "Identity & self-worth", "Faith & spiritual growth", "School & study habits", "Friendships & relationships",
  "Emotions & wellbeing", "Purpose & goals", "Career choices", "Family life", "Leadership", "Digital life",
];

export const faqs = [
  { q: "Who can join Hearts by Charming programmes?", a: "Our programmes are designed for teenagers aged 13–18. Some sessions, like webinars, are open to a wider audience of young people and parents." },
  { q: "Is Hearts by Charming a Christian organisation?", a: "Yes. We are a Christian, faith-based organisation. Our values are rooted in our faith, and every teenager is welcome regardless of their background or beliefs." },
  { q: "Do parents need to give consent?", a: "Yes. For anyone under 18 we require a parent or guardian's name and phone number, and we keep them informed about mentorship sessions and events." },
  { q: "Do programmes cost anything?", a: "Most of our programmes are free for teenagers, thanks to our partners and donors. Where there is a cost, it will be clearly stated." },
  { q: "How can my church or school work with you?", a: "We would love to hear from you. Visit our Partner With Us page or contact us by email or WhatsApp to start a conversation." },
  { q: "When is the next Teens in Focus?", a: "Teens in Focus 2027 dates will be announced soon. Follow us on TikTok and Facebook, or subscribe to our newsletter to be the first to know." },
];

/**
 * Extra content for the Join Us tabs (/get-involved).
 * `quote` stays empty until a real volunteer / mentor / teen gives one; the card is hidden while empty.
 */
export const pathwayExtras = {
  volunteer: {
    photo: "/images/banners/tif25-24.webp",
    photoAlt: "Volunteers helping during a session at Teens in Focus 2025",
    quote: { text: "", who: "" },
    steps: [
      { title: "Send your application", text: "It takes a few minutes. Tell us where you’d like to help." },
      { title: "We get in touch", text: "Our team reviews your details and reaches out by email or WhatsApp." },
      { title: "We find your role", text: "We match you to a programme, event or team that fits your skills and time." },
      { title: "Serve and grow with us", text: "Join us at your first programme or event, and make a difference." },
    ],
    faqs: [
      { q: "Do I need experience?", a: "No. We’re looking for people who are reliable, kind and willing to learn. Tell us your skills and we’ll find a good fit." },
      { q: "How much time do I need to give?", a: "You can start by committing to at least one programme or event. Let us know your availability on the form." },
      { q: "What kind of things will I do?", a: "Event support, facilitation, media and design, outreach, admin, finance or partnerships. Choose where you’d like to help." },
      { q: "Is there anything I need to agree to?", a: "Yes. Every volunteer agrees to follow our safeguarding guidelines, because the safety of teenagers comes first." },
    ],
  },
  mentor: {
    photo: "/images/banners/tif25-42.webp",
    photoAlt: "A mentor speaking with teenagers",
    quote: { text: "", who: "" },
    steps: [
      { title: "Send your application", text: "Tell us about yourself, your experience and why you want to mentor." },
      { title: "We get in touch", text: "Our team reviews your application and reaches out by email or WhatsApp." },
      { title: "Guidelines and training", text: "You receive clear mentorship guidelines, training and our safeguarding policy." },
      { title: "Start mentoring", text: "Begin supervised sessions with teenagers, supported by a community of mentors." },
    ],
    faqs: [
      { q: "How often would I mentor?", a: "You choose what you can commit to consistently: monthly, bi-weekly or weekly." },
      { q: "Can I mentor online?", a: "Yes. You can choose virtual, physical or both on the form. Online sessions use approved platforms." },
      { q: "Do I need to be a Christian?", a: "Our mentors hold strong Christian values and integrity, because faith shapes how we love and guide teenagers. The teens we serve come from every background." },
      { q: "Will I get support?", a: "Yes. You’ll have clear guidelines and training, tools and resources for your mentees, and a community of mentors around you." },
    ],
  },
  join: {
    photo: "/images/banners/tif25-111.webp",
    photoAlt: "A teenager at Teens in Focus 2025",
    quote: { text: "", who: "" },
    steps: [
      { title: "Register", text: "Fill in the short form with your parent or guardian’s permission." },
      { title: "We get in touch", text: "Our team reaches out to you and your parent or guardian." },
      { title: "Welcome to the community", text: "You’re in! We’ll share what’s coming up, from webinars to events." },
      { title: "Learn, grow and make friends", text: "Take part in sessions and events, and book a mentor any time." },
    ],
    faqs: [
      { q: "Who can join?", a: "Teenagers aged 13–18. If you’re under 18, a parent or guardian needs to know and agree." },
      { q: "Does it cost anything?", a: "Most of our programmes are free for teenagers, thanks to our partners and donors. If there’s ever a cost, we’ll tell you clearly first." },
      { q: "Do I have to be a Christian?", a: "No. We’re a Christian organisation, but every teenager is welcome, whatever their background or beliefs." },
      { q: "What are the community rules?", a: "Be respectful and kind to everyone. This is a safe, supportive space, and we keep it that way together." },
    ],
  },
} as const;
