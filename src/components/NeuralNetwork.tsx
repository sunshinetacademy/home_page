import { useEffect, useRef } from 'react';

const NUM_LAYERS = 16;
const NUM_SAMPLES = 32;

function easeInOutCubic(x: number): number {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

class VNode {
  parent: VNArray;
  index: number;
  a0: number;
  a1: number;

  constructor(parent: VNArray, index: number) {
    this.parent = parent;
    this.index = index;
    this.a0 = 0;
    this.a1 = 0;
  }
}

class VNArray {
  num: number;
  mult: number;
  rad: number;
  done: boolean;
  ar: VNode[];
  t: number;
  speed: number;
  str: number;

  constructor(n: number, m: number, radius: number) {
    this.num = n;
    this.mult = m;
    this.rad = radius;
    this.done = false;
    this.ar = [];
    this.t = 0;
    this.speed = 0.0;
    this.str = 0.0;
  }

  init(speed: number, str: number) {
    this.done = false;
    this.speed = speed;
    this.str = str;
    this.ar = new Array(this.num);
    for (let i = 0; i < this.num; i++) {
      this.ar[i] = new VNode(this, i);
    }
  }

  display(ctx: CanvasRenderingContext2D) {
    if (this.done) return;
    this.t += this.speed;
    const target = Math.PI * 2 * this.mult;
    const eased = easeInOutCubic((this.t + 1) / 2);
    let angle = target * eased;
    if (this.t >= 1.0) {
      this.t = 1.0;
      angle = target;
    }
    if (angle >= target) {
      this.done = true;
    }
    this.drawNodes(ctx, this.t, angle, this.str);
  }

  drawNodes(ctx: CanvasRenderingContext2D, t: number, angle: number, str: number) {
    for (const vn of this.ar) {
      vn.a0 = (vn.index / this.num) * Math.PI * 2;
      vn.a1 = vn.a0 + angle;
      if (vn.a1 >= vn.a0 + Math.PI * 2 - 0.001) {
        vn.a1 = vn.a0 + Math.PI * 2;
      }

      ctx.beginPath();
      ctx.strokeStyle = 'rgba(200, 200, 255, 0.08)';
      ctx.lineWidth = str * 1.0;
      ctx.arc(0, 0, this.rad, 0, Math.PI * 2);
      ctx.stroke();

      const x = Math.cos(vn.a1) * this.rad;
      const y = Math.sin(vn.a1) * this.rad;
      const size = t * 3.0;
      const glowSize = size * 5.0;

      // Glow
      ctx.save();
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#00FF94';
      ctx.fillStyle = '#00FF94';
      ctx.beginPath();
      ctx.arc(x, y, glowSize, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Node
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw faint connecting lines
    ctx.strokeStyle = 'rgba(0, 255, 148, 0.15)';
    ctx.lineWidth = 0.5;
    for (let i = 0; i < this.ar.length - 1; i++) {
      const curr = this.ar[i];
      const next = this.ar[i + 1];
      const x1 = Math.cos(curr.a1) * this.rad;
      const y1 = Math.sin(curr.a1) * this.rad;
      const x2 = Math.cos(next.a1) * this.rad;
      const y2 = Math.sin(next.a1) * this.rad;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
  }
}

export default function NeuralNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const vnsRef = useRef<VNArray[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    function initVns() {
      const vns: VNArray[] = [];
      const scaleK = canvas!.height / 2 / (NUM_LAYERS + 1);

      for (let i = 1; i <= NUM_LAYERS; i++) {
        const r = i + 0.5;
        const speed = 1.0 / NUM_LAYERS / 4;
        const numS = Math.round(NUM_SAMPLES * r);
        const vna = new VNArray(numS, 3, r * scaleK);
        vna.init(speed * (i % 2 === 0 ? 1 : -1), (NUM_LAYERS - i) * 0.1 + 0.1);
        vns.push(vna);
      }
      vnsRef.current = vns;
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio, 1.5);
      const parent = canvas!.parentElement;
      if (parent) {
        canvas!.width = parent.offsetWidth * dpr;
        canvas!.height = parent.offsetHeight * dpr;
      }
      initVns();
    }

    resize();
    window.addEventListener('resize', resize);

    function render() {
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
      ctx!.fillStyle = '#050505';
      ctx!.fillRect(0, 0, canvas!.width, canvas!.height);
      ctx!.save();
      ctx!.translate(canvas!.width / 2, canvas!.height / 2);

      const scaleK = canvas!.height / 2 / (NUM_LAYERS + 1);
      ctx!.scale(scaleK, scaleK);

      for (const layer of vnsRef.current) {
        layer.display(ctx!);
      }

      ctx!.restore();
      rafRef.current = requestAnimationFrame(render);
    }

    rafRef.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
      }}
    />
  );
}
