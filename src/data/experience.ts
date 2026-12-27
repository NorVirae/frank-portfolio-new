import { portfolioLinks } from "@/data/portfolio-links";
import { type ExperienceShowcaseListItemProps } from "@/components/experience/experience-showcase-list-item";

export const EXPERIENCE: ExperienceShowcaseListItemProps[] = [
  {
    title: "Founder",
    organisation: {
      name: "Blackhards Labs",
      href: "https://www.blackhardslabs.com",
    },
    date: "2026 – present",
    location: "Enugu, Nigeria",
    description:
      "I started Blackhards Labs in Enugu to design equipment that local workshops can fabricate and repair. My work spans mechanical CAD, circuit design and software for machine control.",
  },
  {
    title: "Project Quiver",
    organisation: { name: "Panrobotics", href: portfolioLinks.cv },
    location: "UAV engineering",
    date: "2026",
    description:
      "I compared fabrication and assembly quotes for four drone circuit boards, checked component costs and shipping to Nigeria, and assessed battery options against flight-time requirements.",
  },
  {
    date: "Robotics & UAV development",
    title: "Reinforcement Learning and Robotics Engineer",
    organisation: { name: "Wicrypt Labs", href: "/#robot-arm" },
    location: "Enugu, Nigeria",
    description:
      "I configured fixed-wing aircraft controls and designed a two-axis control board in KiCad. I also modelled planetary gearing for a five-axis arm and explored pick-and-place tasks in simulation.",
  },
  {
    title: "Lead Software Engineer",
    organisation: { name: "Blackhards", href: "https://blackhards.com" },
    date: "Feb 2024 – present",
    location: "Enugu, Nigeria",
    description:
      "I led development of a game marketplace. My work covered the Next.js application, NestJS services and performance across PostgreSQL and Redis.",
  },
  {
    title: "Co-founder",
    organisation: { name: "Area50 Technologies", href: "/software" },
    location: "Business automation",
    date: "2024",
    description:
      "I co-founded Area50 to build AI assistants and automate business tasks.",
  },
  {
    title: "DevOps Engineer",
    organisation: { name: "Hammer Games", href: "/software" },
    location: "",
    date: "Jul – Dec 2024",
    description:
      "I supported the infrastructure the games team used to develop and release software.",
  },
  {
    title: "Full-stack Engineer",
    organisation: { name: "Quiva Games", href: "https://quiva.games/quiva" },
    location: "On site/Remote",
    date: "Nov 2021 – Dec 2024",
    description:
      "I worked with the game developers on the economy and chat systems for a battle royale game. I integrated smart contracts, contributed backend APIs and connected them to the web application.",
  },
  {
    title: "Frontend Engineer",
    organisation: {
      name: "Loooty 3D Asset Marketplace",
      href: "https://loooty.com/",
    },
    location: "On site",
    date: "Mar 2022 – Jan 2023",
    description:
      "I took the frontend of a 3D asset marketplace from concept to production. I built the interface, managed application state, wrote tests and connected the frontend to the server.",
  },
];
