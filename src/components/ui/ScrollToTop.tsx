import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUp } from "react-icons/fi";
import { useLocation } from "react-router-dom";

const SHOW_AFTER = 320;

export function ScrollToTop() {
  const { pathname } = useLocation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > SHOW_AFTER);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          animate={{ opacity: 1, scale: 1, y: 0 }}
          aria-label="Kembali ke atas"
          className="fixed bottom-20 right-6 z-30 grid h-12 w-12 place-items-center rounded-full border border-white/20 bg-gradient-to-br from-[#377E36] to-[#146A87] text-lg text-white shadow-lg shadow-[#146A87]/25 transition-shadow hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-[#146A87]/25 sm:bottom-24 sm:right-8"
          exit={{ opacity: 0, scale: 0.85, y: 12 }}
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          onClick={scrollToTop}
          transition={{ duration: 0.2, ease: "easeOut" }}
          type="button"
        >
          <FiArrowUp aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
