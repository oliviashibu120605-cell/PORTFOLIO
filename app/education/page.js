import SectionTitle from "../../components/SectionTitle";

const education = [
  {
    year: "2026 – 2028",
    title: "Master of Computer Applications",
    place: "Christ (Deemed to be University), Bengaluru",
    result: "Currently Pursuing"
  },
  {
    year: "2023 – 2026",
    title: "Bachelor of Computer Applications",
    place: "St. Pauls College, Bengaluru",
    result: "CGPA: 8.39"
  },
  {
    year: "2023",
    title: "Senior Higher Secondary — Class XII",
    place: "Gulf Indian School, Kuwait",
    result: "88%"
  },
  {
    year: "2021",
    title: "Higher Secondary — Class X",
    place: "Gulf Indian School, Kuwait",
    result: "91%"
  }
];

export default function Education() {
  return (
    <main className="min-h-screen bg-white px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          label="01"
          title="Education"
          text="My academic journey and qualifications."
        />

        <div className="mt-12 space-y-5">
          {education.map((item) => (
            <div
              key={item.title}
              className="grid gap-5 rounded-2xl border border-gray-200 p-7 shadow-sm md:grid-cols-[170px_1fr]"
            >
              <p className="nav-font font-bold text-[#1f5b43]">{item.year}</p>
              <div>
                <h2 className="heading-font text-2xl font-bold text-[#111714]">
                  {item.title}
                </h2>
                <p className="mt-2 text-[#66716b]">{item.place}</p>
                <p className="mt-3 font-semibold text-[#12372a]">{item.result}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}