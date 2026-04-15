const features = [
  {
    icon: "01",
    title: "Local-first messaging",
    description:
      "Built for neighborhood businesses that need marketing copy to sound clear, warm, and community-aware.",
  },
  {
    icon: "02",
    title: "One input, many formats",
    description:
      "Generate social posts, flyer text, SMS, email copy, website headlines, and a simple weekly content plan.",
  },
  {
    icon: "03",
    title: "Bilingual by design",
    description:
      "Choose English, Spanish, or both so your campaign is ready for the audience you actually serve.",
  },
];

export function Features() {
  return (
    <section className="section" id="features">
      <div className="shell">
        <div className="section-heading">
          <span className="eyebrow">What LaunchLocal does</span>
          <h2>Simple in the flow, polished in the output.</h2>
          <p>
            The experience is designed for busy owners who need clean marketing
            language without starting from a blank page.
          </p>
        </div>

        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
