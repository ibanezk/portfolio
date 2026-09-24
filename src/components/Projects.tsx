import { useRef, useState, useEffect, type FC } from "react";
import { motion, useTransform, useSpring, type MotionValue } from "framer-motion";

import cardcraftImg from "../assets/images/cardcraft.webp";
import phocusyncImg from "../assets/images/phocusync.png";

interface Project {
  title: string;
  codename: string;
  category: string;
  description: string;
  tags: string[];
  demoLink: string;
  repoLink: string;
  accent: string;
  bgFrom: string;
  bgTo: string;
  gridCenter: { x: number; y: number };
  image: string;
  imageRatio: string;
  coordinates: string;
  distance: string;
  signal: string;
}

const projectsList: Project[] = [
  {
    title: "CardCraft",
    codename: "SECTOR-01 / CARD-9",
    category: "Micro-SaaS",
    description:
      "Micro-SaaS interactivo para diseño de tarjetas de UI con previsualización en tiempo real, generación de código en Tailwind CSS y exportación a PNG.",
    tags: ["React", "Tailwind CSS", "TypeScript"],
    demoLink: "https://cardcraft-dise-ador-tarjetas.vercel.app/",
    repoLink: "https://github.com/ibanezk/cardcraft-dise-ador-tarjetas",
    accent: "#5511fe",
    bgFrom: "#0a0612",
    bgTo: "#030008",
    gridCenter: { x: 0.85, y: 0.3 },
    image: cardcraftImg,
    imageRatio: "2.14 / 1",
    coordinates: "RA 14h 29m / DEC +38° 12'",
    distance: "1.24 AU",
    signal: "STABLE",
  },
  {
    title: "Phocusync",
    codename: "SECTOR-02 / PHOC-7",
    category: "Full-Stack Platform",
    description:
      "Plataforma web avanzada para gestión de galerías fotográficas con descarga masiva en ZIP, marcas de agua automáticas y pasarela de pagos con Stripe.",
    tags: ["React", "Node.js", "Stripe", "JSZip"],
    demoLink: "https://phocusync.vercel.app/",
    repoLink: "https://github.com/ibanezk/Phocusync",
    accent: "#FF5A1F",
    bgFrom: "#0A1628",
    bgTo: "#050912",
    gridCenter: { x: 0.85, y: 0.35 },
    image: phocusyncImg,
    imageRatio: "2.14 / 1",
    coordinates: "RA 05h 34m / DEC -05° 27'",
    distance: "4.87 AU",
    signal: "STABLE",
  },
];

/* ============================================================
   Starfield
   ============================================================ */
const Starfield = ({ accent }: { accent: string }) => {
  const stars = useRef(
    Array.from({ length: 60 }).map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      delay: Math.random() * 4,
      duration: Math.random() * 3 + 2,
    })),
  ).current;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map((star, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            background: i % 5 === 0 ? accent : "#ffffff",
            boxShadow: i % 5 === 0 ? `0 0 6px ${accent}` : "0 0 4px rgba(255,255,255,0.6)",
          }}
          animate={{ opacity: [0.15, 1, 0.15] }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

/* ============================================================
   OrbitRings
   ============================================================ */
const OrbitRings = ({ accent, cx, cy }: { accent: string; cx: number; cy: number }) => (
  <div
    className="absolute inset-0 pointer-events-none"
    style={{
      background: `radial-gradient(circle at ${cx * 100}% ${cy * 100}%, ${accent}18 0%, transparent 45%)`,
    }}>
    {[0.18, 0.32, 0.48].map((scale, i) => (
      <motion.div
        key={i}
        className="absolute rounded-full border"
        style={{
          left: `${cx * 100}%`,
          top: `${cy * 100}%`,
          width: `${scale * 120}vw`,
          height: `${scale * 120}vw`,
          translateX: "-50%",
          translateY: "-50%",
          borderColor: `${accent}${i === 0 ? "30" : i === 1 ? "20" : "10"}`,
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 60 + i * 40, repeat: Infinity, ease: "linear" }}
      />
    ))}
  </div>
);

/* ============================================================
   HUDCorner
   ============================================================ */
const HUDCorner = ({ accent, position }: { accent: string; position: "tl" | "tr" | "bl" | "br" }) => {
  const rotation = { tl: "0deg", tr: "90deg", br: "180deg", bl: "270deg" }[position];
  const placement = {
    tl: "top-4 left-4",
    tr: "top-4 right-4",
    br: "bottom-4 right-4",
    bl: "bottom-4 left-4",
  }[position];

  return (
    <div
      className={`absolute ${placement} w-10 h-10 sm:w-14 sm:h-14 pointer-events-none`}
      style={{ transform: `rotate(${rotation})` }}>
      <div
        className="absolute top-0 left-0 w-full h-px"
        style={{ background: `linear-gradient(to right, ${accent}, transparent)` }}
      />
      <div
        className="absolute top-0 left-0 w-px h-full"
        style={{ background: `linear-gradient(to bottom, ${accent}, transparent)` }}
      />
      <div
        className="absolute top-2 left-2 w-1.5 h-1.5 rounded-full"
        style={{ background: accent, boxShadow: `0 0 8px ${accent}` }}
      />
    </div>
  );
};

/* ============================================================
   PreviewImage
   ============================================================ */
const PreviewImage = ({
  src,
  alt,
  accent,
  ratio,
  mouse,
}: {
  src: string;
  alt: string;
  accent: string;
  ratio: string;
  mouse: { x: number; y: number };
}) => {
  return (
    <motion.div
      animate={{ x: mouse.x * 12, y: mouse.y * 12, rotateY: mouse.x * 3, rotateX: -mouse.y * 3 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="relative w-full rounded-2xl overflow-hidden"
      style={{
        aspectRatio: ratio,
        border: `1px solid ${accent}66`,
        boxShadow: `0 0 80px ${accent}33, 0 30px 80px rgba(0,0,0,0.7), inset 0 0 40px ${accent}11`,
        transformStyle: "preserve-3d",
        perspective: 1200,
      }}>
      {/* Precarga */}
      <div className="hidden" aria-hidden="true">
        <img src={cardcraftImg} alt="" />
        <img src={phocusyncImg} alt="" />
      </div>

      <div
        className="h-8 flex items-center px-3 gap-2 border-b"
        style={{ background: "rgba(8,8,14,0.9)", borderColor: `${accent}33` }}>
        <div className="w-2 h-2 rounded-full bg-red-500/70" />
        <div className="w-2 h-2 rounded-full bg-yellow-500/70" />
        <div className="w-2 h-2 rounded-full bg-green-500/70" />
        <div className="ml-3 flex-1 flex items-center gap-2">
          <div className="h-3 flex-1 rounded-sm bg-black/50 border" style={{ borderColor: `${accent}22` }} />
          <span className="font-mono text-[9px] tracking-widest" style={{ color: accent }}>
            ● LIVE
          </span>
        </div>
      </div>
      <img src={src} alt={alt} className="w-full h-full object-cover block" style={{ aspectRatio: ratio }} />
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          background: `repeating-linear-gradient(0deg, transparent, transparent 2px, ${accent}22 2px, ${accent}22 3px)`,
        }}
      />
    </motion.div>
  );
};

/* ============================================================
   ProjectPanel
   ============================================================ */
const ProjectPanel = ({
  project,
  index,
  total,
  panelX,
  panelOpacity,
  panelScale,
  pointerEvents,
  smoothProgress,
  enterRange,
  isMobile,
}: {
  project: Project;
  index: number;
  total: number;
  panelX: any;
  panelOpacity: any;
  panelScale: any;
  pointerEvents?: any;
  smoothProgress: any;
  enterRange: { start: number; end: number };
  isMobile: boolean;
}) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile) return;
    const rect = panelRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setMouse({ x, y });
  };

  const handleMouseLeave = () => setMouse({ x: 0, y: 0 });

  const missionNumber = String(index + 1).padStart(2, "0");
  const e = (local: number) => enterRange.start + local * (enterRange.end - enterRange.start);

  const hudOpacity = useTransform(smoothProgress, [e(0), e(0.12)], [0, 1]);
  const hudX = useTransform(smoothProgress, [e(0), e(0.12)], [-30, 0]);

  const badgeOpacity = useTransform(smoothProgress, [e(0.05), e(0.2)], [0, 1]);
  const badgeY = useTransform(smoothProgress, [e(0.05), e(0.2)], [20, 0]);

  const titleY = useTransform(smoothProgress, [e(0.1), e(0.3)], [70, 0]);
  const titleOpacity = useTransform(smoothProgress, [e(0.1), e(0.3)], [0, 1]);
  const titleBlur = useTransform(smoothProgress, [e(0.1), e(0.3)], [12, 0]);
  const titleFilter = useTransform(titleBlur, (v) => `blur(${v}px)`);

  const descY = useTransform(smoothProgress, [e(0.2), e(0.4)], [40, 0]);
  const descOpacity = useTransform(smoothProgress, [e(0.2), e(0.4)], [0, 1]);

  const tagCount = project.tags.length;
  const tagTransforms = project.tags.map((_, i) => {
    const start = 0.32 + (i / tagCount) * 0.12;
    const end = start + 0.1;
    return {
      y: useTransform(smoothProgress, [e(start), e(end)], [24, 0]),
      opacity: useTransform(smoothProgress, [e(start), e(end)], [0, 1]),
    };
  });

  const buttonsY = useTransform(smoothProgress, [e(0.42), e(0.56)], [30, 0]);
  const buttonsOpacity = useTransform(smoothProgress, [e(0.42), e(0.56)], [0, 1]);

  const previewY = useTransform(smoothProgress, [e(0.16), e(0.46)], [90, 0]);
  const previewOpacity = useTransform(smoothProgress, [e(0.16), e(0.46)], [0, 1]);
  const previewScale = useTransform(smoothProgress, [e(0.16), e(0.46)], [0.9, 1]);

  const statsOpacity = useTransform(smoothProgress, [e(0.5), e(0.65)], [0, 1]);
  const statsY = useTransform(smoothProgress, [e(0.5), e(0.65)], [20, 0]);

  return (
    <motion.div
      ref={panelRef}
      style={isMobile ? {} : { x: panelX, opacity: panelOpacity, scale: panelScale, pointerEvents }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-screen overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: `linear-gradient(160deg, ${project.bgFrom} 0%, ${project.bgTo} 100%)` }}
      />

      <Starfield accent={project.accent} />

      <OrbitRings accent={project.accent} cx={project.gridCenter.x} cy={project.gridCenter.y} />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.75) 100%)" }}
      />

      <HUDCorner accent={project.accent} position="tl" />
      <HUDCorner accent={project.accent} position="tr" />
      <HUDCorner accent={project.accent} position="bl" />
      <HUDCorner accent={project.accent} position="br" />

      <motion.div
        style={isMobile ? {} : { opacity: hudOpacity, x: hudX }}
        className="absolute top-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-4 sm:gap-8 font-mono text-[9px] sm:text-[10px] tracking-[0.2em] uppercase">
        <span className="text-white/40">{project.coordinates}</span>
        <span className="hidden sm:inline text-white/20">|</span>
        <span className="hidden sm:inline text-white/40">DIST {project.distance}</span>
        <span className="text-white/20">|</span>
        <span style={{ color: project.accent }}>SIGNAL {project.signal}</span>
      </motion.div>

      <div className="relative z-20 w-full h-full max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 py-16 sm:py-20 flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-14">
        <div className="w-full lg:w-[45%] shrink-0 flex flex-col items-start justify-center">
          <motion.div
            style={{
              borderColor: `${project.accent}55`,
              background: `${project.accent}10`,
              ...(isMobile ? {} : { opacity: badgeOpacity, y: badgeY }),
            }}
            className="inline-flex items-center gap-2 mb-5 px-3 py-1.5 rounded-full border backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                style={{ background: project.accent }}
              />
              <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: project.accent }} />
            </span>
            <span
              className="font-mono text-[10px] sm:text-xs tracking-[0.25em] uppercase"
              style={{ color: project.accent }}>
              {project.codename}
            </span>
          </motion.div>

          <motion.h2
            style={isMobile ? {} : { y: titleY, opacity: titleOpacity, filter: titleFilter }}
            className="font-chillax font-extrabold text-4xl sm:text-6xl md:text-6xl lg:text-6xl xl:text-7xl text-white leading-[0.9] mb-4 sm:mb-5">
            {project.title}
          </motion.h2>

          <motion.div
            style={{
              background: `linear-gradient(to right, ${project.accent}, transparent)`,
              ...(isMobile ? {} : { opacity: titleOpacity }),
            }}
            className="w-24 h-px mb-5"
          />

          <motion.p
            style={isMobile ? {} : { y: descY, opacity: descOpacity }}
            className="text-gray-300/90 text-sm sm:text-base leading-relaxed max-w-xl mb-6">
            {project.description}
          </motion.p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag, i) => (
              <motion.span
                key={i}
                style={{
                  color: "rgba(255,255,255,0.75)",
                  borderColor: `${project.accent}33`,
                  background: `${project.accent}08`,
                  ...(isMobile ? {} : { y: tagTransforms[i].y, opacity: tagTransforms[i].opacity }),
                }}
                className="text-[10px] sm:text-xs font-mono px-3 py-1.5 rounded-md backdrop-blur-sm border">
                {tag}
              </motion.span>
            ))}
          </div>

          <motion.div
            style={isMobile ? {} : { y: buttonsY, opacity: buttonsOpacity }}
            className="flex items-center gap-4 sm:gap-6 flex-wrap">
            <a
              href={project.demoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white transition-all hover:scale-105"
              style={{ backgroundColor: project.accent, boxShadow: `0 0 30px ${project.accent}66` }}>
              Ver demo
              <svg
                className="w-4 h-4 transition-transform group-hover/btn:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href={project.repoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs sm:text-sm text-gray-400 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.13c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.75 2.7 1.24 3.36.95.1-.74.4-1.24.73-1.53-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18.92-.26 1.9-.39 2.88-.39.98 0 1.96.13 2.88.39 2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.7 5.41-5.27 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5z" />
              </svg>
              Código
            </a>
          </motion.div>
        </div>

        <div className="relative w-full lg:w-[55%] flex items-center justify-center">
          <motion.div
            style={isMobile ? {} : { y: previewY, opacity: previewOpacity, scale: previewScale }}
            className="relative w-full flex justify-center">
            <div style={{ width: "100%" }}>
              <PreviewImage
                src={project.image}
                alt={`Preview de ${project.title}`}
                accent={project.accent}
                ratio={project.imageRatio}
                mouse={mouse}
              />
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        style={isMobile ? {} : { opacity: statsOpacity, y: statsY }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-4 font-mono text-[10px] sm:text-xs tracking-widest">
        <span style={{ color: project.accent }} className="font-bold">
          {missionNumber}
        </span>
        <div className="flex items-center gap-1.5">
          {Array.from({ length: total }).map((_, i) => (
            <div
              key={i}
              className="h-px transition-all duration-500"
              style={{
                width: i === index ? "40px" : "16px",
                background: i <= index ? project.accent : "rgba(255,255,255,0.2)",
                boxShadow: i === index ? `0 0 8px ${project.accent}` : "none",
              }}
            />
          ))}
        </div>
        <span className="text-white/40">{String(total).padStart(2, "0")}</span>
      </motion.div>
    </motion.div>
  );
};

/* ============================================================
   Projects
   ============================================================ */
export const Projects: FC<{
  opacity?: any;
  scrollYProgress?: any;
  range?: { start: number; end: number };
}> = ({ scrollYProgress, range }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const r = range ?? { start: 0, end: 1 };
  const span = r.end - r.start;
  const g = (local: number) => r.start + local * span;

  const smoothProgress = useSpring(scrollYProgress as MotionValue<number>, {
    stiffness: 80,
    damping: 25,
    mass: 0.4,
    restDelta: 0.001,
  });

  // Panel 01 (CardCraft): visible al inicio, sale entre 0.30 → 0.42
  const panel1X = useTransform(smoothProgress, [g(0), g(0.3), g(0.42)], ["0%", "0%", "-25%"]);
  const panel1Opacity = useTransform(smoothProgress, [g(0), g(0.3), g(0.42)], [1, 1, 0]);
  const panel1Scale = useTransform(smoothProgress, [g(0), g(0.3), g(0.42)], [1, 1, 0.95]);
  const panel1Pointer = useTransform(smoothProgress, [g(0), g(0.35), g(0.42)], ["auto", "auto", "none"]);

  // Panel 02 (Phocusync): entra entre 0.4 → 0.55, luego queda fijo hasta el final
  const panel2X = useTransform(smoothProgress, [g(0), g(0.4), g(0.55)], ["100%", "100%", "0%"]);
  const panel2Opacity = useTransform(smoothProgress, [g(0), g(0.4), g(0.5), g(1)], [0, 0, 1, 1]);
  const panel2Scale = useTransform(smoothProgress, [g(0), g(0.55), g(1)], [0.98, 1, 1]);
  const panel2Pointer = useTransform(smoothProgress, [g(0), g(0.4), g(0.55)], ["none", "none", "auto"]);

  return (
    <div ref={sectionRef} className="relative w-full">
      {isMobile ? (
        <div className="w-full">
          {projectsList.map((project, index) => (
            <ProjectPanel
              key={index}
              project={project}
              index={index}
              total={projectsList.length}
              panelX={0}
              panelOpacity={1}
              panelScale={1}
              smoothProgress={smoothProgress}
              enterRange={{ start: 0, end: 1 }}
              isMobile={true}
            />
          ))}
        </div>
      ) : (
        <div className="relative w-full h-screen overflow-hidden">
          {projectsList.map((project, index) => (
            <div key={index} className="absolute inset-0 pointer-events-none" style={{ zIndex: index + 1 }}>
              <ProjectPanel
                project={project}
                index={index}
                total={projectsList.length}
                panelX={index === 0 ? panel1X : panel2X}
                panelOpacity={index === 0 ? panel1Opacity : panel2Opacity}
                panelScale={index === 0 ? panel1Scale : panel2Scale}
                pointerEvents={index === 0 ? panel1Pointer : panel2Pointer}
                smoothProgress={smoothProgress}
                enterRange={index === 0 ? { start: g(0), end: g(0.35) } : { start: g(0.55), end: g(1) }}
                isMobile={false}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
