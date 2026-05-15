import { useMemo } from 'react';

function generateSVGDataURL(text: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#00FF94"/>
        <stop offset="100%" style="stop-color:#6C5CE7"/>
      </linearGradient>
    </defs>
    <rect width="500" height="500" fill="#050505"/>
    <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
      font-family="Space Grotesk, sans-serif" font-size="120" font-weight="700"
      fill="url(#g)" opacity="0.9">${text}</text>
  </svg>`;
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}

export default function StemSpinner() {
  const layers = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => ({
      id: i,
      bgImage: generateSVGDataURL('STEM'),
      delay: i * -1.67,
    }));
  }, []);

  return (
    <div
      className="relative mx-auto"
      style={{
        width: 300,
        height: 300,
        perspective: 1000,
        transformStyle: 'preserve-3d',
      }}
    >
      {layers.map((layer) => (
        <div
          key={layer.id}
          className="absolute inset-0"
          style={{
            backgroundImage: `url('${layer.bgImage}')`,
            backgroundSize: '100% 100%',
            animation: 'stemSpin 10s linear infinite',
            animationDelay: `${layer.delay}s`,
            opacity: 0.15 + layer.id * 0.12,
            borderRadius: 8,
          }}
        />
      ))}
    </div>
  );
}
