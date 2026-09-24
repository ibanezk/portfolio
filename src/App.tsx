import { useRef, useState, useEffect } from "react";
import { motion, useTransform, useMotionValue, AnimatePresence } from "framer-motion";
import { Preloader } from "./components/Preloader";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { IntroTeaser } from "./components/IntroTeaser";
import { Projects } from "./components/Projects";
import { AboutDetailed } from "./components/AboutDetailed";
import { Contact } from "./components/Contact";

type Section = "inicio" | "proyectos" | "about" | "contacto";

function App() {
  const pinnedRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // MotionValue que usaremos como scrollYProgress en todos los transforms
  const scrollYProgress = useMotionValue(0);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Cálculo manual del progreso del sticky
  useEffect(() => {
    const updateProgress = () => {
      if (!pinnedRef.current) return;
      const rect = pinnedRef.current.getBoundingClientRect();
      const total = pinnedRef.current.offsetHeight - window.innerHeight;
      if (total <= 0) {
        scrollYProgress.set(0);
        return;
      }
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      scrollYProgress.set(scrolled / total);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [scrollYProgress]);

  // Navegación por secciones
  const navigateTo = (section: Section) => {
    if (isMobile) {
      const ids: Record<Section, string | null> = {
        inicio: null,
        proyectos: "projects",
        about: "about",
        contacto: "contact",
      };
      const id = ids[section];
      if (id === null) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top, behavior: "smooth" });
        }
      }
      return;
    }

    // En desktop, calculamos la posición según el progreso del pinnedRef
    const pinned = pinnedRef.current;
    if (!pinned) return;
    const total = pinned.offsetHeight - window.innerHeight;
    if (total <= 0) return;

    // Mapeo de sección → punto de scroll
    // Ajustados para que el usuario llegue cuando la sección está visible
    const progressMap: Record<Section, number> = {
      inicio: 0,
      proyectos: 0.4, // Projects aparece entre 0.34 y 0.6 → apuntamos al inicio visible
      about: 0.66, // About aparece entre 0.6 y 0.79 → apuntamos al inicio visible
      contacto: 0.88, // Contact aparece entre 0.78 y 1 → apuntamos al inicio visible
    };

    const target = progressMap[section] * total;
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  // ---- HERO ----
  const heroOpacity = useTransform(scrollYProgress, [0, 0.025, 0.05], [1, 1, 0]);
  const heroPointer = useTransform(scrollYProgress, [0, 0.04], ["auto", "none"]);
  const heroVisibility = useTransform(scrollYProgress, [0, 0.04, 0.05, 1], ["visible", "visible", "hidden", "hidden"]);

  // ---- INTRO TEASER ----
  const introOpacity = useTransform(scrollYProgress, [0.05, 0.08, 0.3, 0.34], [0, 1, 1, 0]);
  const introPointer = useTransform(scrollYProgress, [0.06, 0.08, 0.3, 0.33], ["none", "auto", "auto", "none"]);

  // ---- PROJECTS ----
  const projectsOpacity = useTransform(scrollYProgress, [0.34, 0.37, 0.56, 0.6], [0, 1, 1, 0]);
  const projectsPointer = useTransform(scrollYProgress, [0.36, 0.37, 0.56, 0.59], ["none", "auto", "auto", "none"]);

  // ---- ABOUT DETAILED ----
  const aboutOpacity = useTransform(scrollYProgress, [0.6, 0.63, 0.76, 0.79], [0, 1, 1, 0]);
  const aboutPointer = useTransform(scrollYProgress, [0.62, 0.63, 0.76, 0.78], ["none", "auto", "auto", "none"]);

  // ---- CONTACT ----
  const contactOpacity = useTransform(scrollYProgress, [0.78, 0.82], [0, 1]);
  const contactPointer = useTransform(scrollYProgress, [0.8, 0.82], ["none", "auto"]);

  return (
    <>
      <AnimatePresence>{isLoading && <Preloader onFinish={() => setIsLoading(false)} />}</AnimatePresence>

      <div className="no-scrollbar bg-cosmic-dark min-h-[100dvh] text-white">
        <Navbar onNavigate={navigateTo} />

        {isMobile ? (
          <>
            <section id="inicio" className="relative w-full h-screen overflow-hidden">
              <Hero isReady={!isLoading} />
            </section>
            <section className="relative w-full">
              <IntroTeaser mode="inview" />
            </section>
            <section id="projects" className="relative w-full bg-[#030008]">
              <Projects />
            </section>
            <section id="about" className="relative w-full">
              <AboutDetailed onNavigate={navigateTo} />
            </section>
            <section id="contact" className="relative w-full">
              <Contact />
            </section>
          </>
        ) : (
          <section ref={pinnedRef} className="relative bg-[#030008]" style={{ height: "1200vh" }}>
            <div className="sticky top-0 h-screen w-full overflow-hidden">
              {/* Capa 1 — Hero */}
              <motion.div
                style={{ opacity: heroOpacity, pointerEvents: heroPointer, visibility: heroVisibility }}
                className="absolute inset-0 z-10">
                <Hero scrollYProgress={scrollYProgress} isReady={!isLoading} />
              </motion.div>

              {/* Capa 2 — IntroTeaser */}
              <motion.div
                style={{ opacity: introOpacity, pointerEvents: introPointer }}
                className="absolute inset-0 z-20">
                <IntroTeaser
                  opacity={introOpacity}
                  scrollYProgress={scrollYProgress}
                  range={{ start: 0.05, end: 0.34 }}
                  mode="scroll"
                />
              </motion.div>

              {/* Capa 3 — Projects */}
              <motion.div
                style={{ opacity: projectsOpacity, pointerEvents: projectsPointer }}
                className="absolute inset-0 z-30">
                <Projects
                  opacity={projectsOpacity}
                  scrollYProgress={scrollYProgress}
                  range={{ start: 0.34, end: 0.6 }}
                />
              </motion.div>

              {/* Capa 4 — AboutDetailed */}
              <motion.div
                style={{ opacity: aboutOpacity, pointerEvents: aboutPointer }}
                className="absolute inset-0 z-40">
                <AboutDetailed
                  scrollYProgress={scrollYProgress}
                  range={{ start: 0.6, end: 0.82 }}
                  onNavigate={navigateTo}
                />
              </motion.div>
              {/* Capa 5 — Contact */}
              <motion.div
                style={{ opacity: contactOpacity, pointerEvents: contactPointer }}
                className="absolute inset-0 z-50">
                <Contact scrollYProgress={scrollYProgress} range={{ start: 0.78, end: 1 }} />
              </motion.div>
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="relative w-full bg-[#030008] py-10 px-4 sm:px-6 border-t border-white/5">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="font-chillax font-bold text-white tracking-wider text-lg">
                KI<span className="text-[#5511FE]">.</span>
              </span>
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/30">
                © {new Date().getFullYear()} Karen Ibañez
              </span>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="https://wa.me/573174525784?text=Hola%20Karen%2C%20vi%20tu%20portafolio%20y%20quer%C3%ADa%20contactarte."
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-mono uppercase tracking-[0.15em] text-white/40 hover:text-green-400 transition-colors">
                WhatsApp
              </a>
              <span className="text-white/10">·</span>
              <a
                href="https://github.com/ibanezk?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-mono uppercase tracking-[0.15em] text-white/40 hover:text-white transition-colors">
                GitHub
              </a>
              <span className="text-white/10">·</span>
              <a
                href="https://www.linkedin.com/in/karen-iba%C3%B1ez-00930a283/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-mono uppercase tracking-[0.15em] text-white/40 hover:text-purple-400 transition-colors">
                LinkedIn
              </a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

export default App;
