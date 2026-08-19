'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import ThemeToggle from './ThemeToggle';

const links = [
  ['Home', '/'], ['Education', '/education'], ['Skills', '/skills'], ['Projects', '/projects'], ['Contact', '/contact']
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200/80 bg-white/95 backdrop-blur dark:border-white/10 dark:bg-[#0d1712]/95">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="heading-font text-2xl font-bold text-[#12372a] dark:text-[#dcebe3]">Olivia<span className="text-black dark:text-white">.</span></Link>
        <div className="nav-font hidden items-center gap-7 md:flex">
          {links.map(([name, href]) => {
            const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
            return <Link key={href} href={href} className={`nav-link ${active ? 'active' : ''}`}>{name}</Link>;
          })}
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button onClick={() => setOpen(!open)} className="menu-button md:hidden" aria-label="Toggle navigation" type="button">{open ? '×' : '☰'}</button>
        </div>
      </nav>
      {open && <div className="border-t border-gray-200 bg-white px-6 py-4 dark:border-white/10 dark:bg-[#0d1712] md:hidden">
        <div className="flex flex-col gap-1">{links.map(([name, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className="mobile-link">{name}</Link>)}</div>
      </div>}
    </header>
  );
}
