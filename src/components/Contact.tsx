import { useState, type FC } from "react";
import { motion, useTransform, useMotionValue } from "framer-motion";
import { useForm } from "react-hook-form";
import useWeb3Forms from "@web3forms/react";

type ContactProps = {
  scrollYProgress?: any;
  range?: { start: number; end: number };
};

export const Contact: FC<ContactProps> = ({ scrollYProgress, range }) => {
  const { register, handleSubmit, reset } = useForm();
  const [isSuccess, setIsSuccess] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const { submit: onSubmit } = useWeb3Forms({
    access_key: "ee5b365f-7c11-4ad7-9d4a-7c9e29f46a0b",
    settings: {
      from_name: "Portafolio Karen Ibañez",
      subject: "Nuevo mensaje desde tu portafolio",
    },
    onSuccess: (msg) => {
      setIsSuccess(true);
      setResult(msg);
      reset();
      setTimeout(() => {
        setIsSuccess(false);
        setResult(null);
      }, 5000);
    },
    onError: (msg) => {
      setIsSuccess(false);
      setResult(msg);
    },
  });

  // Fallback: cuando no hay scrollYProgress (móvil), todo visible
  const fallbackProgress = useMotionValue(1);
  const progress = scrollYProgress ?? fallbackProgress;
  const useScrollAnim = scrollYProgress !== undefined;

  // Mapea un valor local [0,1] al rango global
  const r = range ?? { start: 0, end: 1 };
  const span = r.end - r.start;
  const g = (local: number) => r.start + local * span;

  // Helper: si no hay animación de scroll, aplica opacity:1 por defecto
  const animStyle = (styles: any) => (useScrollAnim ? styles : { opacity: 1 });

  // Badge: 0 → 0.05
  const badgeX = useTransform(progress, [g(0), g(0.05)], [-30, 0]);
  const badgeOpacity = useTransform(progress, [g(0), g(0.05)], [0, 1]);

  // Título: 0.03 → 0.1
  const titleX = useTransform(progress, [g(0.03), g(0.1)], [-50, 0]);
  const titleOpacity = useTransform(progress, [g(0.03), g(0.1)], [0, 1]);
  const titleBlur = useTransform(progress, [g(0.03), g(0.1)], [10, 0]);
  const titleFilter = useTransform(titleBlur, (v) => `blur(${v}px)`);

  // Línea: 0.06 → 0.13
  const lineScaleX = useTransform(progress, [g(0.06), g(0.13)], [0, 1]);

  // Párrafo: 0.08 → 0.15
  const paragraphY = useTransform(progress, [g(0.08), g(0.15)], [20, 0]);
  const paragraphOpacity = useTransform(progress, [g(0.08), g(0.15)], [0, 1]);

  // Disponibilidad: 0.1 → 0.16
  const availScale = useTransform(progress, [g(0.1), g(0.16)], [0.8, 1]);
  const availOpacity = useTransform(progress, [g(0.1), g(0.16)], [0, 1]);

  // Email: 0.12 → 0.18
  const emailX = useTransform(progress, [g(0.12), g(0.18)], [-20, 0]);
  const emailOpacity = useTransform(progress, [g(0.12), g(0.18)], [0, 1]);

  // Ubicación: 0.14 → 0.2
  const locX = useTransform(progress, [g(0.14), g(0.2)], [-20, 0]);
  const locOpacity = useTransform(progress, [g(0.14), g(0.2)], [0, 1]);

  // Redes: escalonado
  const socialBaseStart = 0.18;
  const socialStep = 0.025;
  const socialOpacity1 = useTransform(progress, [g(socialBaseStart), g(socialBaseStart + 0.08)], [0, 1]);
  const socialY1 = useTransform(progress, [g(socialBaseStart), g(socialBaseStart + 0.08)], [20, 0]);
  const socialOpacity2 = useTransform(
    progress,
    [g(socialBaseStart + socialStep), g(socialBaseStart + socialStep + 0.08)],
    [0, 1],
  );
  const socialY2 = useTransform(
    progress,
    [g(socialBaseStart + socialStep), g(socialBaseStart + socialStep + 0.08)],
    [20, 0],
  );
  const socialOpacity3 = useTransform(
    progress,
    [g(socialBaseStart + socialStep * 2), g(socialBaseStart + socialStep * 2 + 0.08)],
    [0, 1],
  );
  const socialY3 = useTransform(
    progress,
    [g(socialBaseStart + socialStep * 2), g(socialBaseStart + socialStep * 2 + 0.08)],
    [20, 0],
  );
  const socialOpacity4 = useTransform(
    progress,
    [g(socialBaseStart + socialStep * 3), g(socialBaseStart + socialStep * 3 + 0.08)],
    [0, 1],
  );
  const socialY4 = useTransform(
    progress,
    [g(socialBaseStart + socialStep * 3), g(socialBaseStart + socialStep * 3 + 0.08)],
    [20, 0],
  );

  // Formulario: 0.08 → 0.22
  const formY = useTransform(progress, [g(0.08), g(0.22)], [60, 0]);
  const formOpacity = useTransform(progress, [g(0.08), g(0.22)], [0, 1]);
  const formRotateX = useTransform(progress, [g(0.08), g(0.22)], [12, 0]);

  return (
    <section
      id="contact"
      className="relative w-full min-h-screen px-4 sm:px-6 py-10 sm:py-12 flex items-center overflow-hidden"
      style={{ perspective: 1200 }}>
      {/* Fondo cósmico */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-[20%] right-[-10%] w-[70vw] h-[70vw] max-w-[700px] max-h-[700px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(168,85,247,0.10) 0%, rgba(124,58,237,0.04) 40%, transparent 70%)",
          }}
        />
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
                boxShadow: "0 0 30px rgba(85,17,254,0.5)",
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

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        {/* Encabezado */}
        <div className="mb-8 mt-2">
          <motion.div style={animStyle({ x: badgeX, opacity: badgeOpacity })} className="flex items-center gap-3 mb-2">
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-purple-400">// CONTACTO</span>
          </motion.div>

          <motion.h2
            style={animStyle({ x: titleX, opacity: titleOpacity, filter: titleFilter })}
            className="font-chillax font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-[0.95]">
            ¿Creamos algo juntos?
          </motion.h2>

          <motion.div
            style={animStyle({ scaleX: lineScaleX })}
            className="w-24 h-px bg-gradient-to-r from-purple-500 to-transparent origin-left mt-4"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Columna izquierda */}
          <div className="lg:col-span-5 space-y-5">
            <motion.p
              style={animStyle({ y: paragraphY, opacity: paragraphOpacity })}
              className="text-gray-300 text-sm leading-relaxed">
              Estoy disponible para roles como desarrolladora Full-Stack, proyectos freelance o colaboraciones
              creativas. Si tienes una propuesta o idea en mente, hablemos.
            </motion.p>

            <motion.div
              style={animStyle({ scale: availScale, opacity: availOpacity })}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-500/30 bg-green-500/10 origin-left">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
              </span>
              <span className="text-[10px] font-mono uppercase tracking-wider text-green-400">
                Disponibilidad inmediata
              </span>
            </motion.div>

            <div className="space-y-4 pt-3 border-t border-white/10">
              <motion.div style={animStyle({ x: emailX, opacity: emailOpacity })} className="flex flex-col">
                <span className="text-[10px] text-gray-500 font-mono uppercase tracking-wider mb-0.5">Email</span>
                <a
                  href="mailto:ibanezkaren64@gmail.com"
                  className="text-base font-medium text-white hover:text-purple-400 transition-colors">
                  ibanezkaren64@gmail.com
                </a>
              </motion.div>

              <motion.div style={animStyle({ x: locX, opacity: locOpacity })} className="flex flex-col">
                <span className="text-[10px] text-gray-500 font-mono uppercase tracking-wider mb-0.5">Ubicación</span>
                <span className="text-sm text-gray-300">Bogotá, Colombia 🇨🇴</span>
              </motion.div>
            </div>

            <div className="pt-3 flex flex-wrap gap-3">
              <motion.a
                style={animStyle({
                  y: socialY1,
                  opacity: socialOpacity1,
                  backgroundColor: "rgba(37, 211, 102, 0.10)",
                  borderColor: "rgba(37, 211, 102, 0.40)",
                })}
                href="https://wa.me/573174525784?text=Hola%20Karen%2C%20vi%20tu%20portafolio%20y%20quer%C3%ADa%20contactarte."
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs sm:text-sm font-mono px-4 py-2 rounded-full border text-gray-100 hover:scale-105 transition-all">
                WhatsApp ↗
              </motion.a>
              <motion.a
                style={animStyle({ y: socialY2, opacity: socialOpacity2 })}
                href="https://github.com/ibanezk?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs sm:text-sm font-mono px-4 py-2 rounded-full bg-white/[0.03] border border-white/10 text-gray-300 hover:text-white hover:border-white/30 transition-all">
                GitHub ↗
              </motion.a>
              <motion.a
                style={animStyle({
                  y: socialY3,
                  opacity: socialOpacity3,
                  backgroundColor: "rgba(10, 102, 194, 0.12)",
                  borderColor: "rgba(10, 102, 194, 0.40)",
                })}
                href="https://www.linkedin.com/in/karen-iba%C3%B1ez-00930a283/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs sm:text-sm font-mono px-4 py-2 rounded-full border text-gray-100 hover:scale-105 transition-all">
                LinkedIn ↗
              </motion.a>
              <motion.a
                style={animStyle({ y: socialY4, opacity: socialOpacity4 })}
                href="/cv-karen-ibanez.pdf"
                download
                className="text-xs sm:text-sm font-mono px-4 py-2 rounded-full bg-purple-600/20 border border-purple-500/40 text-purple-300 hover:bg-purple-600/30 hover:text-white transition-all">
                Descargar CV ↓
              </motion.a>
            </div>
          </div>

          {/* Columna derecha: formulario */}
          <motion.div
            style={animStyle({ y: formY, opacity: formOpacity, rotateX: formRotateX })}
            className="lg:col-span-7 origin-top">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="backdrop-blur-xl bg-gradient-to-b from-white/[0.03] to-white/[0.01] border border-white/10 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-3 relative overflow-hidden">
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

              <p className="text-sm sm:text-base text-gray-200 leading-snug mb-2">
                ¿Tienes un proyecto en mente o buscas sumar a alguien a tu equipo?{" "}
                <span className="text-purple-400 font-semibold">Escríbeme.</span>
              </p>

              <input
                type="checkbox"
                id="botcheck"
                className="hidden"
                style={{ display: "none" }}
                {...register("botcheck")}
              />

              <div className="space-y-1.5">
                <label htmlFor="name" className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                  Nombre
                </label>
                <input
                  type="text"
                  id="name"
                  placeholder="Tu nombre o empresa"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 transition-colors"
                  {...register("name", { required: true })}
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="email" className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="tu@email.com"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 transition-colors"
                  {...register("email", { required: true })}
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                  Mensaje
                </label>
                <textarea
                  id="message"
                  rows={3}
                  placeholder="Cuéntame sobre tu proyecto o propuesta..."
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                  {...register("message", { required: true })}
                />
              </div>

              <button
                type="submit"
                className="group w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-medium text-sm transition-all shadow-lg shadow-purple-600/30 active:scale-[0.98] inline-flex items-center justify-center gap-2">
                {isSuccess ? "¡Mensaje enviado!" : "Enviar mensaje"}
                <svg
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>

              {result && (
                <p className={`text-xs text-center font-mono ${isSuccess ? "text-green-400" : "text-red-400"}`}>
                  {isSuccess ? "✓ Mensaje enviado correctamente" : "✗ " + result}
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
