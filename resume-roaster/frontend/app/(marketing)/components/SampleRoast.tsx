export default function SampleRoast() {
  return (
    <section id="sample">
      <div className="section">
        <div className="section-label reveal">Live Example</div>
        <h2 className="display reveal delay-1" style={{ fontSize: 'clamp(3rem,7vw,5.5rem)' }}>
          THIS IS WHAT<br />
          <span style={{ color: 'var(--orange)' }}>THE ROAST LOOKS LIKE.</span>
        </h2>
        <p className="reveal delay-2" style={{ color: 'var(--text2)', maxWidth: '520px', margin: '0.75rem 0 0', fontSize: '0.95rem' }}>
          We fed a real (anonymized) resume through the machine. Here's what came out the other side.
        </p>
        <div className="sample-grid" style={{ marginTop: '3rem' }}>
          <div className="resume-snippet reveal">
            <div className="snippet-name">Jordan T.</div>
            <div className="snippet-role">Software Engineer — 3 YOE</div>
            <div className="snippet-divider"></div>
            <div className="snippet-section-title">Experience</div>
            <div className="snippet-bullet">
              <span className="highlight">Responsible for</span> developing features for the company's main product
            </div>
            <div className="snippet-bullet">
              Worked with <span className="highlight">a team</span> to improve backend performance
            </div>
            <div className="snippet-bullet">
              <span className="highlight">Helped with</span> migrating the database to the cloud
            </div>
            <div className="snippet-bullet">
              Participated in code reviews and <span className="highlight">various</span> meetings
            </div>
            <div className="snippet-divider"></div>
            <div className="snippet-section-title">Skills</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text2)' }}>
              Python, JavaScript, SQL, Git, <span className="highlight">Microsoft Office</span>, Agile, REST APIs, <span className="highlight">Team player</span>, Communication
            </div>
          </div>
          <div className="roast-result reveal delay-1">
            <div className="roast-header">
              <div className="score-circle">
                <svg width="64" height="64" viewBox="0 0 64 64">
                  <circle cx="32" cy="32" r="26" fill="none" stroke="#2c2620" strokeWidth="6" />
                  <circle cx="32" cy="32" r="26" fill="none" stroke="#ff4d4d" strokeWidth="6" strokeDasharray="49 114" strokeLinecap="round" />
                </svg>
                <div className="score-overlay">
                  <div className="score-n">31</div>
                  <div className="score-d">/100</div>
                </div>
              </div>
              <div>
                <div className="verdict-text">
                  AGGRESSIVELY VAGUE
                  <span className="verdict-badge">Needs work</span>
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text3)', marginTop: '4px' }}>Resume reviewed in 34s</div>
              </div>
            </div>
            <div className="roast-body">
              <div className="roast-label">🔥 The Roast</div>
              <div className="roast-quote">
                "This resume reads like it was written by someone actively trying to avoid getting hired. 'Responsible for developing features' — which features? For how many users? What stack? Every bullet point is a masterclass in saying a lot while communicating absolutely nothing. And listing Microsoft Office as a technical skill in 2025 is genuinely brave. The only thing missing is 'proficient in breathing.'"
              </div>
              <div className="roast-label" style={{ color: 'var(--green)' }}>✦ Three Fixes</div>
              <div className="fix-item">
                <span className="fix-num">1.</span>
                <span>Replace weak openers ("Responsible for", "Helped with") with strong action verbs + quantified outcomes. Example: "Built 3 customer-facing features used by 40K MAU, reducing support tickets by 18%."</span>
              </div>
              <div className="fix-item">
                <span className="fix-num">2.</span>
                <span>Cut "Microsoft Office" and "Team player" immediately. Replace with specific technologies and tools: Docker, PostgreSQL, React, etc.</span>
              </div>
              <div className="fix-item">
                <span className="fix-num">3.</span>
                <span>Add one sentence per role with the scale of impact: team size, traffic numbers, revenue affected, or performance gains. Numbers make recruiters stop scrolling.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
