import { siteConfig } from '../data/site';

export default function FaqAccordion() {
  return (
    <section id="faq" className="bg-stone-100 py-16">
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="text-center text-3xl font-bold tracking-tight">
          Frequently Asked Questions
        </h2>
        <div className="mt-8 space-y-3">
          {siteConfig.faqs.map((item) => (
            <details
              key={item.q}
              className="group rounded-xl border border-stone-200 bg-white p-5 shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-stone-900">
                <span>{item.q}</span>
                <span className="ml-4 text-teal-700 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}