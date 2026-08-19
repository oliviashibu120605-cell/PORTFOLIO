export default function SectionTitle({ label, title, text }) {
  return (
    <div>
      <p className="nav-font text-sm font-bold tracking-[0.3em] text-[#1f5b43]">{label}</p>
      <h1 className="heading-font mt-3 text-5xl font-bold text-[#111714] md:text-6xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-[#66716b]">{text}</p>
    </div>
  );
}