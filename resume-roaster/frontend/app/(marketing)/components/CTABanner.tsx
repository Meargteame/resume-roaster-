export default function CTABanner() {
  return (
    <section id="cta" style={{ borderTop: '0.5px solid var(--border)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
        <div className="section-label reveal" style={{ justifyContent: 'center' }}>Get Started</div>
        <h2 className="cta-title display reveal delay-1">
          STOP SENDING<br />
          <span style={{ color: 'var(--orange)' }}>THE SAME BAD</span><br />
          RESUME.
        </h2>
        <p className="cta-sub reveal delay-2">
          One roast. 38 seconds. You'll either be humbled or confirmed. Either way, you win.
        </p>
        <a href="#hero" className="btn-cta-large reveal delay-3">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" y1="3" x2="12" y2="15" />
          </svg>
          ROAST MY RESUME — FREE
        </a>
        <div className="cta-note reveal delay-4">
          No credit card. No account required. Just a PDF and your ego.
        </div>
      </div>
    </section>
  );
}
