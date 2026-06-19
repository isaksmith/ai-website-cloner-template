const LOGO_PLACEHOLDERS = [
  "Nubank", "Ramp", "Goldman", "Citadel", "Palantir",
  "DoorDash", "Cisco", "Brex", "Flexport", "Anduril",
  "Databricks", "Snowflake", "Stripe", "Coinbase", "Robinhood",
  "Notion", "Figma", "Linear", "Vercel", "Scale",
  "Anthropic", "OpenAI", "Meta", "Google", "Microsoft",
];

export function BuildWithDevinSection() {
  return (
    <section id="home-cta" className="relative z-[1] bg-devin-white pb-[var(--space-4xl)] pt-[var(--space-4xl)] text-devin-black">
      <div className="devin-container">
        <div className="devin-grid">
          <div className="col-span-12 text-center lg:col-span-10 lg:col-start-2">
            <p className="mb-4 text-base uppercase tracking-wider text-devin-gray">Industry leaders choose to</p>
            <h2 id="home-cta__title" className="devin-h2">
              Build with <span className="devin-text-accent">Devin</span>
            </h2>
            <div className="mt-8">
              <button type="button" className="devin-btn-primary">
                Hear from our customers
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5 lg:gap-3">
          {LOGO_PLACEHOLDERS.map((name) => (
            <div
              key={name}
              className="flex aspect-[1.6/1] items-center justify-center rounded-lg bg-devin-card-bg px-3 transition-colors hover:bg-devin-primary-05"
            >
              <span className="text-center text-xs font-medium uppercase tracking-wide text-devin-gray sm:text-sm">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
