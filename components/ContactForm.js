'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = data.get('name');
    const email = data.get('email');
    const message = data.get('message');
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:oliviashibu120605@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
    e.currentTarget.reset();
  }

  return <form onSubmit={submit} className="rounded-2xl bg-white p-8 shadow-sm dark:bg-[#13231b]">
    <input required name="name" placeholder="Your Name" className="form-input" />
    <input required name="email" type="email" placeholder="Your Email" className="form-input" />
    <textarea required name="message" rows="5" placeholder="Your Message" className="form-input resize-none" />
    <button type="submit" className="w-full rounded-xl bg-[#12372a] py-3 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#1f5b43]">Send Message →</button>
    {sent && <p className="mt-4 text-center text-sm font-semibold text-[#1f5b43] dark:text-[#b9d7c7]">Your email app should now be open. Thank you!</p>}
  </form>;
}
