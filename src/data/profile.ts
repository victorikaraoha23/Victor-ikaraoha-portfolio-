export const profile = {
  name: "Chibueze Victor Ikaraoha",
  shortName: "Victor Ikaraoha",
  role: "Software Developer & Builder",
  location: "Nigeria",
  email: "Victorikaraoha23@gmail.com",
  introduction: "I build software, intelligent systems, and automation that turn complex ideas into useful products.",
  availability: "Open to interesting opportunities and collaborations",
  links: {
    github: "https://github.com/victorikaraoha23",
    linkedin: "https://www.linkedin.com/in/victor-ikaraoha-ba0152440",
    x: "https://x.com/ikaraoha23",
  },
  education: { institution: "Bayero University Kano", program: "Information Technology", expectedGraduation: "2027" },
} as const;

export const skillGroups = [
  { name: "Languages", skills: ["Python", "JavaScript", "TypeScript", "C#", "MQL5"] },
  { name: "Web & Backend", skills: ["Next.js", "React", "FastAPI", "Pydantic"] },
  { name: "AI & Automation", skills: ["AI agents", "Workflow automation", "LLM integrations"] },
  { name: "Systems", skills: ["Algorithmic trading", "API design", "Product engineering"] },
] as const;
