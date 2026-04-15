export function Hero() {
  return (
    <section className="hero">
      <div className="shell hero-panel">
        <div className="hero-grid">
          <div>
            <div className="nav-bar">
              <div className="brand-lockup">
                <div className="brand-mark">LL</div>
                <div className="brand-copy">
                  <strong>LaunchLocal</strong>
                  <span>Turn one offer into a full local marketing campaign.</span>
                </div>
              </div>
              <a className="secondary-button" href="#generator">
                Try the generator
              </a>
            </div>

            <div className="hero-copy">
              <span className="eyebrow">Built for local businesses</span>
              <h1>One promotion. Every channel ready.</h1>
              <p>
                LaunchLocal helps shops, cafes, salons, restaurants, and service
                businesses turn a single event or offer into polished marketing
                copy they can post, print, text, and send today.
              </p>
              <div className="hero-actions">
                <a className="primary-button" href="#generator">
                  Build my campaign
                </a>
                <a className="secondary-button" href="#features">
                  See what&apos;s included
                </a>
              </div>
              <div className="hero-stats">
                <div className="stat-chip">
                  <strong>7 assets</strong>
                  <span>Generated from one offer</span>
                </div>
                <div className="stat-chip">
                  <strong>2 languages</strong>
                  <span>English, Spanish, or both</span>
                </div>
                <div className="stat-chip">
                  <strong>Fast to copy</strong>
                  <span>Ready for social, SMS, email, and web</span>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-preview">
            <div className="preview-card">
              <h3>Campaign preview</h3>
              <p>
                A clean, judge-friendly demo with realistic content that feels
                ready for a real local business owner.
              </p>
              <div className="preview-stack">
                <div className="mini-panel">
                  <span>Instagram caption</span>
                  <strong>
                    Spring latte launch + pastry weekend special. Come by Harbor
                    &amp; Pine Cafe and bring a friend.
                  </strong>
                </div>
                <div className="mini-panel">
                  <span>Website hero</span>
                  <strong>Spring latte launch with a pastry perk</strong>
                </div>
                <div className="mini-panel">
                  <span>7-day plan</span>
                  <strong>Daily prompts that keep the campaign moving.</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
