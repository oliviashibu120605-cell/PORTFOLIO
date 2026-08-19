import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <section className="min-h-[calc(100vh-80px)] bg-white px-6 py-14 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_.85fr]">

          <div>
            <p className="nav-font mb-5 text-sm font-bold uppercase tracking-[0.3em] text-[#1f5b43]">
              Hello, I'm
            </p>

            <h1 className="heading-font text-5xl font-bold leading-[1.05] text-[#111714] sm:text-6xl lg:text-8xl">
              Olivia
              <br />
              <span className="text-black">Vellachalil Shibu</span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#66716b]">
              MCA student at <strong className="text-[#111714]">Christ (Deemed to be University), Bengaluru</strong>,
              aspiring to build a career in <strong className="text-[#12372a]">Data Analytics</strong> with a strong
              interest in <strong className="text-[#12372a]">Cyber Security</strong>.
            </p>

            <p className="mt-3 font-semibold text-[#1f5b43]">
              MCA • 2026 – 2028
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/projects"
                className="rounded-full bg-[#12372a] px-7 py-3 text-center font-bold text-white transition hover:bg-[#1f5b43]"
              >
                View Projects →
              </Link>
              <Link
                href="/contact"
                className="rounded-full border-2 border-[#12372a] px-7 py-3 text-center font-bold text-[#12372a] transition hover:bg-[#dcebe3]"
              >
                Contact Me
              </Link>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative aspect-square w-full max-w-[430px] overflow-hidden rounded-[2rem] border-4 border-[#dcebe3] shadow-xl">
              <Image
                src="/images/olivia-professional.jpeg"
                alt="Olivia Vellachalil Shibu"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 430px"
                className="object-cover object-[52%_center]"
              />
            </div>
          </div>

        </div>
      </section>

      <section className="green-section px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="nav-font text-sm font-bold uppercase tracking-[0.3em] text-[#b9d7c7]">
            Explore
          </p>
          <h2 className="heading-font mt-3 text-4xl font-bold md:text-5xl">
            My Portfolio
          </h2>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Education", "My academic journey", "/education"],
              ["Skills", "Technologies I work with", "/skills"],
              ["Projects", "Things I have built", "/projects"],
              ["Contact", "Let's connect", "/contact"]
            ].map(([title, desc, href]) => (
              <Link
                href={href}
                key={title}
                className="rounded-2xl border border-white/15 bg-white/10 p-6 transition hover:-translate-y-1 hover:bg-white/15"
              >
                <h3 className="heading-font text-2xl font-bold">{title}</h3>
                <p className="mt-2 text-sm text-[#c8d9d0]">{desc}</p>
                <p className="mt-5 font-bold text-white">Explore →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
