// Design: Romantic Floral Elegance - 하트/꽃잎/별 파티클 배경
import { useEffect, useRef } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  type: "heart" | "petal" | "star";
  opacity: number;
  rotation: number;
  rotationSpeed: number;
  drift: number;
}

export default function ParticleBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const safeContainer = container;

    const particles: { el: HTMLDivElement; data: Particle }[] = [];
    let animId: number;
    let particleCount = 0;

    const SYMBOLS = {
      heart: ["♥", "💗", "💕", "💖"],
      petal: ["🌸", "🌺", "✿", "❀"],
      star: ["✦", "✧", "⋆", "✨"],
    };

    function createParticle(): Particle {
      const types: Particle["type"][] = ["heart", "petal", "star"];
      const type = types[Math.floor(Math.random() * types.length)];
      return {
        id: particleCount++,
        x: Math.random() * 100,
        y: 110,
        size: 12 + Math.random() * 20,
        speed: 0.3 + Math.random() * 0.7,
        type,
        opacity: 0.4 + Math.random() * 0.5,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 2,
        drift: (Math.random() - 0.5) * 0.3,
      };
    }

    function spawnParticle() {
      const p = createParticle();
      const el = document.createElement("div");
      el.style.cssText = `
        position: absolute;
        left: ${p.x}%;
        top: ${p.y}%;
        font-size: ${p.size}px;
        opacity: ${p.opacity};
        pointer-events: none;
        user-select: none;
        transform: rotate(${p.rotation}deg);
        transition: none;
        will-change: transform, top, left, opacity;
      `;
      const symbols = SYMBOLS[p.type];
      el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      safeContainer.appendChild(el);
      particles.push({ el, data: p });
    }

    let lastSpawn = 0;
    function animate(time: number) {
      if (time - lastSpawn > 400) {
        if (particles.length < 25) spawnParticle();
        lastSpawn = time;
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const { el, data } = particles[i];
        data.y -= data.speed * 0.15;
        data.x += data.drift * 0.1;
        data.rotation += data.rotationSpeed;

        if (data.y < -10) {
          el.remove();
          particles.splice(i, 1);
          continue;
        }

        el.style.top = `${data.y}%`;
        el.style.left = `${data.x}%`;
        el.style.transform = `rotate(${data.rotation}deg)`;
      }

      animId = requestAnimationFrame(animate);
    }

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      particles.forEach(({ el }) => el.remove());
      safeContainer.innerHTML = '';
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 overflow-hidden pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
