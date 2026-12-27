import { siteConfig } from '../data/site';

export default function FaqAccordion() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="border-b border-[#dde5e1] bg-[#eef3f0]">
      <div className="container-shell section-pad max-w-3xl">
        <div className="section-heading">
          <p className="section-kicker">Good to know</p>
          <h2 id="faq-heading">Mobile dog grooming FAQs</h2>
        </div>
        <div className="mt-8 space-y-3">
          {siteConfig.faqs.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-[#dde5e1] bg-white p-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-stone-900">
                <span>{item.q}</span>
                <span aria-hidden="true" className="ml-4 text-teal-700 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}