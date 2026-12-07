export type Project = {
  name: string;
  category: string;
  description: string;
  status: string;
  href: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    name: "AI Slop Checker",
    category: "AI · Web application",
    description: "A website analysis tool designed to identify low-quality AI-generated patterns and surface practical improvements.",
    status: "Live",
    href: "https://ai-slop-checker-five.vercel.app/",
    featured: true,
  },
  {
    name: "MorphFolio",
    category: "Developer tools · SaaS",
    description: "An AI-powered portfolio platform evolving into a product that helps developers create and maintain their portfolios.",
    status: "In development",
    href: "https://morphfolio.vercel.app/",
    featured: true,
  },
  {
    name: "OpenMontage",
    category: "Automation · Video",
    description: "An automated video-generation engine being developed to power repeatable content workflows.",
    status: "In development",
    href: "https://github.com/victorikaraoha23/vikara-autonomous-video-engine",
    featured: true,
  },
  {
    name: "Prismbyte",
    category: "Publishing · Automation",
    description: "An automated publishing system built around research, editorial workflows, and content operations.",
    status: "In development",
    href: "https://github.com/victorikaraoha23/prismbyte",
    featured: false,
  },
];
