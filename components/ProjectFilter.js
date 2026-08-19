'use client';

import { useState } from "react";
import Link from "next/link";

export default function ProjectFilter({ projects }) {
  const [filter, setFilter] = useState("All");
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-3">
        {["All", "Web"].map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`rounded-full px-5 py-2 font-semibold ${
              filter === item ? "bg-[#12372a] text-white" : "bg-[#dcebe3] text-[#12372a]"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {visible.map((project) => (
          <article key={project.id} className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm hover:border-[#1f5b43]">
            <p className="text-sm font-bold text-[#1f5b43]">PROJECT 0{project.id}</p>
            <h2 className="heading-font mt-3 text-2xl font-bold">{project.title}</h2>
            <p className="mt-4 leading-7 text-[#66716b]">{project.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="rounded-full bg-[#f0f4f1] px-3 py-1 text-xs font-semibold text-[#12372a]">{tech}</span>
              ))}
            </div>
            <Link href={`/projects/${project.id}`} className="mt-6 inline-block font-bold text-[#1f5b43]">
              View Project →
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}