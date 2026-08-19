import SectionTitle from "../../components/SectionTitle";
import ContactForm from "../../components/ContactForm";

export default function Contact() {
  return (
    <main className="min-h-screen bg-[#f7f8f4] px-6 py-20 dark:bg-[#0d1712]">
      <div className="mx-auto max-w-6xl">
        <SectionTitle label="04" title="Contact" text="Let's connect about opportunities, projects or ideas." />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-[#12372a] p-8 text-white">
            <h2 className="heading-font text-3xl font-bold">Let's talk.</h2>
            <p className="mt-5 leading-7 text-[#d2dfd7]">I am open to learning opportunities, projects and conversations around technology.</p>
            <a href="mailto:oliviashibu120605@gmail.com" className="mt-8 block font-bold text-[#b9d7c7]">oliviashibu120605@gmail.com</a>
            <a href="https://www.linkedin.com/in/olivia-vellachalil-shibu" target="_blank" rel="noreferrer" className="mt-4 block font-bold text-[#b9d7c7]">LinkedIn →</a>
          </div>
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
