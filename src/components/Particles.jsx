import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const DOTS_PER_PIXEL = 160 / 1_500_000;
const DOTS_PER_CLICK = 4;
const MAX_CLICK_DOTS = 40;
const SPEED = 2; // pixels per second

function createDot(x, y) {
  return { x, y, radius: 0.5 + Math.random() * 0.5, opacity: 0.05 + Math.random() * 0.25 };
}

export default function Particles() {
  const canvasRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas.parentElement;
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let dots = [];
    let clickDots = 0;
    let frame = 0;
    let last = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#ffffff';
      dots.forEach(dot => {
        ctx.globalAlpha = dot.opacity;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.round(width * height * DOTS_PER_PIXEL);
      dots = Array.from({ length: count }, () => createDot(Math.random() * width, Math.random() * height));
      clickDots = 0;
      draw();
    };

    const tick = (now) => {
      const seconds = Math.min((now - last) / 1000, 0.1);
      last = now;
      dots.forEach(dot => {
        dot.x += SPEED * seconds;
        if (dot.x > width + 1) dot.x = -1;
      });
      draw();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const handleClick = (e) => {
      if (clickDots >= MAX_CLICK_DOTS) return;
      const rect = canvas.getBoundingClientRect();
      for (let i = 0; i < DOTS_PER_CLICK; i++) {
        dots.push(createDot(e.clientX - rect.left + (Math.random() - 0.5) * 20, e.clientY - rect.top + (Math.random() - 0.5) * 20));
      }
      clickDots += DOTS_PER_CLICK;
      draw();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(parent);
    parent.addEventListener('click', handleClick);

    // only animate while the hero is on screen
    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !reducedMotion) start();
      else cancelAnimationFrame(frame);
    });
    visibility.observe(parent);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      parent.removeEventListener('click', handleClick);
    };
  }, [reducedMotion]);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0 w-full h-full invert dark:invert-0" aria-hidden="true" />;
}
