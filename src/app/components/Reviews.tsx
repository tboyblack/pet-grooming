import { siteConfig } from '../data/site';

export default function Reviews() {
  return (
    <section id="reviews" className="bg-white py-16">
      <div className="mx-auto max-w-5xl px-4">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">
            5-Star Local Care
          </p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight">
            Loved by Boca Raton Pet Parents
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {siteConfig.reviews.map((review) => (
            <figure
              key={`${review.name}-${review.area}`}
              className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-stone-50 p-6"
            >
              <div>
                <div
                  className="text-sm text-amber-500"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {'★'.repeat(review.rating)}
                </div>
                <blockquote className="mt-3 text-sm leading-relaxed text-stone-700">
                  “{review.quote}”
                </blockquote>
              </div>
              <figcaption className="mt-4 border-t border-stone-200 pt-3 text-xs font-medium text-stone-600">
                <span className="font-semibold text-stone-900">{review.name}</span> · {review.area}{' '}
                · {review.pet}
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-stone-600">
          Already a client?{' '}
          <a
            href={siteConfig.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-800"
          >
            Leave us a Google review
          </a>
        </p>
      </div>
    </section>
  );
}