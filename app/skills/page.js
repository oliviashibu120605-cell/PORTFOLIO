import SectionTitle from "../../components/SectionTitle";

const groups = {
  "Programming": ["Python", "HTML", "SQL", "CSS", "JavaScript", "PHP", "MERN Stack", "Cassandra"],
  "Tools & Software": ["VS Code", "Spyder", "MySQL", "PyCharm", "Canva", "MS Office", "Docker Desktop", "Mongosh"],
  "Interests": ["Data Analytics", "Cyber Security", "Web Development", "Database Management"],
  "Soft Skills": ["Communication", "Quick Learning", "Problem Solving", "Leadership", "Event Coordination"]
};

export default function Skills() {
  return (
    <main className="min-h-screen bg-[#f7f8f4] px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          label="02"
          title="Skills"
          text="Technologies, tools and strengths I am developing."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {Object.entries(groups).map(([title, skills]) => (
            <div key={title} className="rounded-2xl bg-white p-7 shadow-sm">
              <h2 className="heading-font text-2xl font-bold text-[#12372a]">{title}</h2>
              <div className="mt-6 flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-[#dcebe3] px-4 py-2 text-sm font-semibold text-[#12372a]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
