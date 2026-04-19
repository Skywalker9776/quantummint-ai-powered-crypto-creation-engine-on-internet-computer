import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
  type: "star" | "streak" | "spark";
}

const LAYER_COLORS = {
  star: ["rgba(255,215,0,", "rgba(255,215,0,", "rgba(255,255,255,"],
  streak: ["rgba(0,255,224,", "rgba(0,200,255,"],
  spark: ["rgba(255,0,255,", "rgba(200,0,255,"],
};

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = window.innerWidth;
    let H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;

    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W;
      canvas.height = H;
    };
    window.addEventListener("resize", resize);

    // Build multi-layer particles
    const particles: Particle[] = [];

    // Layer 1: 300 deep-space gold/white stars
    for (let i = 0; i < 300; i++) {
      const z = Math.random();
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        z,
        vx: (Math.random() - 0.5) * 0.15 * (1 - z * 0.5),
        vy: (Math.random() - 0.5) * 0.15 * (1 - z * 0.5),
        size: Math.random() * 1.8 * z + 0.3,
        opacity: Math.random() * 0.6 + 0.1,
        color:
          LAYER_COLORS.star[
            Math.floor(Math.random() * LAYER_COLORS.star.length)
          ],
        type: "star",
      });
    }

    // Layer 2: 80 bright cyan streaks
    for (let i = 0; i < 80; i++) {
      const z = Math.random() * 0.5 + 0.5;
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        z,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.2,
        color:
          LAYER_COLORS.streak[
            Math.floor(Math.random() * LAYER_COLORS.streak.length)
          ],
        type: "streak",
      });
    }

    // Layer 3: 40 magenta quantum sparks
    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        z: 1,
        vx: (Math.random() - 0.5) * 1.2,
        vy: (Math.random() - 0.5) * 1.2,
        size: Math.random() * 2.5 + 0.5,
        opacity: Math.random() * 0.7 + 0.1,
        color:
          LAYER_COLORS.spark[
            Math.floor(Math.random() * LAYER_COLORS.spark.length)
          ],
        type: "spark",
      });
    }

    // Quantum pulse state
    let pulseTime = 0;
    let lastPulse = 0;
    let pulseActive = false;
    let pulseRadius = 0;

    const draw = (timestamp: number) => {
      // Trigger pulse every 8 seconds
      if (!pulseActive && timestamp - lastPulse > 8000) {
        pulseActive = true;
        pulseTime = timestamp;
        pulseRadius = 0;
        lastPulse = timestamp;
      }

      // Deep space background fill (slight trail for motion blur)
      ctx.fillStyle = "rgba(10,10,15,0.18)";
      ctx.fillRect(0, 0, W, H);

      // Draw subtle hex sci-fi grid
      ctx.save();
      ctx.strokeStyle = "rgba(255,215,0,0.04)";
      ctx.lineWidth = 0.5;
      const gridSize = 60;
      for (let gx = 0; gx < W + gridSize; gx += gridSize) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, H);
        ctx.stroke();
      }
      for (let gy = 0; gy < H + gridSize; gy += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(W, gy);
        ctx.stroke();
      }
      ctx.restore();

      // Quantum pulse wave
      if (pulseActive) {
        const elapsed = timestamp - pulseTime;
        pulseRadius = elapsed * 0.3;
        const pulseOpacity = Math.max(
          0,
          0.25 - (pulseRadius / Math.max(W, H)) * 0.25,
        );
        ctx.beginPath();
        ctx.arc(W / 2, H / 2, pulseRadius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0,255,224,${pulseOpacity})`;
        ctx.lineWidth = 2;
        ctx.stroke();
        // Inner ring
        if (pulseRadius > 40) {
          ctx.beginPath();
          ctx.arc(W / 2, H / 2, pulseRadius * 0.7, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255,215,0,${pulseOpacity * 0.5})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        if (pulseRadius > Math.max(W, H)) pulseActive = false;
      }

      // Draw and update particles
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = W + 10;
        if (p.x > W + 10) p.x = -10;
        if (p.y < -10) p.y = H + 10;
        if (p.y > H + 10) p.y = -10;

        ctx.save();
        ctx.globalAlpha = p.opacity;

        if (p.type === "streak") {
          // Draw streak with tail
          const tailLen = 8 + p.size * 3;
          const grad = ctx.createLinearGradient(
            p.x - p.vx * tailLen,
            p.y - p.vy * tailLen,
            p.x,
            p.y,
          );
          grad.addColorStop(0, `${p.color}0)`);
          grad.addColorStop(1, `${p.color}0.9)`);
          ctx.beginPath();
          ctx.moveTo(p.x - p.vx * tailLen, p.y - p.vy * tailLen);
          ctx.lineTo(p.x, p.y);
          ctx.strokeStyle = grad;
          ctx.lineWidth = p.size * 0.6;
          ctx.stroke();
        } else {
          ctx.shadowBlur = p.type === "spark" ? 20 : 10;
          ctx.shadowColor = `${p.color}0.9)`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `${p.color}${p.opacity})`;
          ctx.fill();
        }

        ctx.restore();
      }

      // Connection lines for nearby streaks/sparks
      const brightParticles = particles.filter((p) => p.type !== "star");
      for (let i = 0; i < brightParticles.length; i++) {
        const p1 = brightParticles[i];
        for (let j = i + 1; j < brightParticles.length; j++) {
          const p2 = brightParticles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            const opacity = 0.15 * (1 - dist / 120);
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(0,255,224,${opacity})`;
            ctx.lineWidth = 0.4;
            ctx.stroke();
          }
        }
      }

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ background: "#0A0A0F" }}
    />
  );
}
