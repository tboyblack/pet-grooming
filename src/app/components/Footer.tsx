import { siteConfig } from '../data/site';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-stone-200 bg-stone-900 text-stone-300">
      <div className="mx-auto max-w-5xl px-4 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand & Contact */}
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="text-xl font-bold tracking-tight text-white">{siteConfig.name}</p>
            <p className="mt-3 text-sm leading-relaxed text-stone-400">
              100% mobile, cage-free dog grooming brought right to your driveway in Boca Raton, FL.
            </p>
            <div className="mt-5 space-y-2 text-sm">
              <p>
                <a href={siteConfig.phoneHref} className="font-semibold text-white hover:text-teal-400">
                  {siteConfig.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={siteConfig.smsHref} className="hover:text-teal-400">
                  Text us for a quote
                </a>
              </p>
              <p>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-teal-400">
                  {siteConfig.email}
                </a>
              </p>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#how-it-works" className="hover:text-teal-400">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-teal-400">
                  Services &amp; Pricing
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-teal-400">
                  Recent Grooms
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-teal-400">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-teal-400">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#quote" className="font-semibold text-teal-400 hover:text-teal-300">
                  Request a Quote
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Service Area */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Service Areas
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.serviceArea.map((area) => (
                <li key={area} className="text-stone-400">
                  {area}, FL
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Hours & CTA */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Hours</h3>
            <p className="mt-4 text-sm text-stone-400">
              Monday – Saturday
              <br />
              8:00 AM – 6:00 PM
            </p>
            <p className="mt-2 text-xs text-stone-500">By appointment only · Sunday Closed</p>
            <div className="mt-6 flex flex-col gap-2">
              <a
                href={siteConfig.smsHref}
                className="rounded-lg bg-teal-600 px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-teal-500"
              >
                Text for Availability
              </a>
              <a
                href={siteConfig.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-stone-700 px-4 py-2.5 text-center text-sm font-medium text-stone-200 transition hover:border-stone-500 hover:text-white"
              >
                Leave a Google Review
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-stone-800 pt-6 text-xs text-stone-500 sm:flex-row">
          <p>
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <p>Mobile &amp; In-Home Pet Grooming · Boca Raton, FL</p>
        </div>
      </div>
    </footer>
  );
}