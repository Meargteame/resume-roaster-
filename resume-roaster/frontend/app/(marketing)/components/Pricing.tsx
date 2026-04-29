'use client';

import { useState } from 'react';

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section id="pricing" style={{ borderTop: '0.5px solid var(--border)' }}>
      <div className="section">
        <div className="section-label reveal">Plans</div>
        <h2 className="display reveal delay-1" style={{ fontSize: 'clamp(3rem,7vw,5.5rem)' }}>
          SIMPLE PRICING.<br />
          <span style={{ color: 'var(--orange)' }}>NO GOTCHAS.</span>
        </h2>
        <div style={{ marginTop: '2.5rem' }} className="reveal delay-2">
          <div className="pricing-toggle">
            <button 
              className={`toggle-btn ${!isAnnual ? 'active' : ''}`}
              onClick={() => setIsAnnual(false)}
            >
              Monthly
            </button>
            <button 
              className={`toggle-btn ${isAnnual ? 'active' : ''}`}
              onClick={() => setIsAnnual(true)}
            >
              Annual <span className="annual-badge">Save 2 months</span>
            </button>
          </div>
        </div>
        <div className="plans-grid reveal delay-3">
          <div className="plan-card">
            <div className="plan-badge free">Free</div>
            <div className="plan-price">
              <div className="plan-price-num">$0</div>
              <div className="plan-price-per">forever</div>
            </div>
            <div className="plan-desc">One roast. That's it. But it might be the only one you need.</div>
            <div className="plan-divider"></div>
            <div className="plan-feature">
              <svg className="feature-check" viewBox="0 0 18 18" fill="none" stroke="var(--green)" strokeWidth="2" strokeLinecap="round">
                <path d="M3 9l4.5 4.5L15 5" />
              </svg>
              1 resume roast
            </div>
            <div className="plan-feature">
              <svg className="feature-check" viewBox="0 0 18 18" fill="none" stroke="var(--green)" strokeWidth="2" strokeLinecap="round">
                <path d="M3 9l4.5 4.5L15 5" />
              </svg>
              Score + roast + 3 fixes
            </div>
            <div className="plan-feature">
              <svg className="feature-check" viewBox="0 0 18 18" fill="none" stroke="var(--green)" strokeWidth="2" strokeLinecap="round">
                <path d="M3 9l4.5 4.5L15 5" />
              </svg>
              Shareable roast card
            </div>
            <div className="plan-feature">
              <svg className="feature-check" viewBox="0 0 18 18" fill="none" stroke="var(--border2)" strokeWidth="2" strokeLinecap="round">
                <path d="M3 9l4.5 4.5L15 5" />
              </svg>
              <span style={{ color: 'var(--text3)' }}>PDF export</span>
            </div>
            <div className="plan-feature">
              <svg className="feature-check" viewBox="0 0 18 18" fill="none" stroke="var(--border2)" strokeWidth="2" strokeLinecap="round">
                <path d="M3 9l4.5 4.5L15 5" />
              </svg>
              <span style={{ color: 'var(--text3)' }}>Roast history</span>
            </div>
            <button className="btn-plan outline">Start for Free</button>
          </div>
          <div className="plan-card featured">
            <div className="plan-badge pro">Pro</div>
            <div className="plan-price">
              <div className="plan-price-num">{isAnnual ? '$7.50' : '$9'}</div>
              <div className="plan-price-per">{isAnnual ? '/ month, billed annually' : '/ month'}</div>
            </div>
            <div className="plan-desc">For the serial job hunter who needs to iterate fast. Unlimited roasts, full history, PDF export.</div>
            <div className="plan-divider"></div>
            <div className="plan-feature">
              <svg className="feature-check" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="2" strokeLinecap="round">
                <path d="M3 9l4.5 4.5L15 5" />
              </svg>
              Unlimited roasts
            </div>
            <div className="plan-feature">
              <svg className="feature-check" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="2" strokeLinecap="round">
                <path d="M3 9l4.5 4.5L15 5" />
              </svg>
              Score + roast + 3 fixes
            </div>
            <div className="plan-feature">
              <svg className="feature-check" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="2" strokeLinecap="round">
                <path d="M3 9l4.5 4.5L15 5" />
              </svg>
              Shareable roast card
            </div>
            <div className="plan-feature">
              <svg className="feature-check" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="2" strokeLinecap="round">
                <path d="M3 9l4.5 4.5L15 5" />
              </svg>
              PDF report export
            </div>
            <div className="plan-feature">
              <svg className="feature-check" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="2" strokeLinecap="round">
                <path d="M3 9l4.5 4.5L15 5" />
              </svg>
              Full roast history
            </div>
            <button className="btn-plan filled">Get Pro →</button>
          </div>
        </div>
      </div>
    </section>
  );
}
