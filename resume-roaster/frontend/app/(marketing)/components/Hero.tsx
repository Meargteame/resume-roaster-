'use client';

import { useState, useRef } from 'react';

interface RoastResult {
  score: number;
  verdict: string;
  severity: string;
  roast: string;
  fixes: string[];
  reviewTime: number;
}

export default function Hero() {
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<RoastResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleFileSelect = async (file: File) => {
    if (file.type !== 'application/pdf') {
      setError('Please upload a PDF file');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError('File size must be under 10MB');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/roast', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to process resume');
      }

      const data = await response.json();
      setResult(data);
      
      // Scroll to result
      setTimeout(() => {
        document.getElementById('roast-result')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score < 41) return 'var(--red)';
    if (score < 71) return '#ff9500';
    if (score < 86) return 'var(--green)';
    return 'var(--green)';
  };

  const getSeverityColor = (severity: string) => {
    if (severity === 'Needs work') return { bg: 'rgba(255,77,77,0.12)', color: '#ff7070', border: 'rgba(255,77,77,0.25)' };
    if (severity === 'Getting there') return { bg: 'rgba(255,149,0,0.12)', color: '#ff9500', border: 'rgba(255,149,0,0.25)' };
    return { bg: 'rgba(62,207,142,0.12)', color: 'var(--green)', border: 'rgba(62,207,142,0.25)' };
  };

  return (
    <div style={{ position: 'relative', borderBottom: '0.5px solid var(--border)' }}>
      <div id="hero">
        <div className="hero-bg-text" aria-hidden="true">ROAST</div>
        
        <div className="hero-content-wrapper">
          <div className="hero-left">
            <div className="hero-tag reveal">AI-Powered Resume Analysis</div>
            <h1 className="hero-title reveal delay-1">
              YOUR<br />
              RESUME<br />
              <span className="fire">IS ON</span><br />
              <span className="outline">FIRE.</span>
            </h1>
            <p className="hero-sub reveal delay-2">
              Upload your resume and get a brutally honest AI score, a roast that actually stings, and 3 fixes that'll change your callback rate. No fluff. No lies. No mercy.
            </p>
          </div>

          <div className="hero-right">{error && (
          <div style={{ 
            background: 'rgba(255,77,77,0.12)', 
            border: '0.5px solid rgba(255,77,77,0.25)',
            color: '#ff7070',
            padding: '1rem',
            borderRadius: '8px',
            marginBottom: '1.5rem',
            fontSize: '0.9rem'
          }}>
            {error}
          </div>
        )}
            <div 
              className={`upload-zone reveal delay-3 ${isDragging ? 'dragging' : ''}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              style={isDragging ? { borderColor: 'var(--orange)', background: 'rgba(232,92,26,0.07)' } : {}}
            >
              <div className="upload-inner">
                <div className="upload-icon-box">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--orange)' }}>
                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="12" y1="18" x2="12" y2="12" />
                    <polyline points="9 15 12 12 15 15" />
                  </svg>
                </div>
                <div>
                  <div className="upload-text-main">Drop your resume here</div>
                  <div className="upload-text-sub">PDF format · up to 10MB</div>
                </div>
              </div>
              <div className="upload-or">or</div>
              <button 
                className="btn-roast" 
                onClick={() => fileInputRef.current?.click()}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{ animation: 'spin 1s linear infinite' }}>
                      <circle cx="12" cy="12" r="10" opacity="0.25" />
                      <path d="M12 2a10 10 0 0 1 10 10" />
                    </svg>
                    ROASTING...
                  </>
                ) : (
                  <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                      <polyline points="17 8 12 3 7 8" />
                      <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                    BROWSE & ROAST FOR FREE
                  </>
                )}
              </button>
              <input 
                type="file" 
                ref={fileInputRef}
                accept=".pdf" 
                style={{ display: 'none' }}
                onChange={handleFileInputChange}
                disabled={isLoading}
              />
            </div>
          </div>
        </div>

        {result && (
          <div id="roast-result" style={{ marginTop: '3rem', maxWidth: '560px' }}>
            <div className="roast-result">
              <div className="roast-header">
                <div className="score-circle">
                  <svg width="64" height="64" viewBox="0 0 64 64">
                    <circle cx="32" cy="32" r="26" fill="none" stroke="#2c2620" strokeWidth="6" />
                    <circle 
                      cx="32" cy="32" r="26" 
                      fill="none" 
                      stroke={getScoreColor(result.score)} 
                      strokeWidth="6"
                      strokeDasharray={`${result.score * 1.63} 163`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="score-overlay">
                    <div className="score-n" style={{ color: getScoreColor(result.score) }}>{result.score}</div>
                    <div className="score-d">/100</div>
                  </div>
                </div>
                <div>
                  <div className="verdict-text">
                    {result.verdict}
                    <span 
                      className="verdict-badge" 
                      style={{
                        background: getSeverityColor(result.severity).bg,
                        color: getSeverityColor(result.severity).color,
                        border: `0.5px solid ${getSeverityColor(result.severity).border}`
                      }}
                    >
                      {result.severity}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text3)', marginTop: '4px' }}>
                    Resume reviewed in {result.reviewTime}s
                  </div>
                </div>
              </div>
              <div className="roast-body">
                <div className="roast-label">🔥 The Roast</div>
                <div className="roast-quote">{result.roast}</div>
                <div className="roast-label" style={{ color: 'var(--green)' }}>✦ Three Fixes</div>
                {result.fixes.map((fix, i) => (
                  <div key={i} className="fix-item">
                    <span className="fix-num">{i + 1}.</span>
                    <span>{fix}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="hero-stats reveal delay-4">
          <div className="stat-item">
            <div className="stat-num">4<span>,</span>200<span>+</span></div>
            <div className="stat-label">Resumes Roasted</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-num">38<span>s</span></div>
            <div className="stat-label">Average Roast Time</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-num">3<span>x</span></div>
            <div className="stat-label">More Callbacks After Fixes</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-num">Free</div>
            <div className="stat-label">To Start</div>
          </div>
        </div>
      </div>
    </div>
  );
}
