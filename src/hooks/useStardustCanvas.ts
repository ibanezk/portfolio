import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  alpha: number;
  maxAlpha: number;
}

export const useStardustCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];

    // Posición del cursor para la interacción de constelaciones
    const mouse = {
      x: -1000,
      y: -1000,
      radius: 140, // Radio de atracción/conexión
    };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      // Densidad de estrellas según la resolución de pantalla
      const particleCount = Math.floor((canvas.width * canvas.height) / 9000);

      for (let i = 0; i < particleCount; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const size = Math.random() * 2.5 + 1; // Un poco más grandes (1px a 3.5px)
        const maxAlpha = Math.random() * 0.5 + 0.5; // Mayor opacidad (0.5 a 1.0)

        particles.push({
          x,
          y,
          baseX: x,
          baseY: y,
          size,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          alpha: maxAlpha,
          maxAlpha,
        });
      }
    };

    // Seguimiento del mouse
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseRef.current.x = e.touches[0].clientX;
        mouseRef.current.y = e.touches[0].clientY;
      }
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("touchmove", handleTouchMove);

    resizeCanvas();

    // Bucle de animación (60 FPS)
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Movimiento base flotante
        p.x += p.vx;
        p.y += p.vy;

        // Rebote suave en los bordes
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // Distancia respecto al ratón
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        // Ligera atracción magnética hacia el cursor
        if (distance < mouse.radius) {
          const force = (mouse.radius - distance) / mouse.radius;
          p.x += (dx / distance) * force * 1.2;
          p.y += (dy / distance) * force * 1.2;
        }

        // Dibujar partícula estelar
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(85, 246, 249, ${p.alpha})`; // Tono blanco-lavanda muy brillante
        ctx.shadowColor = "#B0FEF3";
        ctx.shadowBlur = 8; // Resplandor estelar
        ctx.fill();
        ctx.shadowBlur = 0; // Limpiamos la sombra para las líneas

        // Trazar constelaciones (Líneas entre partículas cercanas al ratón)
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const pDx = p.x - p2.x;
          const pDy = p.y - p2.y;
          const pDist = Math.sqrt(pDx * pDx + pDy * pDy);

          // Si están cerca entre sí y además cerca del cursor
          if (pDist < 90 && distance < mouse.radius) {
            const lineAlpha = (1 - pDist / 90) * (1 - distance / mouse.radius) * 0.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(168, 85, 247, ${lineAlpha})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.addEventListener("touchmove", handleTouchMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return canvasRef;
};
