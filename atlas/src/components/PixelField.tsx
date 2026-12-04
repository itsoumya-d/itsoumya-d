import { useEffect, useRef } from "react";

interface PixelFieldProps {
  active: boolean;
  className?: string;
}

interface Pixel {
  x: number;
  y: number;
  base: number;
  peak: number;
  size: number;
  phase: number;
  delay: number;
}

export function PixelField({ active, className = "" }: PixelFieldProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pixels: Pixel[] = [];
    let frame = 0;
    let width = 0;
    let height = 0;
    let start = performance.now();

    const build = () => {
      width = Math.max(1, Math.floor(host.clientWidth));
      height = Math.max(1, Math.floor(host.clientHeight));
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      const gap = width < 420 ? 10 : 8;
      const next: Pixel[] = [];
      for (let y = gap / 2; y < height; y += gap) {
        for (let x = gap / 2; x < width; x += gap) {
          const distance = Math.hypot(x - width / 2, y - height / 2);
          next.push({
            x,
            y,
            base: 0.7,
            peak: 1.8,
            size: 0.7,
            phase: (x + y) / 90,
            delay: distance / 260,
          });
        }
      }
      pixels = next;
      start = performance.now();
    };

    const draw = (now: number) => {
      const elapsed = (now - start) / 1000;
      context.clearRect(0, 0, width, height);
      context.fillStyle = "rgba(213, 255, 79, 0.9)";

      for (const pixel of pixels) {
        const grow = reduced ? 1 : Math.min(1, Math.max(0, (elapsed - pixel.delay) / 0.7));
        const shimmer = activeRef.current ? 0.75 + Math.sin(elapsed * 3.4 + pixel.phase) * 0.35 : 0.6;
        const target = pixel.base + (pixel.peak - pixel.base) * grow * shimmer;
        pixel.size += (target - pixel.size) * (reduced ? 1 : 0.12);
        context.globalAlpha = (activeRef.current ? 0.62 : 0.22) * grow;
        context.fillRect(pixel.x, pixel.y, pixel.size, pixel.size);
      }

      context.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };

    build();
    const observer = new ResizeObserver(build);
    observer.observe(host);
    frame = requestAnimationFrame(draw);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={hostRef} className={`pixel-field ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
