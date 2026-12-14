export function Hero({ company, totalCount, liveCount, categoryCount }) {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-badge">
          <span className="pulse-dot" aria-hidden="true" />
          <span>{company.heroBadge || "Live Client Showcase"}</span>
        </div>

        <h1 className="hero-title">
          {company.heroTitle || "Websites built to perform. Explore our live demos."}
        </h1>
        <p className="hero-subtitle">
          {company.heroSubtitle ||
            "A curated collection of staging environments, interactive prototypes, and live production sites prepared for client walkthroughs."}
        </p>

        <div className="hero-stats" aria-label="Showcase summary">
          <div className="stat-pill">
            <span className="stat-value">{totalCount}</span>
            <span className="stat-label">Total Demos</span>
          </div>
          <div className="stat-pill">
            <span className="stat-value">{liveCount}</span>
            <span className="stat-label">Live &amp; Ready</span>
          </div>
          <div className="stat-pill">
            <span className="stat-value">{categoryCount}</span>
            <span className="stat-label">Industries</span>
          </div>
        </div>
      </div>
    </section>
  );
}
