import { useEffect, useRef } from 'react';

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
};

export default function InteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles: Particle[] = [];
    const pointer = { x: width / 2, y: height / 2, active: false };

    const createParticles = () => {
      const count = Math.min(72, Math.max(28, Math.floor((width * height) / 24000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        radius: Math.random() * 1.4 + 0.6,
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      createParticles();
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);

      particles.forEach((particle, index) => {
        if (!motionQuery.matches) {
          particle.x += particle.vx;
          particle.y += particle.vy;
        }

        if (particle.x < -20) particle.x = width + 20;
        if (particle.x > width + 20) particle.x = -20;
        if (particle.y < -20) particle.y = height + 20;
        if (particle.y > height + 20) particle.y = -20;

        const pointerDistance = Math.hypot(particle.x - pointer.x, particle.y - pointer.y);
        const isNearPointer = pointer.active && pointerDistance < 180;

        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius + (isNearPointer ? 0.8 : 0), 0, Math.PI * 2);
        context.fillStyle = isNearPointer ? 'rgba(124, 247, 196, 0.8)' : 'rgba(124, 247, 196, 0.28)';
        context.fill();

        for (let nextIndex = index + 1; nextIndex < particles.length; nextIndex += 1) {
          const next = particles[nextIndex];
          const distance = Math.hypot(particle.x - next.x, particle.y - next.y);
          if (distance < 130) {
            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(next.x, next.y);
            context.strokeStyle = `rgba(94, 234, 212, ${0.1 * (1 - distance / 130)})`;
            context.lineWidth = 0.6;
            context.stroke();
          }
        }
      });

      if (!motionQuery.matches) frame = window.requestAnimationFrame(draw);
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
      if (motionQuery.matches) draw();
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleMotionChange = () => {
      window.cancelAnimationFrame(frame);
      draw();
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 opacity-60" />
      <div className="absolute -left-40 top-[-12rem] h-[34rem] w-[34rem] rounded-full bg-emerald-400/[0.055] blur-[120px]" />
      <div className="absolute -right-52 bottom-[-14rem] h-[38rem] w-[38rem] rounded-full bg-teal-300/[0.045] blur-[140px]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(124,247,196,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(124,247,196,0.025)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />
      <div className="noise-overlay absolute inset-0 opacity-[0.035]" />
    </div>
  );
}
