import { siteConfig } from '../data/site';

export default function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-20 border-t border-stone-200 bg-white/95 p-3 backdrop-blur md:hidden">
      <div className="grid grid-cols-2 gap-3">
        <a
          href={siteConfig.phoneHref}
          className="rounded-lg border border-stone-300 bg-white py-2.5 text-center text-sm font-semibold text-stone-900"
        >
          Call Now
        </a>
        <a
          href={siteConfig.smsHref}
          className="rounded-lg bg-teal-700 py-2.5 text-center text-sm font-semibold text-white"
        >
          Text for Quote
        </a>
      </div>
    </div>
  );
}