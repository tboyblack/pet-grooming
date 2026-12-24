import QuoteForm from './components/QuoteForm';
import Gallery from './components/Gallery';
import ServiceAreaMap from './components/ServiceAreaMap';
import Reviews from './components/Reviews';
import MobileActionBar from './components/MobileActionBar';
import { siteConfig } from './data/site';
import HowItWorks from './components/HowItWorks';
import FaqAccordion from './components/FaqAccordion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';


const PHONE_DISPLAY = '(561) 555-0199';
const PHONE_HREF = 'tel:+15615550199';
const SMS_HREF = 'sms:+15615550199';

const services = [
  {
    name: 'Full Groom',
    price: 'Starting at $85',
    description: 'Warm bath, blueberry facial, blow-dry, full haircut, nail trim, and ear cleaning.',
  },
  {
    name: 'Bath & Tidy',
    price: 'Starting at $60',
    description: 'Bath, brush-out, sanitary/face/feet trim, nail trim, and ear cleaning.',
  },
  {
    name: 'Puppy’s First Groom',
    price: 'Starting at $50',
    description: 'Gentle introduction to bathing, brushing, and dryer sounds for pups under 6 months.',
  },
  {
    name: 'De-Shedding Add-On',
    price: 'Starting at $25',
    description: 'Specialized shampoo and undercoat removal to keep your home fur-free.',
  },
];

const faqs = [
  {
    q: 'Do you need access to my water or electricity?',
    a: 'No! Our grooming setup is self-contained with fresh warm water and onboard power. We just need a safe place to park.',
  },
  {
    q: 'Which areas of Boca Raton do you cover?',
    a: 'We serve East Boca, West Boca, Mizner Park, Boca Del Mar, and surrounding border neighborhoods.',
  },
  {
    q: 'How long does an appointment take?',
    a: 'Most grooms take 60 to 90 minutes depending on breed, size, and coat condition—one-on-one with no waiting in cages.',
  },
];

export default function HomePage() {
  return (
    <>
      <Navbar />
    <main>
        {/* Hero */}
<section className="mx-auto max-w-5xl px-4 py-12 sm:py-20">
  <div className="grid items-center gap-10 md:grid-cols-2">
    <div className="text-center md:text-left">
      <p className="mb-3 inline-block rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-teal-800">
        Serving Boca Raton, FL
      </p>
      <h1 className="text-4xl font-extrabold tracking-tight text-stone-900 sm:text-5xl">
        Stress-Free Mobile Pet Grooming at Your Doorstep
      </h1>
      <p className="mt-4 text-lg text-stone-600">
        We come right to your driveway. One-on-one care with no cages, no noisy salons, and no
        car rides for your pup.
      </p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
        <a
          href="#quote"
          className="rounded-lg bg-teal-700 px-6 py-3 text-base font-semibold text-white transition hover:bg-teal-800"
        >
          Request a Quote
        </a>
        <a
          href={siteConfig.smsHref}
          className="rounded-lg border border-stone-300 bg-white px-6 py-3 text-base font-semibold text-stone-800 transition hover:bg-stone-100"
        >
          Text Us a Photo
        </a>
      </div>
    </div>

    <div className="overflow-hidden rounded-3xl border border-stone-200 bg-stone-100 shadow-lg">
      <img
        src="/images/hero-dog-boca.webp"
        alt="Happy freshly groomed dog in Boca Raton after a mobile grooming session"
        className="aspect-[4/3] w-full object-cover md:aspect-square"
      />
    </div>
  </div>
</section>

      {/* Trust Bar */}
      <section className="border-y border-stone-200 bg-white py-6">
        <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-6 px-4 text-sm font-medium text-stone-700">
          <span>✓ Licensed &amp; Insured</span>
          <span>✓ 1-on-1 Cage-Free Care</span>
          <span>✓ East &amp; West Boca</span>
          <span>✓ Gentle, Hypoallergenic Shampoos</span>
        </div>
      </section>

<HowItWorks />

      {/* Services */}
      <section id="services" className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold tracking-tight">Services &amp; Starting Prices</h2>
        <p className="mt-2 text-center text-sm text-stone-600">
          Final price depends on breed, weight, and coat condition.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.name}
              className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-baseline justify-between">
                <h3 className="text-lg font-semibold">{service.name}</h3>
                <span className="text-sm font-semibold text-teal-700">{service.price}</span>
              </div>
              <p className="mt-2 text-sm text-stone-600">{service.description}</p>
            </div>
          ))}
        </div>
      </section>
      <Gallery />

      {/* FAQ */}
      <FaqAccordion />

      

      <ServiceAreaMap />

      {/* Quote Form */}
      <section id="quote" className="mx-auto max-w-2xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold tracking-tight">Request a Quote</h2>
        <p className="mt-2 text-center text-sm text-stone-600">
          Tell us about your dog and we’ll get back to you with a quote and open time slots.
        </p>
        <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
          <QuoteForm />
        </div>
      </section>

      <Reviews />

      <MobileActionBar />
            

      {/* Footer */}
      <Footer />
    </main>
    </>
  );
}