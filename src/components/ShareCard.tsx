import React, { useEffect, useRef } from 'react';

interface Props { score: number; headline: string; burn: string }

function wrap(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxW: number, lineH: number): number {
  let line = '';
  for (const word of text.split(/\s+/)) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, y);
      line = word;
      y += lineH;
    } else line = test;
  }
  ctx.fillText(line, x, y);
  return y + lineH;
}

export const ShareCard: React.FC<Props> = ({ score, headline, burn }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext('2d');
    if (!c || !ctx) return;

    let cancelled = false;
    let loadedImg: HTMLImageElement | undefined;

    const draw = () => {
      if (cancelled) return;
      ctx.fillStyle = '#F4EEDD';
      ctx.fillRect(0, 0, 1080, 1080);
      ctx.strokeStyle = '#111';
      ctx.lineWidth = 8;
      ctx.strokeRect(40, 40, 1000, 1000);

      ctx.fillStyle = '#111';
      ctx.font = '700 40px "IBM Plex Mono", monospace';
      ctx.fillText('RESUME ROAST BATTLE', 90, 120);

      const scoreText = String(score);
      ctx.font = '800 280px "Bricolage Grotesque", system-ui, sans-serif';
      const scoreWidth = ctx.measureText(scoreText).width;
      ctx.fillText(scoreText, 90, 420);

      ctx.font = '600 48px "IBM Plex Mono", monospace';
      ctx.fillText('/ 100', 90 + scoreWidth + 20, 420);

      if (loadedImg) ctx.drawImage(loadedImg, 760, 150, 240, 240);

      ctx.font = '800 54px "Bricolage Grotesque", system-ui, sans-serif';
      const y = wrap(ctx, headline.toUpperCase(), 90, 540, 900, 64);

      ctx.font = 'italic 500 40px Georgia, serif';
      if (burn) wrap(ctx, `"${burn}"`, 90, y + 48, 900, 56);

      ctx.font = '600 28px "IBM Plex Mono", monospace';
      ctx.fillStyle = '#666';
      ctx.fillText('Roasted by two rabbits. No resumes were stored.', 90, 990);
    };

    draw();
    if (document.fonts?.ready) {
      document.fonts.ready.then(draw);
    }

    const img = new Image();
    img.onload = () => {
      loadedImg = img;
      draw();
    };
    img.src = '/mascots/recruiter-avatar.png';

    return () => {
      cancelled = true;
    };
  }, [score, headline, burn]);

  const download = () => {
    ref.current?.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'resume-roast.png';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  };

  return (
    <div className="feature-card">
      <span className="feature-title">Share your roast</span>
      <canvas ref={ref} width={1080} height={1080} className="share-canvas" />
      <button type="button" className="btn btn-primary" onClick={download}>Download roast card</button>
    </div>
  );
};
