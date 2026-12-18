export interface ExperienceItem {
  id: string;
  timeframe: string;
  title: string;
  company: string;
  isCurrent?: boolean;
  body: string[];
}

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'eluvio-experience',
    timeframe: '2021 – Present',
    title: 'Senior Software Engineer',
    company: 'Eluvio',
    isCurrent: true,
    body: [
      "I own products end to end, including several core applications I built from scratch. On a lean team, I architect the frontend, co-design backend systems with our CTO, and see projects through launch. Highlights include a reusable 3-layer profile system that cut live event setup from 2+ hours to 10 minutes, and an ingest pipeline refactor that cut blockchain transaction costs by 65%. My focus has been product engineering, building for what users actually need.",
    ],
  },
  {
    id: 'ibm-experience',
    timeframe: '2018 – 2021',
    title: 'Software Engineer',
    company: 'IBM Aspera',
    body: [
      "I joined just as Aspera on Cloud, a SaaS file transfer app, was getting started. I moved from server-side work on Faspex and Files to the frontend team, growing from bug fixes to major features. As application lead for Faspex, I built new features on the Carbon Design System and fixed critical customer-reported bugs."
    ],
  },
  {
    id: 'transition-experience',
    timeframe: '2017',
    title: 'Transition',
    company: 'Learning web development',
    body: [
      "I spent seven months learning full time (8+ hours a day): JavaScript, Ruby on Rails, and React. Then I moved to the Bay Area to join IBM.",
    ],
  },
  {
    id: 'marketing-experience',
    timeframe: '2012 – 2017',
    title: 'Marketing Coordinator & Manager',
    company: 'AMCT Design · Giumarra Companies',
    body: [
      "Trade shows, social media, a startup's website, and sales. Each one shaped how I think about products.",
    ],
  },
];

export const ABOUT_CONTENT = {
  intro: [
    "My name is Zenia (pronounced Zee-nee-uh). I'm a senior software engineer at Eluvio, focused on frontend architecture.",
    "One thread runs through everything I've done: an obsession with the user experience. I've followed it through some pretty different areas:",
  ],
  // `label` renders bold so readers can skim the areas; `text` follows it directly.
  highlights: [
    {
      label: 'Fashion Retailing',
      text: ' taught me the core flow of the in-store customer experience: how the environment and products turn shoppers into customers.',
    },
    {
      label: 'Product Development for Interior Design',
      text: ' (AMCT Design) taught me to turn high-end concepts into products that can actually be built.',
    },
    {
      label: "Marketing for Nature's Partner",
      text: ' (Giumarra Companies) taught me to keep a brand visible on grocery shelves across the US and Canada.',
    },
    {
      label: 'Enterprise SaaS',
      text: ' (IBM & Eluvio) is where it all comes together: building for complex systems like file transfer and blockchain.',
    },
  ],
};
