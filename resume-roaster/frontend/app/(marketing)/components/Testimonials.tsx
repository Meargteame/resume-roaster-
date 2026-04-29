export default function Testimonials() {
  const testimonials = [
    {
      quote: "Got a 28/100. I was honestly offended. Then I rewrote it using the fixes and got 3 interviews in my first week of applying. I owe this tool an apology.",
      name: "Marcus K.",
      role: "Now @ Stripe · Software Engineer",
      initials: "MK",
      color: "rgba(232,92,26,0.12)",
      textColor: "var(--orange)"
    },
    {
      quote: "The roast said my resume 'reads like a job description written by someone who has never done the job.' It was deeply personal. And completely correct. 10/10.",
      name: "Aisha L.",
      role: "Product Manager · Series B Startup",
      initials: "AL",
      color: "rgba(62,207,142,0.1)",
      textColor: "var(--green)"
    },
    {
      quote: "Shared my 41/100 on Twitter as a joke. It went semi-viral. Got a DM from a recruiter at a company I'd been trying to get into for two years. The roast literally got me a job interview.",
      name: "Raj S.",
      role: "Data Scientist · Ex-jobseeker",
      initials: "RS",
      color: "rgba(55,138,221,0.1)",
      textColor: "#5ab0f5"
    }
  ];

  return (
    <section id="testimonials" style={{ borderTop: '0.5px solid var(--border)' }}>
      <div className="section">
        <div className="section-label reveal">Results</div>
        <h2 className="display reveal delay-1" style={{ fontSize: 'clamp(3rem,7vw,5.5rem)' }}>
          THEY HATED IT.<br />
          <span style={{ color: 'var(--orange)' }}>THEN THEY GOT HIRED.</span>
        </h2>
        <div className="testi-grid" style={{ marginTop: '3rem' }}>
          {testimonials.map((t, i) => (
            <div key={i} className={`testi-card reveal ${i > 0 ? `delay-${i}` : ''}`}>
              <div className="testi-stars">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} className="star" viewBox="0 0 20 20">
                    <path d="M10 1l2.39 7.26H20l-6.19 4.5 2.39 7.26L10 15.52 3.8 20.02l2.39-7.26L0 8.26h7.61z" />
                  </svg>
                ))}
              </div>
              <div className="testi-quote">{t.quote}</div>
              <div className="testi-author">
                <div className="testi-avatar" style={{ background: t.color, color: t.textColor }}>
                  {t.initials}
                </div>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
