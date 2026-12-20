import React, { useEffect, useRef } from 'react';
import { Speaker } from '../types';

interface ResumePaperProps {
  resumeText: string;
  activeQuote: string | null;
  speaker: Speaker;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function findQuoteRange(resume: string, quote: string): { start: number; end: number } | null {
  const q = quote.trim();
  if (!q) return null;

  const exactIndex = resume.toLowerCase().indexOf(q.toLowerCase());
  if (exactIndex !== -1) {
    return { start: exactIndex, end: exactIndex + q.length };
  }

  // Fallback: match across differing whitespace or line breaks.
  if (q.length > 500) return null;
  const words = q.split(/\s+/).filter(Boolean).map(escapeRegExp);
  if (words.length === 0) return null;
  const match = new RegExp(words.join('\\s+'), 'i').exec(resume);
  return match ? { start: match.index, end: match.index + match[0].length } : null;
}

export const ResumePaper: React.FC<ResumePaperProps> = ({
  resumeText,
  activeQuote,
  speaker
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const highlightRef = useRef<HTMLElement>(null);

  // Auto-scroll to highlighted quote with smooth animation
  useEffect(() => {
    if (activeQuote && highlightRef.current && containerRef.current) {
      highlightRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }
  }, [activeQuote]);

  const renderContent = () => {
    if (!activeQuote || !activeQuote.trim()) {
      return <span>{resumeText}</span>;
    }

    const range = findQuoteRange(resumeText, activeQuote);
    if (!range) {
      return <span>{resumeText}</span>;
    }

    const before = resumeText.slice(0, range.start);
    const matched = resumeText.slice(range.start, range.end);
    const after = resumeText.slice(range.end);

    return (
      <>
        <span>{before}</span>
        <mark
          ref={highlightRef}
          key={`${range.start}-${range.end}`}
          className={`marker-highlight ${speaker}`}
        >
          {matched}
        </mark>
        <span>{after}</span>
      </>
    );
  };

  return (
    <div className="arena-paper" ref={containerRef}>
      {renderContent()}
    </div>
  );
};
