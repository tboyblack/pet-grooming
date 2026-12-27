import { siteConfig } from '../data/site';

export default function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="border-y border-[#dde5e1] bg-white">
      <div className="container-shell section-pad">
        <div className="section-heading">
          <p className="section-kicker">From local pet parents</p>
          <h2 id="reviews-heading">Boca Raton pet grooming reviews</h2>
        </div>
        <div className="reviews-grid">
          {siteConfig.reviews.map((review) => (
            <figure key={`${review.name}-${review.area}`} className="review-card">
              <div>
                <div
                  className="review-stars"
                  role="img"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {'★'.repeat(review.rating)}
                </div>
                <blockquote>“{review.quote}”</blockquote>
              </div>
              <figcaption>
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