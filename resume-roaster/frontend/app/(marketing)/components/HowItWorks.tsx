export default function HowItWorks() {
  return (
    <section id="how">
      <div className="section">
        <div className="section-label reveal">Process</div>
        <h2 className="display reveal delay-1" style={{ fontSize: 'clamp(3rem,7vw,5.5rem)' }}>
          THREE STEPS.<br />
          <span style={{ color: 'var(--orange)' }}>ZERO SUGARCOATING.</span>
        </h2>
        <div className="steps-grid">
          <div className="step reveal">
            <div className="step-num">01</div>
            <div className="step-icon">
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
            </div>
            <div className="step-title">Upload your resume</div>
            <div className="step-desc">Drag and drop your PDF. It takes under 5 seconds. We don't store it any longer than we need to.</div>
          </div>
          <div className="step reveal delay-1">
            <div className="step-num">02</div>
            <div className="step-icon">
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4l3 3" />
              </svg>
            </div>
            <div className="step-title">AI reads every line</div>
            <div className="step-desc">Claude AI scans your resume for weak verbs, missing metrics, formatting sins, and everything else recruiters silently judge you for.</div>
          </div>
          <div className="step reveal delay-2">
            <div className="step-num">03</div>
            <div className="step-icon">
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <div className="step-title">Get your roast + fixes</div>
            <div className="step-desc">A score from 0–100, a pointed roast of your biggest mistakes, and 3 concrete fixes you can apply today. Share your score, fix your resume.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
