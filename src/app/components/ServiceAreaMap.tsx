import { siteConfig } from '../data/site';

export default function ServiceAreaMap() {
  return (
    <section id="service-area" aria-labelledby="service-area-heading" className="container-shell section-pad">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div className="split-heading">
          <p className="section-kicker">Your neighborhood, our route</p>
          <h2 id="service-area-heading">Mobile dog groomer serving Boca Raton</h2>
          <p>
            We are a 100% mobile service—meaning we skip the shop overhead and bring a clean,
            climate-controlled grooming setup straight to your driveway.
          </p>
          <ul className="mt-5 grid grid-cols-2 gap-2 text-sm font-medium text-stone-700">
            {siteConfig.serviceArea.map((area) => (
              <li key={area} className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-teal-600" />
                {area}
              </li>
            ))}
          </ul>
        </div>

        <div className="overflow-hidden rounded-2xl border border-stone-200 bg-stone-100 shadow-sm">
          <iframe
            title="Boca Raton Service Area Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57178.93834399721!2d-80.163645!3d26.368306!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d8e1a2f6e1c1a1%3A0x8c2b1a9b0c1d2e3f!2sBoca%20Raton%2C%20FL!5e0!3m2!1sen!2sus!4v1700000000000"
            className="h-72 w-full border-0 md:h-80"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}