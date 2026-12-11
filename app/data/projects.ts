export type Project = {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  status: "Completed" | "In Progress" | "Planned";
};

export const projects: Project[] = [
  {
    id: "personal-portfolio",
    title: "Personal Portfolio",
    description: "A dynamic, modern personal portfolio built to showcase my skills and projects as I transition into full-stack engineering.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "AWS"],
    status: "In Progress",
  },
  {
    id: "cloud-api",
    title: "Cloud-Native REST API",
    description: "A future project where I will build a scalable API deployed using containerization and managed cloud services.",
    techStack: ["Node.js", "Express", "Docker", "AWS ECS"],
    status: "Planned",
  },
  {
    id: "Big Project",
    title: "My Next Big Project",
    Description: "...",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "AWS"],
    status: "Planned",
  }
];