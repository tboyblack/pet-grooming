import Link from 'next/link';
import { siteConfig } from '../data/site';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#dde5e1] bg-[#f8f5ef]/90 backdrop-blur-xl">
      <div className="container-shell flex h-[76px] items-center justify-between">
        <Link
          href="/"
          aria-label={`${siteConfig.name} home`}
          className="text-[17px] font-black tracking-tight text-[#18312f]"
        >
          <span className="text-[#0e6862]">Boca</span> Pet Grooming
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 text-sm font-medium text-stone-600 md:flex">
          <a href="#services" className="hover:text-teal-700">
            Services
          </a>
          <a href="#gallery" className="hover:text-teal-700">
            Gallery
          </a>
          <a href="#reviews" className="hover:text-teal-700">
            Reviews
          </a>
          <a href="#faq" className="hover:text-teal-700">
            FAQ
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={siteConfig.smsHref}
            className="hidden rounded-full border border-[#b5c7c1] bg-white px-4 py-2.5 text-sm font-bold text-[#0e6862] transition hover:border-[#0e6862] sm:block"
          >
            Text Us
          </a>
          <a
            href={siteConfig.phoneHref}
            className="rounded-full bg-[#0e6862] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#0a4f4a]"
          >
            <span className="hidden sm:inline">Call {siteConfig.phoneDisplay}</span>
            <span className="sm:hidden">Call</span>
          </a>
        </div>
      </div>
    </header>
  );
}