const steps = [
  {
    number: '01',
    title: 'Request a Quote',
    description: 'Send your dog’s breed, weight, and neighborhood by text or form.',
  },
  {
    number: '02',
    title: 'We Come to Your Driveway',
    description: 'Our self-contained setup arrives with fresh warm water and onboard power.',
  },
  {
    number: '03',
    title: 'Happy, Clean Pup',
    description: 'One-on-one, cage-free grooming finished in about 60–90 minutes right at home.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-5xl px-4 py-16">
      <h2 className="text-center text-3xl font-bold tracking-tight">How It Works</h2>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {steps.map((step) => (
          <div
            key={step.number}
            className="rounded-2xl border border-stone-200 bg-white p-6 text-center shadow-sm"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-teal-100 text-sm font-bold text-teal-800">
              {step.number}
            </span>
            <h3 className="mt-4 text-lg font-semibold text-stone-900">{step.title}</h3>
            <p className="mt-2 text-sm text-stone-600">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}