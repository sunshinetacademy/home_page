import { useEffect, useRef } from 'react';

const GRID_W = 80;
const GRID_H = 40;
const CELL_SIZE = 16;
const MORPH_SPEED = 0.02;

const WORD_1: Record<string, number[][]> = {
  'C': [[2,2],[2,3],[2,4],[2,5],[2,6],[3,2],[3,6],[4,2],[4,5],[4,6]],
  'O': [[2,3],[2,4],[2,5],[3,2],[3,6],[4,3],[4,4],[4,5]],
  'D': [[2,2],[2,3],[2,4],[2,5],[2,6],[3,2],[3,6],[4,3],[4,4],[4,5]],
  'E': [[2,2],[2,3],[2,4],[2,5],[2,6],[3,2],[3,4],[3,6],[4,2],[4,4],[4,6]],
};

const WORD_2: Record<string, number[][]> = {
  'ك': [[2,6],[3,5],[3,4],[3,3],[4,2],[4,3],[4,4],[4,5],[4,6]],
  'و': [[2,2],[2,3],[2,4],[2,5],[2,6],[3,3],[3,5],[4,4]],
  'د': [[2,2],[2,3],[2,4],[2,5],[2,6],[3,2],[3,6],[4,3],[4,4],[4,5]],
};

function getLetterOffset(letter: string, wordIndex: number): number {
  const isArabic = /[\u0600-\u06FF]/.test(letter);
  return wordIndex * (isArabic ? 10 : 12);
}

function getWordWidth(word: Record<string, number[][]>): number {
  return Object.keys(word).length * 12;
}

function centerWord(word: Record<string, number[][]>): number {
  return (GRID_W - getWordWidth(word)) / 2;
}

export default function AlgorithmGlyphWeaver() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = GRID_W * CELL_SIZE;
    canvas.height = GRID_H * CELL_SIZE;

    function render() {
      ctx!.fillStyle = '#050505';
      ctx!.fillRect(0, 0, canvas!.width, canvas!.height);

      ctx!.fillStyle = '#00FF94';

      const t = (Math.sin(performance.now() * 0.001 * MORPH_SPEED * 60) + 1) / 2;

      const keys1 = Object.keys(WORD_1);
      const keys2 = Object.keys(WORD_2);

      for (let ki = 0; ki < Math.max(keys1.length, keys2.length); ki++) {
        const key1 = keys1[ki] || keys1[keys1.length - 1];
        const key2 = keys2[ki] || keys2[keys2.length - 1];

        const offset1 = centerWord(WORD_1) + getLetterOffset(key1, keys1.indexOf(key1));
        const offset2 = centerWord(WORD_2) + getLetterOffset(key2, keys2.indexOf(key2));

        const englishDots = WORD_1[key1]?.map(pt => ({ x: pt[0] + offset1, y: pt[1] + 12 })) || [];
        const arabicDots = WORD_2[key2]?.map(pt => ({ x: pt[0] + offset2, y: pt[1] + 12 })) || [];

        const maxLen = Math.max(englishDots.length, arabicDots.length);

        // Draw dots
        ctx!.fillStyle = '#00FF94';
        for (let i = 0; i < maxLen; i++) {
          const start = englishDots[i] || englishDots[englishDots.length - 1];
          const end = arabicDots[i] || arabicDots[arabicDots.length - 1];

          const cx1 = (start.x + end.x) * 0.5 + (Math.random() - 0.5) * 10;
          const cy1 = (start.y + end.y) * 0.5 + (Math.random() - 0.5) * 10;
          const cx2 = (start.x + end.x) * 0.5 + (Math.random() - 0.5) * 10;
          const cy2 = (start.y + end.y) * 0.5 + (Math.random() - 0.5) * 10;

          const x = bezierPoint(start.x, cx1, cx2, end.x, t);
          const y = bezierPoint(start.y, cy1, cy2, end.y, t);

          ctx!.beginPath();
          ctx!.arc(x * CELL_SIZE, y * CELL_SIZE, 3, 0, Math.PI * 2);
          ctx!.fill();
        }

        // Draw faint connecting lines
        ctx!.strokeStyle = 'rgba(0, 255, 148, 0.15)';
        ctx!.lineWidth = 1;
        for (let i = 0; i < maxLen - 1; i++) {
          const startA = englishDots[i] || englishDots[englishDots.length - 1];
          const endA = arabicDots[i] || arabicDots[arabicDots.length - 1];
          const startB = englishDots[i + 1] || englishDots[englishDots.length - 1];
          const endB = arabicDots[i + 1] || arabicDots[arabicDots.length - 1];

          const cx1a = (startA.x + endA.x) * 0.5;
          const cy1a = (startA.y + endA.y) * 0.5;
          const cx2a = (startA.x + endA.x) * 0.5;
          const cy2a = (startA.y + endA.y) * 0.5;

          const cx1b = (startB.x + endB.x) * 0.5;
          const cy1b = (startB.y + endB.y) * 0.5;
          const cx2b = (startB.x + endB.x) * 0.5;
          const cy2b = (startB.y + endB.y) * 0.5;

          const posAx = bezierPoint(startA.x, cx1a, cx2a, endA.x, t);
          const posAy = bezierPoint(startA.y, cy1a, cy2a, endA.y, t);
          const posBx = bezierPoint(startB.x, cx1b, cx2b, endB.x, t);
          const posBy = bezierPoint(startB.y, cy1b, cy2b, endB.y, t);

          ctx!.beginPath();
          ctx!.moveTo(posAx * CELL_SIZE, posAy * CELL_SIZE);
          ctx!.lineTo(posBx * CELL_SIZE, posBy * CELL_SIZE);
          ctx!.stroke();
        }
      }

      rafRef.current = requestAnimationFrame(render);
    }

    function bezierPoint(a: number, b: number, c: number, d: number, t: number): number {
      const invT = 1 - t;
      return invT * invT * invT * a + 3 * invT * invT * t * b + 3 * invT * t * t * c + t * t * t * d;
    }

    rafRef.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: '100%',
        maxWidth: GRID_W * CELL_SIZE,
        height: 'auto',
      }}
    />
  );
}
