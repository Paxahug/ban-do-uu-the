import { useLayoutEffect } from 'react';
import type { RefObject } from 'react';

const width = 1080;
const height = 1350;
const inset = 86;
const background = '#193f37';
const cream = '#fbf5e7';
const accent = '#f1c693';

function wrapText(context: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const lines: string[] = [];
  let line = '';
  for (const word of text.trim().split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && context.measureText(next).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  return [...lines, line];
}

function drawText(context: CanvasRenderingContext2D, text: string, top: number, size: number, font: string, maxHeight: number) {
  const maxWidth = width - inset * 2;
  let lines: string[];
  let lineHeight: number;
  do {
    context.font = `${size}px ${font}`;
    lineHeight = size * 1.2;
    lines = wrapText(context, text, maxWidth);
    size -= 2;
  } while (size >= 20 && lines.length * lineHeight > maxHeight);

  lines.forEach((line, index) => context.fillText(line, width / 2, top + index * lineHeight, maxWidth));
  return top + lines.length * lineHeight;
}

function drawCompass(context: CanvasRenderingContext2D) {
  context.save();
  context.translate(width / 2, 435);
  context.strokeStyle = '#739285';
  context.lineWidth = 2;
  for (const radius of [100, 159, 218]) {
    context.beginPath();
    context.arc(0, 0, radius, 0, 2 * Math.PI);
    context.stroke();
  }

  for (let index = 0; index < 24; index++) {
    context.save();
    context.rotate(index * Math.PI / 12);
    context.beginPath();
    context.moveTo(0, -205);
    context.lineTo(0, -218);
    context.stroke();
    context.restore();
  }

  context.rotate(Math.PI / 4);
  context.fillStyle = accent;
  context.beginPath();
  context.moveTo(0, -164);
  context.lineTo(36, 0);
  context.lineTo(0, 39);
  context.lineTo(-36, 0);
  context.closePath();
  context.fill();
  context.strokeStyle = accent;
  context.lineWidth = 3;
  context.beginPath();
  context.moveTo(36, 0);
  context.lineTo(0, 164);
  context.lineTo(-36, 0);
  context.stroke();
  context.fillStyle = background;
  context.beginPath();
  context.arc(0, 0, 8, 0, 2 * Math.PI);
  context.fill();
  context.restore();
}

export function BetaResultCard({ title, tagline, canvas }: {
  title: string;
  tagline: string;
  canvas: RefObject<HTMLCanvasElement | null>;
}) {
  useLayoutEffect(() => {
    const context = canvas.current?.getContext('2d');
    if (!context) return;
    context.fillStyle = background;
    context.fillRect(0, 0, width, height);
    context.strokeStyle = '#739285';
    context.lineWidth = 2;
    context.strokeRect(33, 33, width - 66, height - 66);
    drawCompass(context);

    context.textAlign = 'center';
    context.textBaseline = 'top';
    context.fillStyle = accent;
    context.font = 'bold 30px system-ui, sans-serif';
    context.fillText('BẢN ĐỒ ƯU THẾ', width / 2, 88);
    context.fillText('KẾT QUẢ TRẮC NGHIỆM', width / 2, 724);

    context.fillStyle = cream;
    const titleBottom = drawText(context, title, 791, 95, 'Cambria, "Times New Roman", serif', 260);
    drawText(context, tagline, titleBottom + 28, 40, 'system-ui, sans-serif', height - titleBottom - 115);
  }, [canvas, title, tagline]);

  return (
    <canvas ref={canvas} className="beta-result-card" width={width} height={height} role="img" aria-label={`Thẻ ưu thế: ${title}. ${tagline}`}>
      {title}. {tagline}
    </canvas>
  );
}
