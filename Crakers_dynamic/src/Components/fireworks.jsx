import React, { useEffect, useRef } from "react";

const BRIGHT_COLORS = [
  "#FF3CAC", "#784BA0", "#2B86C5", "#42E695", "#FFB347",
  "#FF5F6D", "#FFC371", "#00F2FE", "#F7971E", "#FFD200",
  "#FF6A00", "#F953C6", "#B91D73", "#43E97B", "#38F9D7"
];

const SPARKLE_COLORS = [
  "#FFFFFF", "#FFFF99", "#FFD700", "#B0E0E6", "#E0FFFF"
];

const FireworksCanvas = () => {
  const canvasRef = useRef(null);
  let fireworks = [];
  let particles = [];

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    class Firework {
      constructor(x) {
        this.x = x;
        this.y = canvas.height;
        this.targetY = Math.random() * canvas.height * 0.4 + 100;
        this.speedY = -(Math.random() * 5 + 6);
        this.color = BRIGHT_COLORS[Math.floor(Math.random() * BRIGHT_COLORS.length)];
        this.exploded = false;
        this.type = Math.random() < 0.5 ? "circle" : "star";
      }

      update() {
        this.y += this.speedY;
        if (this.y <= this.targetY && !this.exploded) {
          this.exploded = true;
          explode(this.x, this.y, this.color, this.type);
        }
      }

      draw(ctx) {
        if (!this.exploded) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
          ctx.fillStyle = this.color;
          ctx.shadowColor = this.color;
          ctx.shadowBlur = 20;
          ctx.fill();
          ctx.restore();
        }
      }
    }

    class Particle {
      constructor(x, y, color, type = "normal", angle = null, sparkle = false) {
        this.x = x;
        this.y = y;
        this.radius = Math.random() * 2 + 1;
        this.type = type;
        this.sparkle = sparkle;
        this.color = color;
        this.life = sparkle ? 40 : 90;
        this.alpha = 1;
        this.trail = [];

        if (type === "star" && angle !== null) {
          const speed = Math.random() * 4 + 2;
          this.speedX = Math.cos(angle) * speed;
          this.speedY = Math.sin(angle) * speed;
        } else {
          const a = Math.random() * Math.PI * 2;
          const s = Math.random() * 5 + 2;
          this.speedX = Math.cos(a) * s;
          this.speedY = Math.sin(a) * s;
        }
        this.gravity = 0.03 + Math.random() * 0.03;
        this.friction = 0.95;
      }

      update() {
        this.trail.push({ x: this.x, y: this.y, alpha: this.alpha });
        if (this.trail.length > 5) this.trail.shift();

        this.x += this.speedX;
        this.y += this.speedY;
        this.speedX *= this.friction;
        this.speedY *= this.friction;
        this.speedY += this.gravity;
        this.life--;
        this.alpha -= this.sparkle ? 0.035 : 0.015;
      }

      draw(ctx) {
        ctx.save();
        ctx.globalAlpha = Math.max(this.alpha, 0);

        // Draw trailing effect
        for (let i = 0; i < this.trail.length; i++) {
          const t = this.trail[i];
          ctx.beginPath();
          ctx.arc(t.x, t.y, this.radius * 0.5, 0, Math.PI * 2);
          ctx.fillStyle = this.color;
          ctx.globalAlpha = t.alpha * 0.6;
          ctx.fill();
        }

        ctx.globalAlpha = Math.max(this.alpha, 0.8);
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowColor = this.color;
        ctx.shadowBlur = this.sparkle ? 30 : 15;
        ctx.fill();

        if (this.sparkle && Math.random() > 0.6) {
          for (let i = 0; i < 6; i++) {
            const angle = (Math.PI * 2 * i) / 6;
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.lineTo(
              this.x + Math.cos(angle) * (this.radius * 2 + Math.random() * 3),
              this.y + Math.sin(angle) * (this.radius * 2 + Math.random() * 3)
            );
            ctx.strokeStyle = this.color;
            ctx.globalAlpha = this.alpha * 0.7;
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.restore();
          }
        }

        ctx.restore();
      }
    }

    const explode = (x, y, color, type) => {
      const sparkleCount = 6 + Math.floor(Math.random() * 3);
      if (type === "star") {
        const points = 10;
        for (let i = 0; i < points; i++) {
          const angle = (Math.PI * 2 * i) / points;
          particles.push(new Particle(x, y, color, "star", angle));
          for (let j = 0; j < sparkleCount; j++) {
            const sparkleAngle = angle + (Math.random() - 0.5) * 0.3;
            const sparkleColor = SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)];
            particles.push(
              new Particle(
                x + Math.cos(sparkleAngle) * 12 * j,
                y + Math.sin(sparkleAngle) * 12 * j,
                sparkleColor,
                "normal",
                null,
                true
              )
            );
          }
        }
      } else {
        for (let i = 0; i < 40; i++) {
          const angle = (Math.PI * 2 * i) / 40;
          particles.push(new Particle(x, y, color, "normal", angle));
          if (i % 5 === 0) {
            const sparkleColor = SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)];
            particles.push(
              new Particle(
                x + Math.cos(angle) * 10,
                y + Math.sin(angle) * 10,
                sparkleColor,
                "normal",
                null,
                true
              )
            );
          }
        }
      }

      for (let i = 0; i < 10; i++) {
        const sparkleColor = SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)];
        particles.push(new Particle(x, y, sparkleColor, "normal", null, true));
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (Math.random() < 0.04) {
        const x = Math.random() * canvas.width * 0.8 + canvas.width * 0.1;
        fireworks.push(new Firework(x));
      }

      for (let i = fireworks.length - 1; i >= 0; i--) {
        fireworks[i].update();
        fireworks[i].draw(ctx);
        if (fireworks[i].exploded) fireworks.splice(i, 1);
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw(ctx);
        if (particles[i].life <= 0 || particles[i].alpha <= 0) {
          particles.splice(i, 1);
        }
      }

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        zIndex: 9999,
        backgroundColor: "transparent",
      }}
    />
  );
};

export default FireworksCanvas;
