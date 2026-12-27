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
    <section id="how-it-works" aria-labelledby="how-it-works-heading" className="container-shell section-pad">
      <div className="section-heading">
        <p className="section-kicker">Simple &amp; stress-free</p>
        <h2 id="how-it-works-heading">How mobile dog grooming works</h2>
      </div>
      <div className="how-grid">
        {steps.map((step) => (
          <div key={step.number} className="how-card">
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}