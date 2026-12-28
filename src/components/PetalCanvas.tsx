import { useEffect, useRef } from 'react';

interface BlossomParticle {
  x: number;
  y: number;
  size: number;
  speed: number;
  drift: number;
  phase: number;
  rotation: number;
  spin: number;
  color: string;
  shape: 'petal' | 'flower';
}

export const PetalCanvas = ({ isCoverVisible }: { isCoverVisible: boolean }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (isCoverVisible) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;

    let frame = 0;
    const colors = [
      'rgba(224, 120, 146, 0.76)',
      'rgba(255, 242, 229, 0.82)',
      'rgba(186, 79, 107, 0.68)',
      'rgba(214, 174, 87, 0.74)',
    ];
    const particles: BlossomParticle[] = Array.from({ length: 38 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: 6 + Math.random() * 7,
      speed: 0.00038 + Math.random() * 0.00055,
      drift: 0.5 + Math.random() * 1.2,
      phase: Math.random() * Math.PI * 2,
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.025,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: Math.random() < 0.28 ? 'flower' : 'petal',
    }));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * ratio;
      canvas.height = window.innerHeight * ratio;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const drawParticle = (particle: BlossomParticle, x: number, y: number) => {
      context.save();
      context.translate(x, y);
      context.rotate(particle.rotation);
      context.fillStyle = particle.color;

      if (particle.shape === 'flower') {
        for (let petal = 0; petal < 5; petal++) {
          context.save();
          context.rotate((petal * Math.PI * 2) / 5);
          context.beginPath();
          context.ellipse(0, -particle.size * 0.38, particle.size * 0.28, particle.size * 0.48, 0, 0, Math.PI * 2);
          context.fill();
          context.restore();
        }
        context.beginPath();
        context.arc(0, 0, particle.size * 0.16, 0, Math.PI * 2);
        context.fillStyle = 'rgba(214, 174, 87, 0.9)';
        context.fill();
      } else {
        context.beginPath();
        context.moveTo(0, -particle.size);
        context.bezierCurveTo(particle.size * 0.9, -particle.size * 0.55, particle.size * 0.72, particle.size * 0.45, 0, particle.size);
        context.bezierCurveTo(-particle.size * 0.72, particle.size * 0.45, -particle.size * 0.9, -particle.size * 0.55, 0, -particle.size);
        context.fill();
      }

      context.restore();
    };

    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (const particle of particles) {
        particle.y += particle.speed;
        particle.rotation += particle.spin;
        if (particle.y > 1.05) {
          particle.y = -0.05;
          particle.x = Math.random();
        }
        const x = particle.x * window.innerWidth + Math.sin(particle.phase + particle.y * 8) * particle.drift * 14;
        const y = particle.y * window.innerHeight;
        drawParticle(particle, x, y);
      }
      if (!reducedMotion) frame = window.requestAnimationFrame(render);
    };
    render();

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, [isCoverVisible]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 ${isCoverVisible ? 'hidden' : 'z-10 opacity-75'}`}
    />
  );
};
