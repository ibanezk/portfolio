import { motion } from "framer-motion";
import { useEffect } from "react";

type PreloaderProps = {
  onFinish: () => void;
};

export const Preloader = ({ onFinish }: PreloaderProps) => {
  useEffect(() => {
    const timer = setTimeout(onFinish, 1800);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[9999] bg-[#030008] flex items-center justify-center overflow-hidden">
      {/* Estrellas titilantes */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {Array.from({ length: 40 }).map((_, i) => {
          const x = (i * 41) % 100;
          const y = (i * 59) % 100;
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
              transition={{
                duration: 3 + (i % 4),
                repeat: Infinity,
                delay: (i % 7) * 0.4,
                ease: "easeInOut",
              }}
            />
          );
        })}
      </div>

      {/* Glow púrpura central */}
      <div
        className="absolute w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(168,85,247,0.15) 0%, rgba(124,58,237,0.05) 40%, transparent 70%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Logo KI. */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative">
          <div className="w-20 h-20 rounded-full border border-purple-500/40 bg-[#0a0612]/80 backdrop-blur-sm flex items-center justify-center">
            <span className="font-chillax font-extrabold text-2xl text-white tracking-tight">
              KI<span className="text-purple-400">.</span>
            </span>
          </div>
          {/* Ring pulsante */}
          <motion.div
            className="absolute inset-0 rounded-full border border-purple-500/40 pointer-events-none"
            animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
          />
        </motion.div>

        {/* Barra de progreso */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="flex flex-col items-center gap-3">
          <div className="w-48 h-px bg-white/10 relative overflow-hidden rounded-full">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.6, ease: "easeInOut", delay: 0.3 }}
              className="absolute inset-0 bg-gradient-to-r from-purple-600 to-purple-400 origin-left"
            />
          </div>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/40">
            Cargando
          </motion.span>
        </motion.div>
      </div>
    </motion.div>
  );
};
