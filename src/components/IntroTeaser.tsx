import { useEffect, useRef, useState } from "react";
import { motion, useTransform, useMotionValueEvent } from "framer-motion";

type IntroTeaserProps = {
  opacity?: any;
  scrollYProgress?: any;
  range?: { start: number; end: number };
  mode?: "scroll" | "inview";
};

/* ============================================================
   AnimatedText 
   ============================================================ */
const AnimatedText = ({
  text,
  scrollYProgress,
  range,
  start,
  end,
  className,
  letterClassName,
}: {
  text: string;
  scrollYProgress: any;
  range: { start: number; end: number };
  start: number;
  end: number;
  className?: string;
  letterClassName?: string;
}) => {
  const letters = text.split("");
  const span = range.end - range.start;
  return (
    <span className={className}>
      {letters.map((letter, i) => {
        const localStart = start + (i / letters.length) * (end - start) * 0.6;
        const localEnd = localStart + (end - start) * 0.4;
        const globalStart = range.start + localStart * span;
        const globalEnd = range.start + localEnd * span;
        const y = useTransform(scrollYProgress, [globalStart, globalEnd], [30, 0]);
        const opacity = useTransform(scrollYProgress, [globalStart, globalEnd], [0, 1]);
        return (
          <motion.span key={i} style={{ y, opacity, display: "inline-block" }} className={letterClassName}>
            {letter === " " ? "\u00A0" : letter}
          </motion.span>
        );
      })}
    </span>
  );
};

/* ============================================================
   StarMapGrid
   ============================================================ */
const StarMapGrid = ({ active }: { active: boolean }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999, tx: -9999, ty: -9999 });
  const lastMouseRef = useRef({ x: -9999, y: -9999 });
  const rafRef = useRef<number | null>(null);
  const pathsRef = useRef<{ el: SVGPathElement; points: { x: number; y: number }[] }[]>([]);

  useEffect(() => {
    if (!active) return;
    const svg = svgRef.current;
    if (!svg) return;

    const SIZE = 1000;
    const CENTER_X = SIZE * 0.72;
    const CENTER_Y = SIZE * 0.18;

    const NUM_MERIDIANS = 16;
    const NUM_PARALLELS = 7;
    // ✅ OPTIMIZADO: 60 -> 40 puntos por path (menos cálculo por frame)
    const POINTS_PER_PATH = 40;
    const RADIUS = 260;
    const STRENGTH = 32;

    const hasFinePointer = typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches;

    const meridians: { x: number; y: number }[][] = [];
    for (let m = 0; m < NUM_MERIDIANS; m++) {
      const angle = (m * (360 / NUM_MERIDIANS) * Math.PI) / 180;
      const points: { x: number; y: number }[] = [];
      const rStart = 40;
      const rEnd = SIZE * 1.1;
      for (let i = 0; i <= POINTS_PER_PATH; i++) {
        const r = rStart + (rEnd - rStart) * (i / POINTS_PER_PATH);
        points.push({
          x: CENTER_X + Math.cos(angle) * r,
          y: CENTER_Y + Math.sin(angle) * r,
        });
      }
      meridians.push(points);
    }

    const parallels: { x: number; y: number }[][] = [];
    for (let p = 1; p <= NUM_PARALLELS; p++) {
      const r = 60 + ((SIZE * 1.05 - 60) * p) / NUM_PARALLELS;
      const points: { x: number; y: number }[] = [];
      const total = Math.floor(POINTS_PER_PATH * (r / SIZE) * 1.8) + 50;
      for (let i = 0; i <= total; i++) {
        const angle = (i / total) * Math.PI * 2;
        points.push({
          x: CENTER_X + Math.cos(angle) * r,
          y: CENTER_Y + Math.sin(angle) * r,
        });
      }
      parallels.push(points);
    }

    const allLines = [...meridians, ...parallels];
    pathsRef.current = [];

    while (svg.firstChild) svg.removeChild(svg.firstChild);

    allLines.forEach((points) => {
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", "rgba(99, 102, 241, 0.28)");
      path.setAttribute("stroke-width", "1");
      path.setAttribute("vector-effect", "non-scaling-stroke");
      svg.appendChild(path);
      pathsRef.current.push({ el: path, points });
    });

    const updatePaths = () => {
      const { x: mx, y: my } = mouseRef.current;
      const svgRect = svg.getBoundingClientRect();
      const scaleX = SIZE / svgRect.width;
      const scaleY = SIZE / svgRect.height;
      const cx = (mx - svgRect.left) * scaleX;
      const cy = (my - svgRect.top) * scaleY;

      pathsRef.current.forEach(({ el, points }) => {
        const n = points.length;
        const xs = new Array(n);
        const ys = new Array(n);

        for (let i = 0; i < n; i++) {
          const p = points[i];
          let px = p.x;
          let py = p.y;

          if (hasFinePointer && cx > -1000) {
            const dx = cx - p.x;
            const dy = cy - p.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < RADIUS && dist > 0.001) {
              const t = dist / RADIUS;
              const falloff = Math.exp(-t * t * 4);
              const force = falloff * STRENGTH;
              px += (dx / dist) * force;
              py += (dy / dist) * force;
            }
          }

          xs[i] = px;
          ys[i] = py;
        }

        const smoothedX = [...xs];
        const smoothedY = [...ys];
        // ✅ OPTIMIZADO: 4 -> 2 pasadas de suavizado (mitad de CPU)
        for (let pass = 0; pass < 2; pass++) {
          const tmpX = [...smoothedX];
          const tmpY = [...smoothedY];
          for (let i = 1; i < n - 1; i++) {
            smoothedX[i] = (tmpX[i - 1] + tmpX[i] * 2 + tmpX[i + 1]) / 4;
            smoothedY[i] = (tmpY[i - 1] + tmpY[i] * 2 + tmpY[i + 1]) / 4;
          }
        }

        let d = "";
        for (let i = 0; i < n; i++) {
          d += (i === 0 ? "M" : "L") + smoothedX[i].toFixed(2) + " " + smoothedY[i].toFixed(2) + " ";
        }
        el.setAttribute("d", d);
      });
    };

    updatePaths();

    const tick = () => {
      mouseRef.current.x += (mouseRef.current.tx - mouseRef.current.x) * 0.15;
      mouseRef.current.y += (mouseRef.current.ty - mouseRef.current.y) * 0.15;

      const moved =
        Math.abs(mouseRef.current.x - lastMouseRef.current.x) > 0.1 ||
        Math.abs(mouseRef.current.y - lastMouseRef.current.y) > 0.1;

      if (moved) {
        updatePaths();
        lastMouseRef.current.x = mouseRef.current.x;
        lastMouseRef.current.y = mouseRef.current.y;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.tx = e.clientX;
      mouseRef.current.ty = e.clientY;
    };
    const handleMouseLeave = () => {
      mouseRef.current.tx = -9999;
      mouseRef.current.ty = -9999;
    };

    if (hasFinePointer) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseleave", handleMouseLeave);
    }

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (hasFinePointer) {
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [active]);

  return (
    <svg
      ref={svgRef}
      className="w-full h-full"
      viewBox="0 0 1000 1000"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    />
  );
};

/* ============================================================
   Estrellas 
   ============================================================ */
const ESTRELLAS = [
  { top: "18%", left: "8%", size: 3, delay: 0 },
  { top: "28%", right: "14%", size: 2, delay: 1.2 },
  { top: "62%", left: "6%", size: 2.5, delay: 0.6 },
  { top: "78%", right: "10%", size: 3, delay: 1.8 },
  { top: "48%", right: "4%", size: 2, delay: 2.4 },
  { top: "88%", left: "22%", size: 2, delay: 0.3 },
];

const Estrellas = () => (
  <>
    {ESTRELLAS.map((s, i) => (
      <motion.span
        key={i}
        className="absolute rounded-full bg-white pointer-events-none z-0"
        style={{
          top: s.top,
          left: (s as any).left,
          right: (s as any).right,
          width: s.size,
          height: s.size,
          boxShadow: "0 0 12px 2px rgba(255,255,255,0.4)",
        }}
        animate={{ opacity: [0.15, 0.9, 0.15] }}
        transition={{ duration: 3 + (i % 3), repeat: Infinity, delay: s.delay, ease: "easeInOut" }}
      />
    ))}
  </>
);

/* ============================================================
   IntroTeaserScroll 
   ============================================================ */
const IntroTeaserScroll = ({
  opacity,
  scrollYProgress,
  range,
}: Required<Pick<IntroTeaserProps, "scrollYProgress">> & IntroTeaserProps) => {
  const r = range ?? { start: 0, end: 1 };
  const span = r.end - r.start;
  const g = (local: number) => r.start + local * span;

  const y = useTransform(scrollYProgress, [g(0), g(0.15), g(0.7), g(1)], [40, 0, 0, -30]);
  const fondoOpacity = useTransform(scrollYProgress, [g(0), g(0.15), g(0.85), g(1)], [0, 1, 1, 0]);
  const fondoY = useTransform(scrollYProgress, [g(0), g(0.7)], [20, -20]);
  const sectionY = useTransform(scrollYProgress, [g(0), g(0.15)], [30, 0]);
  const sectionOpacity = useTransform(scrollYProgress, [g(0), g(0.15)], [0, 1]);
  const badgeY = useTransform(scrollYProgress, [g(0), g(0.1)], [24, 0]);
  const badgeOpacity = useTransform(scrollYProgress, [g(0), g(0.1)], [0, 1]);
  const badgeScale = useTransform(scrollYProgress, [g(0), g(0.05), g(0.1)], [0.8, 1.05, 1]);
  const subtituloY = useTransform(scrollYProgress, [g(0.03), g(0.13)], [30, 0]);
  const subtituloOpacity = useTransform(scrollYProgress, [g(0.03), g(0.13)], [0, 1]);
  const separatorOpacity = useTransform(scrollYProgress, [g(0.05), g(0.12)], [0, 1]);
  const separatorRotate = useTransform(scrollYProgress, [g(0.05), g(0.2)], [0, 180]);
  const lineaScaleX = useTransform(scrollYProgress, [g(0.15), g(0.3)], [0, 1]);
  const parrafoY = useTransform(scrollYProgress, [g(0.15), g(0.3)], [30, 0]);
  const parrafoOpacity = useTransform(scrollYProgress, [g(0.15), g(0.3)], [0, 1]);

  const [gridActive, setGridActive] = useState(false);

  // ✅ OPTIMIZADO: el StarMapGrid solo se activa cuando el Hero ya se fue
  // Usamos el progreso GLOBAL (no el local) para sincronizar con la salida del Hero.
  // El Hero se desvanece entre 0.2 y 0.3 del progreso global.
  useMotionValueEvent(scrollYProgress, "change", (v: number) => {
    const shouldActivate = v > 0.28;
    if (shouldActivate !== gridActive) setGridActive(shouldActivate);
  });

  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) setGridActive(false);
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  return (
    <div className="relative h-full w-full flex items-center justify-center">
      <motion.div
        style={{ opacity: fondoOpacity, y: fondoY }}
        className="absolute -inset-[20%] z-0 pointer-events-none"
        aria-hidden="true">
        <StarMapGrid active={gridActive} />
        <div
          className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] max-w-[700px] max-h-[700px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(168,85,247,0.14) 0%, rgba(168,85,247,0.05) 40%, transparent 70%)",
          }}
        />
        <Estrellas />
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse 100% 80% at 50% 50%, transparent 40%, rgba(3,0,8,0.6) 100%)" }}
        />
      </motion.div>

      <motion.div
        style={{ opacity, scale: 1, y }}
        className="relative w-full py-20 px-6 sm:px-12 max-w-6xl mx-auto z-20 select-none">
        <motion.div
          style={{ y: sectionY, opacity: sectionOpacity }}
          className="absolute top-0 right-0 flex items-center gap-2 text-white/40 font-mono text-xs tracking-[0.2em]">
          <span className="text-purple-400">01</span>
          <span className="w-6 h-px bg-white/20" />
          <span>03</span>
        </motion.div>

        <div className="relative z-10 flex flex-col items-start">
          <motion.div
            style={{ y: badgeY, opacity: badgeOpacity, scale: badgeScale }}
            className="flex items-center space-x-3">
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse"></span>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-purple-400">Sobre mí</span>
          </motion.div>

          {/* ✅ OPTIMIZADO: quitado el drop-shadow (caro de repintar) */}
          <motion.h2
            style={{ y: subtituloY, opacity: subtituloOpacity }}
            className="mt-6 text-3xl sm:text-5xl md:text-6xl font-light font-chillax tracking-tight text-[#5511fe]">
            DISEÑO &amp; CONSTRUYO
          </motion.h2>

          <motion.div
            style={{ opacity: separatorOpacity, rotate: separatorRotate }}
            className="my-4 text-purple-400 text-2xl select-none">
            ✦
          </motion.div>

          <div className="font-chillax font-bold tracking-tight text-white space-y-2 sm:space-y-3">
            <h3 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-white font-extrabold leading-[0.95]">
              <AnimatedText text="EXPERIENCIAS" scrollYProgress={scrollYProgress} range={r} start={0.15} end={0.3} />{" "}
              <span className="text-[#5511fe]">&amp;</span>
            </h3>
            <h3 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-extrabold leading-[0.95]">
              <AnimatedText
                text="SISTEMAS FULL-STACK"
                scrollYProgress={scrollYProgress}
                range={r}
                start={0.18}
                end={0.35}
              />
            </h3>
          </div>

          <motion.div
            style={{ y: parrafoY, opacity: parrafoOpacity }}
            className="pt-8 max-w-xl text-gray-300 text-sm sm:text-base leading-relaxed mt-8 relative">
            <motion.div
              style={{ scaleX: lineaScaleX }}
              className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-[#5511fe]/60 via-white/10 to-transparent origin-left"
            />
            <p>
              Construyo interfaces donde el detalle importa. Trabajo con React, TypeScript y Node, y me obsesiona que el
              código se sienta tan bien como se ve. Cada proyecto es una excusa para pulir algo nuevo.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

/* ============================================================
   IntroTeaserInView — versión móvil con whileInView
   ============================================================ */
const IntroTeaserInView = () => {
  return (
    <div className="relative w-full min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden bg-[#030008]">
      {/* Fondo simple con estrellas */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] max-w-[700px] max-h-[700px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(168,85,247,0.14) 0%, rgba(168,85,247,0.05) 40%, transparent 70%)",
          }}
        />
        <Estrellas />
      </div>

      <div className="relative w-full max-w-xl z-10 flex flex-col items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex items-center gap-3 mb-6">
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-purple-400">Sobre mí</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="text-4xl font-light font-chillax tracking-tight text-[#5511fe] mb-4">
          DISEÑO &amp; CONSTRUYO
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, rotate: 0 }}
          whileInView={{ opacity: 1, rotate: 180 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="my-4 text-purple-400 text-2xl select-none">
          ✦
        </motion.div>

        <motion.h3
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          className="text-5xl text-white font-extrabold leading-[0.95] font-chillax mb-2">
          EXPERIENCIAS <span className="text-[#5511fe]">&amp;</span>
        </motion.h3>

        <motion.h3
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
          className="text-4xl text-white font-extrabold leading-[0.95] font-chillax mb-8">
          SISTEMAS FULL-STACK
        </motion.h3>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.65, ease: "easeOut" }}
          className="pt-6 border-t border-white/10 w-full">
          <p className="text-gray-300 text-base leading-relaxed">
            Construyo interfaces donde el detalle importa. Trabajo con React, TypeScript y Node, y me obsesiona que el
            código se sienta tan bien como se ve. Cada proyecto es una excusa para pulir algo nuevo.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

/* ============================================================
   IntroTeaser 
   ============================================================ */
export const IntroTeaser = ({ opacity, scrollYProgress, range, mode = "scroll" }: IntroTeaserProps) => {
  if (mode === "inview") return <IntroTeaserInView />;
  return <IntroTeaserScroll opacity={opacity} scrollYProgress={scrollYProgress} range={range} />;
};
