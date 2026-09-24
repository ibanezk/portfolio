import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Section = "inicio" | "proyectos" | "about" | "contacto";

type NavbarProps = {
  onNavigate?: (section: Section) => void;
};

export const Navbar = ({ onNavigate }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isShrunk, setIsShrunk] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 60) {
        setIsShrunk(true);
        setIsOpen(false);
      } else {
        setIsShrunk(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks: { name: string; section: Section }[] = [
    { name: "Inicio", section: "inicio" },
    { name: "Proyectos", section: "proyectos" },
    { name: "Sobre mí", section: "about" },
    { name: "Contacto", section: "contacto" },
  ];

  const handleLinkClick = (e: React.MouseEvent, section: Section) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(section);
    }
    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-4 sm:px-6 py-4 flex justify-center pointer-events-none">
      <div
        className={`pointer-events-auto flex items-center rounded-full backdrop-blur-md bg-white/[0.04] border border-white/10 shadow-lg shadow-purple-950/25 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden ${
          isShrunk ? "w-14 h-14 px-0 justify-center mx-auto" : "w-full max-w-6xl px-6 py-3 justify-between"
        }`}>
        {/* Logo / Iniciales KI */}
        <a
          href="#"
          onClick={(e) => handleLinkClick(e, "inicio")}
          className={`font-chillax font-bold text-white tracking-wider text-lg flex items-center shrink-0 ${
            isShrunk ? "w-full h-full justify-center text-center" : "w-auto justify-start"
          }`}>
          KI<span className="text-[#5511FE]">.</span>
        </a>

        {/* Enlaces de escritorio */}
        <AnimatePresence>
          {!isShrunk && (
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="hidden md:flex items-center space-x-8 shrink-0">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href="#"
                  onClick={(e) => handleLinkClick(e, link.section)}
                  className="text-sm font-light text-gray-300 hover:text-white transition-colors duration-200 whitespace-nowrap">
                  {link.name}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Botón hamburguesa móvil */}
        <AnimatePresence>
          {!isShrunk && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden flex items-center shrink-0">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-white focus:outline-none p-1"
                aria-label="Menú de navegación">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Menú desplegable flotante móvil */}
      <AnimatePresence>
        {isOpen && !isShrunk && (
          <motion.div
            initial={{ opacity: 0, y: -15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute top-20 left-4 right-4 backdrop-blur-xl bg-[#030008]/95 border border-white/10 rounded-2xl p-6 flex flex-col space-y-4 md:hidden shadow-2xl pointer-events-auto">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href="#"
                onClick={(e) => handleLinkClick(e, link.section)}
                className="text-base text-gray-200 hover:text-white transition-colors py-2 border-b border-white/5 last:border-none">
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
