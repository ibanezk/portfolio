import { useState, type FC } from "react";
import { motion, AnimatePresence, useTransform, useMotionValue } from "framer-motion";
import aireImg from "../assets/images/Aire.png";
import fuegoImg from "../assets/images/Fuego.png";
import tierraImg from "../assets/images/Tierra-s.png";
import aguaImg from "../assets/images/Agua.png";

const FireIcon = () => (
  <img
    src={fuegoImg}
    alt="Fuego"
    className="w-full h-full object-contain"
    style={{
      filter:
        "brightness(0) saturate(100%) invert(35%) sepia(60%) saturate(2000%) hue-rotate(335deg) brightness(95%) contrast(90%)",
    }}
  />
);

const EarthIcon = () => (
  <img
    src={tierraImg}
    alt="Tierra"
    className="w-full h-full object-contain"
    style={{
      filter:
        "brightness(0) saturate(100%) invert(60%) sepia(20%) saturate(600%) hue-rotate(5deg) brightness(90%) contrast(85%)",
    }}
  />
);

const AirIcon = () => (
  <img
    src={aireImg}
    alt="Aire"
    className="w-full h-full object-contain"
    style={{
      filter:
        "brightness(0) saturate(100%) invert(70%) sepia(40%) saturate(1500%) hue-rotate(230deg) brightness(105%) contrast(95%)",
    }}
  />
);

const WaterIcon = () => (
  <img
    src={aguaImg}
    alt="Agua"
    className="w-full h-full object-contain"
    style={{
      filter:
        "brightness(0) saturate(100%) invert(38%) sepia(85%) saturate(2500%) hue-rotate(220deg) brightness(95%) contrast(95%)",
    }}
  />
);

/* ============================================================
   Definición de elementos
   ============================================================ */
type ElementId = "fuego" | "tierra" | "aire" | "agua";

type ElementDef = {
  id: ElementId;
  name: string;
  signs: string[];
  subtitle: string;
  color: string;
  Icon: FC;
};

const ELEMENTS: ElementDef[] = [
  {
    id: "fuego",
    name: "Fuego",
    signs: ["Aries", "Leo", "Sagitario"],
    subtitle: "Perfil",
    color: "#E63946",
    Icon: FireIcon,
  },
  {
    id: "tierra",
    name: "Tierra",
    signs: ["Tauro", "Virgo", "Capricornio"],
    subtitle: "Experiencia",
    color: "#A68A64",
    Icon: EarthIcon,
  },
  {
    id: "aire",
    name: "Aire",
    signs: ["Géminis", "Libra", "Acuario"],
    subtitle: "Formación",
    color: "#C084FC",
    Icon: AirIcon,
  },
  {
    id: "agua",
    name: "Agua",
    signs: ["Cáncer", "Escorpio", "Piscis"],
    subtitle: "Stack",
    color: "#4C6EF5",
    Icon: WaterIcon,
  },
];

/* ============================================================
   AboutDetailed
   ============================================================ */

type AboutDetailedProps = {
  scrollYProgress?: any;
  range?: { start: number; end: number };
  onNavigate?: (section: "inicio" | "proyectos" | "about" | "contacto") => void;
};

export const AboutDetailed: FC<AboutDetailedProps> = ({ scrollYProgress, range, onNavigate }) => {
  const [active, setActive] = useState<ElementId>("fuego");
  const current = ELEMENTS.find((e) => e.id === active)!;

  // Fallback para móvil (sin scrollYProgress): todo visible
  const fallbackProgress = useMotionValue(1);
  const progress = scrollYProgress ?? fallbackProgress;
  const useScrollAnim = scrollYProgress !== undefined;

  // Helper para mapear rango local → global
  const r = range ?? { start: 0, end: 1 };
  const span = r.end - r.start;
  const g = (local: number) => r.start + local * span;

  // ---- Animaciones de entrada ----
  // Header (badge + título)
  const headerY = useTransform(progress, [g(0), g(0.1)], [30, 0]);
  const headerOpacity = useTransform(progress, [g(0), g(0.1)], [0, 1]);

  // Columna izquierda (tabs)
  const tabsY = useTransform(progress, [g(0.05), g(0.15)], [40, 0]);
  const tabsOpacity = useTransform(progress, [g(0.05), g(0.15)], [0, 1]);

  // Columna derecha (contenido)
  const contentY = useTransform(progress, [g(0.1), g(0.22)], [50, 0]);
  const contentOpacity = useTransform(progress, [g(0.1), g(0.22)], [0, 1]);

  // CTA
  const ctaY = useTransform(progress, [g(0.2), g(0.32)], [30, 0]);
  const ctaOpacity = useTransform(progress, [g(0.2), g(0.32)], [0, 1]);

  // Helper para estilos condicionales
  const animStyle = (styles: any) => (useScrollAnim ? styles : { opacity: 1 });

  return (
    <section
      id="about"
      className="relative w-full min-h-screen px-4 sm:px-6 py-8 sm:py-12 overflow-hidden flex items-center">
      {/* Fondo cósmico con glow dinámico */}
      <motion.div
        className="absolute inset-0 z-0 pointer-events-none"
        aria-hidden="true"
        animate={{
          background: `radial-gradient(circle at 30% 40%, ${current.color}18 0%, transparent 55%)`,
        }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />

      {/* Estrellas */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        {Array.from({ length: 40 }).map((_, i) => {
          const x = (i * 37) % 100;
          const y = (i * 53) % 100;
          const size = (i % 3) + 1;
          return (
            <motion.span
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                width: size,
                height: size,
                boxShadow: "0 0 6px rgba(255,255,255,0.5)",
              }}
              animate={{ opacity: [0.15, 0.9, 0.15] }}
              transition={{ duration: 3 + (i % 4), repeat: Infinity, delay: (i % 7) * 0.4, ease: "easeInOut" }}
            />
          );
        })}
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        {/* Grid de dos columnas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* ============ COLUMNA IZQUIERDA ============ */}
          <div className="lg:col-span-4 flex flex-col">
            {/* Header */}
            <motion.div style={animStyle({ y: headerY, opacity: headerOpacity })} className="mb-8">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: current.color }} />
                <span className="text-[10px] font-mono uppercase tracking-[0.25em]" style={{ color: current.color }}>
                  // {current.subtitle.toUpperCase()}
                </span>
              </div>
              <h2 className="font-chillax font-extrabold text-3xl sm:text-4xl text-white tracking-tight leading-[0.95]">
                Sobre mí
              </h2>
            </motion.div>

            {/* Tabs de elementos (vertical) */}
            <motion.div style={animStyle({ y: tabsY, opacity: tabsOpacity })} className="flex flex-col gap-3">
              {ELEMENTS.map((el) => {
                const isActive = active === el.id;
                return (
                  <button
                    key={el.id}
                    onClick={() => setActive(el.id)}
                    className={`group relative flex items-center gap-3 p-2.5 sm:p-3 rounded-xl border backdrop-blur-sm transition-all text-left ${
                      isActive
                        ? "border-white/20 bg-white/[0.04]"
                        : "border-white/5 bg-white/[0.01] hover:border-white/15 hover:bg-white/[0.03]"
                    }`}
                    style={
                      isActive ? { boxShadow: `0 0 25px ${el.color}35, inset 0 0 15px ${el.color}10` } : undefined
                    }>
                    <motion.div
                      animate={{ scale: isActive ? 1 : 0.9, opacity: isActive ? 1 : 0.5 }}
                      transition={{ duration: 0.3 }}
                      className="w-8 h-8 sm:w-9 sm:h-9 shrink-0">
                      <el.Icon />
                    </motion.div>

                    <div className="flex-1 min-w-0">
                      <div
                        className="font-chillax font-bold text-xs sm:text-sm tracking-wide transition-colors"
                        style={{ color: isActive ? el.color : "rgba(255,255,255,0.6)" }}>
                        {el.name}
                      </div>
                      <div className="text-[9px] font-mono uppercase tracking-[0.15em] text-white/40">
                        {el.subtitle}
                      </div>
                    </div>

                    {isActive && (
                      <div
                        className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r-full pointer-events-none"
                        style={{ backgroundColor: el.color, boxShadow: `0 0 12px ${el.color}` }}
                      />
                    )}
                  </button>
                );
              })}
            </motion.div>

            {/* Símbolo zodiacal grande decorativo */}
            <motion.div
              key={`deco-${active}`}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 0.15, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="hidden lg:block mt-10 w-40 h-40 self-center pointer-events-none">
              <current.Icon />
            </motion.div>
          </div>

          {/* ============ COLUMNA DERECHA ============ */}
          <motion.div style={animStyle({ y: contentY, opacity: contentOpacity })} className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}>
                {/* Header del elemento */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0">
                    <current.Icon />
                  </div>
                  <div>
                    <h3
                      className="font-chillax font-extrabold text-xl sm:text-2xl tracking-tight"
                      style={{ color: current.color }}>
                      {current.name}
                    </h3>
                    <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40 mt-0.5">
                      {current.signs.join(" · ")}
                    </p>
                  </div>
                </div>

                {/* FUEGO — PERFIL */}
                {active === "fuego" && (
                  <div className="space-y-4">
                    <div className="space-y-3 text-gray-300 text-xs sm:text-sm leading-relaxed">
                      <p className="text-sm sm:text-base text-white font-medium leading-relaxed">
                        Desarrolladora de software con sólida formación técnica y experiencia práctica creando
                        aplicaciones escalables.
                      </p>
                      <p>
                        Mi enfoque principal abarca la construcción de interfaces dinámicas y optimizadas, así como el
                        diseño e implementación de arquitecturas de base de datos y backend eficientes. Me apasiona
                        resolver problemas complejos mediante código limpio y bien estructurado.
                      </p>
                      <p>
                        Cuento con formación especializada en programación de software, ingeniería de sistemas y
                        ciberseguridad, lo que me permite aplicar buenas prácticas de desarrollo seguro y rendimiento en
                        cada proyecto.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[
                        { label: "Experiencia", value: "6+", sub: "meses" },
                        { label: "Freelance", value: "4+", sub: "años" },
                        { label: "Proyectos", value: "5+", sub: "completados" },
                        { label: "Formación", value: "3", sub: "áreas" },
                      ].map((stat, i) => (
                        <motion.div
                          key={stat.label}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: i * 0.08 }}
                          className="backdrop-blur-md bg-white/[0.02] border rounded-xl p-3"
                          style={{ borderColor: `${current.color}30` }}>
                          <div className="text-xl sm:text-2xl font-chillax font-extrabold text-white">{stat.value}</div>
                          <div
                            className="text-[9px] font-mono uppercase tracking-wider mt-0.5"
                            style={{ color: current.color }}>
                            {stat.label}
                          </div>
                          <div className="text-[10px] text-gray-500 mt-0.5">{stat.sub}</div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TIERRA — EXPERIENCIA */}
                {active === "tierra" && (
                  <div className="space-y-3">
                    {[
                      {
                        role: "Desarrolladora de Software / Frontend Junior",
                        company: "Desarrollo Web & Proyectos Digitales",
                        period: "6 meses",
                        bullets: [
                          "Diseñé y maqueté componentes web dinámicos con React, HTML5 y Tailwind CSS.",
                          "Optimicé consultas complejas en SQL, reduciendo tiempos de respuesta en un 35%.",
                          "Configuré persistencia e intercambio de datos con Supabase y SQL.",
                          "Depuración de errores y buenas prácticas de desarrollo seguro.",
                        ],
                      },
                      {
                        role: "Diseñadora Gráfica & Branding Freelance",
                        company: "Servicios Independientes de Identidad Visual & Diseño Digital",
                        period: "2021 – Presente · 4+ años",
                        bullets: [
                          "Creación de manuales de identidad visual, logotipos y recursos gráficos para emprendimientos.",
                          "Diseñé piezas publicitarias para campañas de comunicación visual y redes sociales.",
                          "Levantamiento de requerimientos, cronogramas y cumplimiento de tiempos de entrega.",
                          "Aplicación de composición visual, tipografía y teoría del color a interfaces web.",
                        ],
                      },
                    ].map((exp, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: idx * 0.15 }}
                        className="backdrop-blur-md bg-white/[0.02] border rounded-xl p-4"
                        style={{ borderColor: `${current.color}30` }}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                          <h3 className="font-chillax font-bold text-sm sm:text-base text-white">{exp.role}</h3>
                          <span className="text-[10px] font-mono tracking-wider uppercase text-white/70">
                            {exp.period}
                          </span>
                        </div>
                        <p className="text-[11px] text-gray-400 mb-2">{exp.company}</p>
                        <ul className="space-y-1.5">
                          {exp.bullets.map((b, i) => (
                            <li key={i} className="flex gap-2 text-[11px] sm:text-xs text-gray-300 leading-snug">
                              <span className="mt-0.5 shrink-0" style={{ color: current.color }}>
                                ▸
                              </span>
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    ))}
                  </div>
                )}

                {/* AIRE — FORMACIÓN */}
                {active === "aire" && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        {
                          title: "Ingeniería de Sistemas",
                          detail: "6 semestres cursados",
                          place: "Universidad Central",
                          type: "Educación superior",
                        },
                        {
                          title: "Técnica en Programación de Software",
                          detail: "Graduada",
                          place: "SENA",
                          type: "Formación técnica",
                        },
                        {
                          title: "Curso en Ciberseguridad",
                          detail: "Certificado",
                          place: "Unión Temporal Talento TIC'S",
                          type: "Certificación",
                        },
                      ].map((edu, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: i * 0.12 }}
                          className="backdrop-blur-md bg-white/[0.02] border rounded-xl p-4"
                          style={{ borderColor: `${current.color}30` }}>
                          <span
                            className="text-[9px] font-mono uppercase tracking-[0.2em]"
                            style={{ color: current.color }}>
                            {edu.type}
                          </span>
                          <h3 className="font-chillax font-bold text-sm sm:text-base text-white mt-1">{edu.title}</h3>
                          <p className="text-xs text-gray-400 mt-0.5">{edu.detail}</p>
                          <p className="text-[10px] font-mono text-gray-500 mt-1.5 tracking-wider">{edu.place}</p>
                        </motion.div>
                      ))}
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.4 }}
                      className="backdrop-blur-md bg-white/[0.02] border rounded-xl p-4"
                      style={{ borderColor: `${current.color}30` }}>
                      <span
                        className="text-[9px] font-mono uppercase tracking-[0.2em]"
                        style={{ color: current.color }}>
                        // Proyectos personales destacados
                      </span>
                      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <h4 className="font-chillax font-bold text-white text-base tracking-tight">
                            Plataforma Web SaaS
                          </h4>
                          <p className="text-xs text-gray-400 leading-snug">
                            Interfaz en React con backend en Supabase, autenticación de usuarios y filtrado interactivo.
                          </p>
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-chillax font-bold text-white text-base tracking-tight">
                            Portafolio Web Profesional
                          </h4>
                          <p className="text-xs text-gray-400 leading-snug">
                            Sitio adaptativo con HTML5, Tailwind CSS y JavaScript, destacando maquetación limpia.
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                )}

                {/* AGUA — STACK */}
                {active === "agua" && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        {
                          category: "Frontend",
                          items: ["React", "JavaScript (ES6+)", "Tailwind CSS", "HTML5 & CSS3", "Diseño Responsivo"],
                        },
                        {
                          category: "Backend & DB",
                          items: ["C#", "PHP", "Node.js", "MySQL", "Supabase", "Optimización SQL"],
                        },
                        {
                          category: "Especialidades",
                          items: ["Ciberseguridad", "Branding", "Git & GitHub", "Maquetación UI", "VS Code"],
                        },
                      ].map((group, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.15 }}
                          className="backdrop-blur-md bg-white/[0.02] border rounded-xl p-4"
                          style={{ borderColor: `${current.color}30` }}>
                          <h4
                            className="text-xs font-mono uppercase tracking-wider mb-3 flex items-center gap-2"
                            style={{ color: current.color }}>
                            <span style={{ color: `${current.color}99` }}>▸</span>
                            {group.category}
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {group.items.map((tech) => (
                              <span
                                key={tech}
                                className="text-xs sm:text-sm font-mono px-3 py-1 rounded-md bg-black/40 text-gray-200 border"
                                style={{ borderColor: `${current.color}30` }}>
                                {tech}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.5 }}
                      className="text-xs sm:text-sm text-gray-400 italic leading-relaxed pl-1"
                      style={{ borderLeft: `2px solid ${current.color}40`, paddingLeft: "12px" }}>
                      Stack en constante evolución — cada proyecto es una excusa para aprender algo nuevo.
                    </motion.p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* CTA */}
            <motion.div style={animStyle({ y: ctaY, opacity: ctaOpacity })} className="mt-6 flex">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.("contacto");
                }}
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white hover:scale-105 transition-all cursor-pointer"
                style={{
                  backgroundColor: current.color,
                  boxShadow: `0 0 30px ${current.color}80`,
                }}>
                Hablemos de trabajo
                <svg
                  className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
