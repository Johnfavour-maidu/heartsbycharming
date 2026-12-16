import { programmes as allProgrammes } from "@/content/site";

export type Guide = { label: string; icon: string; copy: string; action: string; photo?: string };
export const guides: Record<string, Guide> = {
  "teens-in-focus": {
    label: "Teens in Focus", icon: "M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0Z M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M8 22h8",
    copy: "Meet other teenagers, hear from role models and try practical workshops that help you discover your strengths and make decisions about your future.",
    action: "Explore the conference",
  },
  webinars: {
    label: "Webinars", icon: "M4 17V5h16v12M2 19h20M9 9h6m-6 3h3",
    copy: "Bring your questions about friendships, self-esteem, well-being and careers to an online conversation with other young people.",
    action: "Explore online sessions",
    photo: "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?w=960&q=80",
  },
  "boot-camps": {
    label: "Boot camps", icon: "M10 3 22 21H2L14 3M8 21l4-7 4 7",
    copy: "Take on team challenges, practise leading a group and build the confidence to keep going when a task gets tough.",
    action: "Discover boot camps",
    photo: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=960&q=80",
  },
  scholarships: {
    label: "Scholarships", icon: "M2 9l10-5 10 5-10 5Z M6 11v6q6 5 12 0v-6M22 9v8",
    copy: "Find out how scholarships, exam support and learning materials can help you stay in school when costs get in the way.",
    action: "Explore education support",
    photo: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=960&q=80",
  },
  skills: {
    label: "Skills training", icon: "M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9ZM10 21h4M12 17v-6",
    copy: "Try creative projects, develop digital skills and learn how to communicate your ideas or turn one into a small business.",
    action: "Explore skills training",
    photo: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=960&q=80",
  },
  "school-outreach": {
    label: "School outreach", icon: "M2 10 12 3l10 7M4 9v12h16V9M10 21v-7h4v7M12 9v1",
    copy: "Bring mentors and facilitators into your school for conversations about confidence, learning and the choices students face every day.",
    action: "Plan a school visit",
    // Illustrative photo by Joseph McKee, DVIDS 767851, Ali Sabieh, Djibouti.
    photo: "https://d1ldvf68ux039x.cloudfront.net/thumbs/photos/1210/767851/1000w_q95.jpg",
  },
  "community-service": {
    label: "Community service", icon: "M12 14 5 8a4 4 0 0 1 7-4 4 4 0 0 1 7 4ZM2 16h4l4 2h5q2 0 2 2H9M17 19l5-4M2 21l5 1h9l6-6",
    copy: "Volunteer alongside other teenagers, listen to the needs of your community and work together on projects that help people around you.",
    action: "Explore volunteering",
    photo: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=960&q=80",
  },
};

export const programmes = allProgrammes.map((programme) => ({
  ...programme,
  image: guides[programme.slug]?.photo ?? programme.image,
}));
