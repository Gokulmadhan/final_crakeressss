import React, { useEffect, useRef } from "react";
import LeftImage from "../assets/c2.png";
import BackgroundImage from "../assets/bg2.webp";

const About = () => {
  const canvasRef = useRef(null);
  const textRef = useRef(null);
  const particles = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      const screenWidth = window.innerWidth;
      canvas.height = screenWidth >= 768 && screenWidth <= 1024 ? 300 : 400;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    class Particle {
      constructor(x, y, color) {
        const angle = Math.random() * 2 * Math.PI;
        const speed = Math.random() * 4 + 1;
        this.x = x;
        this.y = y;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.alpha = 1;
        this.color = color;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= 0.02;
      }

      draw() {
        if (this.alpha > 0) {
          ctx.globalAlpha = this.alpha;
          ctx.beginPath();
          ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
          ctx.fillStyle = this.color;
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }
    }

    const triggerCrackerBurst = () => {
      const spans = textRef.current?.querySelectorAll("span") || [];
      spans.forEach((span) => {
        const rect = span.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2 + window.scrollX;
        const centerY = rect.top + rect.height / 2 + window.scrollY;
        for (let i = 0; i < 20; i++) {
          particles.current.push(
            new Particle(centerX, centerY, `hsl(${Math.random() * 360}, 100%, 50%)`)
          );
        }
      });
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.current = particles.current.filter((p) => {
        p.update();
        p.draw();
        return p.alpha > 0;
      });
      requestAnimationFrame(animate);
    };

    animate();
    const burstTimeout = setTimeout(triggerCrackerBurst, 1000);
    const interval = setInterval(triggerCrackerBurst, 6000);

    return () => {
      clearTimeout(burstTimeout);
      clearInterval(interval);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  const splitText = (text) =>
    text.split("").map((char, i) => (
      <span key={i} className="letter">
        {char}
      </span>
    ));

  return (
    <section id="about">
      <div
        className="relative w-full mt-[99px] bg-cover bg-center overflow-hidden"
        style={{
          backgroundImage: `url(${BackgroundImage})`,
          minHeight: "60vh",
        }}
      >
        <style>
          {`
            @keyframes slideUpFadeIn {
              0% { opacity: 0; transform: translateY(40px); }
              100% { opacity: 1; transform: translateY(0); }
            }

            .letter {
              display: inline-block;
              opacity: 0;
              animation: slideUpFadeIn 0.6s ease forwards;
            }

            ${Array.from({ length: 20 }, (_, i) => {
              return `.letter:nth-child(${i + 1}) { animation-delay: ${i * 0.05}s; }`;
            }).join("\n")}

            @keyframes bounceLeft {
              0% { transform: translateY(0); }
              100% { transform: translateY(-20px); }
            }

            @keyframes float {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-10px); }
            }

            @media (min-width: 768px) and (max-width: 1024px) {
              #about > div {
                min-height: auto !important;
              }
              .about-content {
                left: 0 !important;
                margin: 0 auto !important;
                padding: 24px 30px !important;
                max-width: 95% !important;
                text-align: justify !important;
              }
              .left-image {
                display: none !important;
              }
            }

            @media (max-width: 1023px) {
              .left-image {
                display: none !important;
              }
            }

            @media (max-width: 767px) {
              .about-content {
                padding: 15px !important;
                font-size: 0.9rem !important;
                line-height: 1.5 !important;
                left: 0 !important;
                margin: 0 auto !important;
                max-width: 100% !important;
                text-align: justify !important;
              }
            }

            @media (max-width: 480px) {
              .about-content {
                font-size: 0.85rem !important;
                line-height: 1.4 !important;
                padding: 10px !important;
              }
            }
          `}
        </style>

        {/* Gradient Overlay */}
        <div
          className="absolute w-full h-full z-[1] pointer-events-none"
          style={{
            background: "radial-gradient(circle at center, rgba(255, 128, 0, 0.3), rgba(128, 0, 0, 0.8))",
          }}
        />

        {/* Particle Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute top-0 left-0 w-full z-[2] pointer-events-none"
        />

        {/* Text Content */}
        <div
          ref={textRef}
          className="about-content relative z-[3] text-white px-4 sm:px-6 md:px-10 max-w-[900px] mx-auto"
          style={{
            paddingTop: "30px",
            paddingBottom: "30px",
            textAlign: "justify",
            left: "-80px",
          }}
        >
          <h1
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-6"
            style={{ animation: "float 3s ease-in-out infinite" }}
          >
            {splitText("About Us")}
          </h1>
          <p className="text-base md:text-lg leading-7 md:leading-8">
            SriMariamman Crackers is one of the leading manufacturers of fireworks in Sivakasi,
            proudly delivering quality, safety, and innovation since our inception. Rooted in
            tradition and driven by progress, we craft a wide variety of fireworks designed to
            enhance festivals, celebrations, and special occasions across India.
          </p>
          <p className="text-base md:text-lg mt-4 leading-7 md:leading-8">
            In compliance with the 2018 Supreme Court directive, we strictly do not engage in
            online sales of firecrackers. We deeply value our customers and equally respect the
            jurisdictional framework that governs firework distribution. We offer customizable
            packaging, bulk order solutions, and timely delivery through authorized legal transport
            channels.
          </p>
        </div>

        {/* Left Floating Image */}
        <img
          src={LeftImage}
          alt="Firework Left"
          className="left-image absolute bottom-0 left-[60px] w-[250px] h-[350px] z-[3]"
          style={{ animation: "bounceLeft 2s infinite alternate" }}
        />
      </div>
    </section>
  );
};

export default About;
