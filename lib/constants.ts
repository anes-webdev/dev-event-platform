export type EventItem = {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
};

export const events: EventItem[] = [
  {
    title: "React Summit 2026",
    image: "/images/event1.png",
    slug: "react-summit-2026",
    location: "Berlin, Germany",
    date: "March 12, 2026",
    time: "09:00 AM",
  },
  {
    title: "Next.js Developer Conference",
    image: "/images/event2.png",
    slug: "nextjs-developer-conference",
    location: "Amsterdam, Netherlands",
    date: "April 18, 2026",
    time: "10:30 AM",
  },
  {
    title: "Frontend Masters Meetup",
    image: "/images/event3.png",
    slug: "frontend-masters-meetup",
    location: "Frankfurt, Germany",
    date: "May 7, 2026",
    time: "06:00 PM",
  },
  {
    title: "AI & Web Innovation Expo",
    image: "/images/event4.png",
    slug: "ai-web-innovation-expo",
    location: "London, United Kingdom",
    date: "June 21, 2026",
    time: "11:00 AM",
  },
  {
    title: "Full Stack Connect",
    image: "/images/event5.png",
    slug: "fullstack-connect",
    location: "Paris, France",
    date: "July 15, 2026",
    time: "02:00 PM",
  },
  {
    title: "Tech Future Forum",
    image: "/images/event6.png",
    slug: "tech-future-forum",
    location: "Munich, Germany",
    date: "August 28, 2026",
    time: "01:30 PM",
  },
];
