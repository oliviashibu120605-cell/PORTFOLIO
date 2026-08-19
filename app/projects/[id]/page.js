import Link from "next/link";

const projects = {
  1: ["SkillSwap", "A skill-sharing platform where users can showcase skills they teach and skills they want to learn.", ["React", "Tailwind CSS", "JavaScript"]],
  2: ["Automated Identity Card Generator", "A web application designed to generate identity cards automatically.", ["HTML", "CSS", "JavaScript"]],
  3: ["Portfolio Website", "A responsive personal portfolio showcasing education, skills, projects and achievements.", ["Next.js", "React", "Tailwind CSS"]],
  4: ["911 Garage", "A car rental website designed for an interactive browsing experience.", ["HTML", "CSS", "JavaScript"]]
};

export default async function ProjectDetails({ params }) {
  const { id } = await params;
  const project = projects[id];

  if (!project) return <main className="min-h-screen p-20 text-center">Project not found</main>;

  return (
    <main className="min-h-screen bg-white px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <Link href="/projects" className="font-bold text-[#1f5b43]">← Back to Projects</Link>
        <div className="mt-8 rounded-3xl bg-[#12372a] p-8 text-white md:p-12">
          <p className="text-sm font-bold tracking-[.3em] text-[#b9d7c7]">PROJECT</p>
          <h1 className="heading-font mt-4 text-5xl font-bold">{project[0]}</h1>
          <p className="mt-7 text-lg leading-8 text-[#d2dfd7]">{project[1]}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {project[2].map(t => <span key={t} className="rounded-full bg-white/10 px-4 py-2 text-sm">{t}</span>)}
          </div>
        </div>
      </div>
    </main>
  );
}