import QuoteForm from './components/QuoteForm';
import Image from 'next/image';
import Gallery from './components/Gallery';
import ServiceAreaMap from './components/ServiceAreaMap';
import Reviews from './components/Reviews';
import MobileActionBar from './components/MobileActionBar';
import { siteConfig } from './data/site';
import HowItWorks from './components/HowItWorks';
import FaqAccordion from './components/FaqAccordion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';


export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="overflow-hidden" tabIndex={-1}>
        {/* Hero */}
        <section className="container-shell hero-shell">
          <div>
            <p className="section-kicker">Serving Boca Raton, FL</p>
            <h1 className="hero-title">
              Mobile dog grooming, <em>right at home in Boca Raton.</em>
            </h1>
            <p className="hero-copy">
              Stress-free mobile grooming with no cages, no noisy salons, and no car rides.
              One-on-one care comes directly to your driveway.
            </p>
            <div className="hero-actions">
              <a href="#quote" className="btn-primary">
                Request a free quote
              </a>
              <a href={siteConfig.smsHref} className="btn-secondary">
                Text us a photo
              </a>
            </div>
          </div>

          <div className="hero-media">
            <div className="hero-media-main">
              <Image
                src="/images/hero-dog-boca.webp"
                alt="Happy freshly groomed dog in Boca Raton after a mobile grooming session"
                fill
                priority
                sizes="(min-width: 900px) 42vw, 90vw"
              />
            </div>
            <div className="hero-badge">
              <strong>60–90</strong>
              <span>Minutes · 1:1 care</span>
            </div>
          </div>
        </section>

        {/* Trust Bar */}
        <section className="trust-strip">
          <div className="container-shell trust-inner">
            <span className="trust-item"><span className="trust-dot" />Licensed &amp; insured</span>
            <span className="trust-item"><span className="trust-dot" />1-on-1 cage-free care</span>
            <span className="trust-item"><span className="trust-dot" />East &amp; west Boca</span>
            <span className="trust-item"><span className="trust-dot" />Gentle shampoos</span>
          </div>
        </section>

        <HowItWorks />

        {/* Services */}
        <section id="services" aria-labelledby="services-heading" className="container-shell section-pad">
          <div className="section-heading">
            <p className="section-kicker">Popular services</p>
            <h2 id="services-heading">Mobile pet grooming services and prices</h2>
            <p>Final price depends on breed, weight, temperament, and coat condition.</p>
          </div>
          <div className="services-grid">
            {siteConfig.services.map((service) => (
              <article key={service.name} className="service-card">
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <span className="service-price">{service.price} →</span>
              </article>
            ))}
          </div>
        </section>
        <Gallery />

        {/* FAQ */}
        <FaqAccordion />

        <ServiceAreaMap />

        {/* Quote Form */}
        <section id="quote" aria-labelledby="quote-heading" className="container-shell section-pad">
          <div className="mx-auto max-w-3xl">
            <div className="section-heading">
              <p className="section-kicker">Ready when you are</p>
              <h2 id="quote-heading">Request a mobile grooming quote</h2>
              <p>Tell us about your pup and we’ll send back pricing and open appointment times.</p>
            </div>
            <div className="quote-panel">
              <QuoteForm />
            </div>
          </div>
        </section>

        <Reviews />
      </main>
      <MobileActionBar />
      <Footer />
    </>
  );
}