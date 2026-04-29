'use client';

import { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "Is my resume stored anywhere?",
      a: "Your resume is processed in memory and immediately discarded after analysis. We don't store your PDF, your personal details, or your work history. We only save the roast result (score, verdict, fixes) linked to your account. You can delete that anytime."
    },
    {
      q: "How accurate is the AI score?",
      a: "The score is calibrated against patterns from thousands of job postings and recruiter feedback. It's not a guarantee — a 90/100 doesn't mean you'll get the job, and a 40/100 doesn't mean you won't. But the structural feedback (vague bullets, missing metrics, weak formatting) is consistently reliable and actionable."
    },
    {
      q: "What file formats do you accept?",
      a: "PDF only, up to 10MB. If your resume is a Word doc, export it as PDF first — it usually looks better anyway and ensures the formatting is preserved exactly as you intended."
    },
    {
      q: "Can I cancel Pro anytime?",
      a: "Yes, cancel anytime from your account settings. No questions asked, no cancellation fees. Your Pro access stays active until the end of your billing period. We're not the gym."
    },
    {
      q: "Does it work for all industries?",
      a: "The core feedback — strong verbs, quantified achievements, clean formatting, no filler — applies to almost every industry. That said, it works best for tech, product, finance, and business roles. Creative portfolios (design, film, art) have different conventions and may receive less relevant feedback."
    },
    {
      q: "What AI powers the roast?",
      a: "Claude by Anthropic — one of the most capable and nuanced language models available. We chose it specifically for its ability to read PDFs directly and give structured, specific feedback rather than generic platitudes."
    }
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" style={{ borderTop: '0.5px solid var(--border)' }}>
      <div className="section">
        <div className="section-label reveal">FAQ</div>
        <h2 className="display reveal delay-1" style={{ fontSize: 'clamp(3rem,7vw,5.5rem)' }}>
          GOOD QUESTIONS.<br />
          <span style={{ color: 'var(--orange)' }}>STRAIGHT ANSWERS.</span>
        </h2>
        <div className="faq-list reveal delay-2">
          {faqs.map((faq, i) => (
            <div 
              key={i}
              className={`faq-item ${openIndex === i ? 'open' : ''}`}
              onClick={() => toggleFaq(i)}
            >
              <div className="faq-q">
                {faq.q}
                <svg className="faq-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </div>
              <div className="faq-a">{faq.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
