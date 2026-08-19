import SectionTitle from "../../components/SectionTitle";
import ProjectFilter from "../../components/ProjectFilter";

const projects = [
  { id: 1, title: "SkillSwap", description: "A skill-sharing platform where users can showcase skills they teach and skills they want to learn.", technologies: ["React", "Tailwind CSS", "JavaScript"], category: "Web" },
  { id: 2, title: "Automated Identity Card Generator", description: "A web application designed to generate identity cards automatically.", technologies: ["HTML", "CSS", "JavaScript"], category: "Web" },
  { id: 3, title: "Portfolio Website", description: "A responsive personal portfolio showcasing skills, projects, education and achievements.", technologies: ["Next.js", "React", "Tailwind CSS"], category: "Web" },
  { id: 4, title: "911 Garage", description: "A car rental website designed for an interactive browsing experience.", technologies: ["HTML", "CSS", "JavaScript"], category: "Web" }
];

export default function Projects() {

  return (
    <main className="min-h-screen bg-white px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          label="03"
          title="Projects"
          text="Selected projects including SkillSwap and other academic work."
        />
        <div className="mt-8 rounded-xl bg-[#dcebe3] p-5 text-sm text-[#12372a] dark:bg-[#193126] dark:text-[#dcebe3]">
          <strong>Interactive portfolio:</strong> Filter projects, open individual project pages, and switch the site theme from the navigation bar.
        </div>
        <div className="mt-8">
          <ProjectFilter projects={projects} />
        </div>
      </div>
    </main>
  );
}