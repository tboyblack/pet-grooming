import { siteConfig } from '../data/site';

export default function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#dde5e1] bg-[#f8f5ef]/95 p-3 backdrop-blur md:hidden">
      <div className="grid grid-cols-2 gap-3">
        <a
          href={siteConfig.phoneHref}
          className="rounded-full border border-[#b5c7c1] bg-white py-3 text-center text-sm font-bold text-[#18312f]"
        >
          Call Now
        </a>
        <a
          href={siteConfig.smsHref}
          className="rounded-full bg-[#0e6862] py-3 text-center text-sm font-bold text-white"
        >
          Text for Quote
        </a>
      </div>
    </div>
  );
}