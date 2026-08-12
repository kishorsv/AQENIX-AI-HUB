import React, { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  z: number;
  size: number;
  alpha: number;
  baseAlpha: number;
  twinkleSpeed: number;
  color: string;
}

interface RedParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
}

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  speed: number;
  angle: number;
  alpha: number;
  active: boolean;
}

export function StarfieldBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Mouse Parallax Tracking
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX - width / 2) * 0.015;
      targetMouseY = (e.clientY - height / 2) * 0.015;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);

    // Initialize Stars
    const starCount = Math.floor((width * height) / 3500);
    const stars: Star[] = [];

    for (let i = 0; i < starCount; i++) {
      const isRed = Math.random() < 0.12;
      const baseAlpha = 0.2 + Math.random() * 0.7;
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * 2 + 0.5,
        size: Math.random() * 1.6 + 0.4,
        alpha: baseAlpha,
        baseAlpha,
        twinkleSpeed: 0.005 + Math.random() * 0.02,
        color: isRed ? "#ef4444" : "#ffffff",
      });
    }

    // Floating Red Particles
    const redParticles: RedParticle[] = [];
    for (let i = 0; i < 25; i++) {
      redParticles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.2,
        vy: -0.1 - Math.random() * 0.3,
        size: Math.random() * 2.5 + 1,
        alpha: 0.3 + Math.random() * 0.5,
      });
    }

    // Shooting Stars
    let shootingStar: ShootingStar = {
      x: 0,
      y: 0,
      length: 0,
      speed: 0,
      angle: 0,
      alpha: 0,
      active: false,
    };

    const triggerShootingStar = () => {
      if (shootingStar.active || prefersReducedMotion) return;
      shootingStar = {
        x: Math.random() * width * 0.8,
        y: Math.random() * (height * 0.4),
        length: 80 + Math.random() * 100,
        speed: 12 + Math.random() * 8,
        angle: Math.PI / 4 + (Math.random() - 0.5) * 0.2,
        alpha: 1,
        active: true,
      };
    };

    // Periodically spawn a shooting star
    const interval = setInterval(triggerShootingStar, 6000);

    let tick = 0;

    // Render Loop
    const render = () => {
      tick++;

      // Smooth mouse damping
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, width, height);

      // Subtle Atmospheric Red Radial Glow
      const glowGradient = ctx.createRadialGradient(
        width / 2 + mouseX * 5,
        height * 0.3 + mouseY * 5,
        10,
        width / 2,
        height / 2,
        Math.max(width, height) * 0.8
      );
      glowGradient.addColorStop(0, "rgba(220, 38, 38, 0.08)");
      glowGradient.addColorStop(0.5, "rgba(15, 5, 10, 0.03)");
      glowGradient.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = glowGradient;
      ctx.fillRect(0, 0, width, height);

      // Draw Stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];

        // Twinkle effect
        if (!prefersReducedMotion) {
          s.alpha = s.baseAlpha + Math.sin(tick * s.twinkleSpeed + i) * 0.25;
          if (s.alpha < 0.1) s.alpha = 0.1;
          if (s.alpha > 1) s.alpha = 1;
        }

        const parallaxX = s.x + mouseX * s.z;
        const parallaxY = s.y + mouseY * s.z;

        ctx.fillStyle = s.color;
        ctx.globalAlpha = s.alpha;
        ctx.beginPath();
        ctx.arc(parallaxX, parallaxY, s.size, 0, Math.PI * 2);
        ctx.fill();

        // Subtle glow for larger stars
        if (s.size > 1.2) {
          ctx.shadowBlur = 6;
          ctx.shadowColor = s.color === "#ef4444" ? "rgba(239, 68, 68, 0.6)" : "rgba(255, 255, 255, 0.4)";
        } else {
          ctx.shadowBlur = 0;
        }
      }

      ctx.shadowBlur = 0;

      // Draw Floating Red Particles
      if (!prefersReducedMotion) {
        for (let i = 0; i < redParticles.length; i++) {
          const p = redParticles[i];
          p.x += p.vx;
          p.y += p.vy;

          if (p.y < -10) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;

          ctx.fillStyle = "#ef4444";
          ctx.globalAlpha = p.alpha;
          ctx.shadowBlur = 8;
          ctx.shadowColor = "rgba(239, 68, 68, 0.8)";
          ctx.beginPath();
          ctx.arc(p.x + mouseX * 1.5, p.y + mouseY * 1.5, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw Shooting Star
      if (shootingStar.active && !prefersReducedMotion) {
        const endX = shootingStar.x + Math.cos(shootingStar.angle) * shootingStar.length;
        const endY = shootingStar.y + Math.sin(shootingStar.angle) * shootingStar.length;

        const starGrad = ctx.createLinearGradient(
          shootingStar.x,
          shootingStar.y,
          endX,
          endY
        );
        starGrad.addColorStop(0, "rgba(255, 255, 255, 0)");
        starGrad.addColorStop(0.7, "rgba(239, 68, 68, 0.8)");
        starGrad.addColorStop(1, "rgba(255, 255, 255, 1)");

        ctx.strokeStyle = starGrad;
        ctx.lineWidth = 1.8;
        ctx.shadowBlur = 10;
        ctx.shadowColor = "rgba(239, 68, 68, 0.9)";
        ctx.globalAlpha = shootingStar.alpha;

        ctx.beginPath();
        ctx.moveTo(shootingStar.x, shootingStar.y);
        ctx.lineTo(endX, endY);
        ctx.stroke();

        // Advance shooting star position
        shootingStar.x += Math.cos(shootingStar.angle) * shootingStar.speed;
        shootingStar.y += Math.sin(shootingStar.angle) * shootingStar.speed;
        shootingStar.alpha -= 0.015;

        if (shootingStar.alpha <= 0 || shootingStar.x > width || shootingStar.y > height) {
          shootingStar.active = false;
        }
      }

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearInterval(interval);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
