import { useState, useEffect, memo, type FC } from "react";
import { motion, useTransform, useMotionValueEvent, useMotionValue } from "framer-motion";
import { StardustCanvas } from "./StardustCanvas";
import { BlurIn } from "../components/ui/blur-in";
import { TextFade } from "../components/ui/text-fade";

import fondoImg from "../assets/images/Fondo.png";
import piscisImg from "../assets/images/Piscis.png";
import capriSagiImg from "../assets/images/Capri-Sagi.png";
import saturnoImg from "../assets/images/Saturno.png";

type HeroProps = {
  scrollYProgress?: any;
  isReady?: boolean;
};

const Saturno = memo(({ mousePos }: { mousePos: any }) => {
  return (
    <div className="absolute bottom-[-2%] left-[-1%] w-40 sm:w-56 md:w-72 z-30 pointer-events-none">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ opacity: { delay: 0.8, duration: 0.5 } }}>
        <motion.div
          animate={{ x: mousePos.x * 15, y: mousePos.y * 15 }}
          transition={{ duration: 0.2, ease: "easeOut" }}>
          <img src={saturnoImg} alt="Saturno" className="w-full h-auto" />
        </motion.div>
      </motion.div>
    </div>
  );
});

Saturno.displayName = "Saturno";

const Indicador = memo(() => {
  return (
    <div
      className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 cursor-pointer"
      onClick={() => {
        window.scrollTo({
          top: window.innerHeight * 1.5,
          behavior: "smooth",
        });
      }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.4 }}>
        <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-950/20 backdrop-blur-md hover:border-purple-400 transition-colors">
          <span className="text-xs font-mono text-purple-300 tracking-wider">✦ DESLIZA PARA EXPLORAR</span>
        </div>
      </motion.div>
    </div>
  );
});

Indicador.displayName = "Indicador";

export const Hero: FC<HeroProps> = ({ scrollYProgress, isReady = true }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isScrolled, setIsScrolled] = useState(false);
  const [showFloating, setShowFloating] = useState(true);
  const [showCanvas, setShowCanvas] = useState(true); // ✅ OPTIMIZADO: controla el montaje del canvas

  const fallback = useMotionValue(0);
  const progress = scrollYProgress ?? fallback;

  useMotionValueEvent(progress, "change", (v: number) => {
    const shouldShow = v < 0.28;
    if (shouldShow !== showFloating) setShowFloating(shouldShow);

    // ✅ OPTIMIZADO: desmontar el canvas pesado cuando el Hero ya se está yendo
    // El Hero se desvanece entre 0.2 y 0.3, así que en 0.25 ya no lo necesitamos
    const shouldShowCanvas = v < 0.25;
    if (shouldShowCanvas !== showCanvas) setShowCanvas(shouldShowCanvas);
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth) * 2 - 1;
      const y = (e.clientY / innerHeight) * 2 - 1;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const heroOpacity = useTransform(progress, [0, 0.2, 0.3], [1, 1, 0]);

  return (
    <motion.div style={{ opacity: heroOpacity }} className="relative h-full w-full overflow-hidden select-none">
      {isReady && (
        <div className="relative w-full h-full">
          {/* CAPA 0 — Fondo Cósmico */}
          <div
            className={`absolute inset-0 w-full h-full z-0 transition-opacity duration-700 ease-out ${
              isScrolled ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}>
            <motion.img
              src={fondoImg}
              alt="Fondo Cósmico"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.25 }}
              transition={{ duration: 0.4 }}
              className="w-full h-full object-cover pointer-events-none"
            />
          </div>

          {/* CAPA 0.5 — Partículas (✅ OPTIMIZADO: solo se monta si showCanvas es true) */}
          {showCanvas && (
            <div
              className={`absolute inset-0 z-0 pointer-events-none transition-opacity duration-700 ease-out ${
                isScrolled ? "opacity-0" : "opacity-100"
              }`}>
              <StardustCanvas />
            </div>
          )}

          {/* CAPA 10 — Piscis */}
          <div
            className={`absolute top-0 left-0 w-[30%] max-w-[340px] z-20 transition-all duration-700 ease-out ${
              isScrolled
                ? "opacity-0 -translate-x-16 pointer-events-none"
                : "opacity-100 translate-x-0 pointer-events-auto"
            }`}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}>
              <motion.div
                animate={{ x: mousePos.x * -10, y: mousePos.y * -10 }}
                transition={{ duration: 0.2, ease: "easeOut" }}>
                <img src={piscisImg} alt="Piscis" className="w-full h-auto object-contain" />
              </motion.div>
            </motion.div>
          </div>

          {/* CAPA 10 — Capricornio-Sagitario */}
          <div
            className={`absolute top-1/4 right-0 w-[28%] max-w-[310px] z-20 transition-all duration-700 ease-out ${
              isScrolled
                ? "opacity-0 translate-x-16 pointer-events-none"
                : "opacity-100 translate-x-0 pointer-events-auto"
            }`}>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}>
              <motion.div
                animate={{ x: mousePos.x * -10, y: mousePos.y * -10 }}
                transition={{ duration: 0.2, ease: "easeOut" }}>
                <img src={capriSagiImg} alt="Capricornio - Sagitario" className="w-full h-auto object-contain" />
              </motion.div>
            </motion.div>
          </div>

          {/* CAPA 20 — Tipografía */}
          <div className="relative z-20 flex items-center justify-center h-full px-4 pointer-events-none">
            <div
              className={`relative inline-block text-center transition-all duration-700 ease-out ${
                isScrolled ? "opacity-0 -translate-y-24" : "opacity-100 translate-y-0"
              }`}>
              <BlurIn className="font-chillax font-extrabold text-5xl sm:text-7xl md:text-9xl text-white tracking-tight">
                Karen Ibañez
              </BlurIn>

              <TextFade
                direction="up"
                delay={1.0}
                staggerChildren={0.25}
                className="absolute top-[68%] -right-4 sm:-right-8 flex flex-col items-end leading-none -rotate-3 origin-bottom-right">
                <span className="text-allura-styled text-2xl sm:text-4xl md:text-6xl text-purple-300">Full-Stack</span>
                <span className="text-allura-styled text-2xl sm:text-4xl md:text-6xl text-purple-300 -mt-1 sm:-mt-3">
                  Developer
                </span>
              </TextFade>
            </div>
          </div>

          {/* CAPA 30 — Saturno (solo si el Hero está en su tramo) */}
          {showFloating && <Saturno mousePos={mousePos} />}

          {/* Indicador (solo si el Hero está en su tramo) */}
          {showFloating && <Indicador />}
        </div>
      )}
    </motion.div>
  );
};
