'use client';
import { useEffect, useState } from 'react';
export default function ScrollTop() {
  const [show, setShow] = useState(false);
  useEffect(() => { const fn = () => setShow(window.scrollY > 450); window.addEventListener('scroll', fn); return () => window.removeEventListener('scroll', fn); }, []);
  if (!show) return null;
  return <button aria-label="Back to top" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="scroll-top">↑</button>;
}
