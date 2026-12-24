import { siteConfig } from '../data/site';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-stone-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <a
          href="#"
          className="text-lg font-bold tracking-tight text-teal-800 hover:text-teal-900"
        >
          {siteConfig.name} by Ania 
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium text-stone-600 md:flex">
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
            className="rounded-lg border border-teal-700 bg-white px-3 py-2 text-sm font-semibold text-teal-700 transition hover:bg-teal-50"
          >
            Text Us
          </a>
          <a
            href={siteConfig.phoneHref}
            className="rounded-lg bg-teal-700 px-3 py-2 text-sm font-semibold text-white transition hover:bg-teal-800"
          >
            <span className="hidden sm:inline">Call {siteConfig.phoneDisplay}</span>
            <span className="sm:hidden">Call</span>
          </a>
        </div>
      </div>
    </header>
  );
}