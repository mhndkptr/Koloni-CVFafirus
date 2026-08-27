import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowRight, FiMenu, FiX } from "react-icons/fi";
import { Link, useLocation } from "react-router-dom";
import logo from "../../assets/logo/logo-fafirus.png";
import { useAuth } from "../../context/AuthContext";
import { ThemeToggle } from "../ui/ThemeToggle";

const navItems = [
  { label: "Beranda", path: "/" },
  { label: "Tentang", path: "/tentang" },
  { label: "Layanan", path: "/layanan" },
  { label: "Proyek", path: "/proyek" },
  { label: "Galeri", path: "/galeri" },
  { label: "Kontak", path: "/kontak" },
  { label: "Konsultasi", path: "/konsultasi" },
];

export function Navbar() {
  const { isLoggedIn } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isDarkHeroTop =
    (location.pathname === "/" || location.pathname === "/tentang") &&
    !scrolled;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 48);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-30 transition-all duration-500 ${
          scrolled
            ? "border-b border-[var(--border)] bg-[var(--bg-primary)]/90 shadow-sm backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 lg:px-8">
          <Link
            className={`inline-flex items-center gap-3 font-extrabold no-underline ${isDarkHeroTop ? "text-white" : "text-[var(--text-primary)]"}`}
            to="/"
          >
            <img
              className="h-11 w-11 rounded-lg object-cover"
              src={logo}
              alt="CV. Fafirus Jaya Berkah"
            />
            <span>CV. Fafirus Jaya Berkah</span>
          </Link>
          <nav className="hidden items-center gap-6 xl:flex">
            {navItems.map((item) => (
              <Link
                className={`text-xs font-bold uppercase no-underline transition hover:text-[var(--accent-2)] ${
                  isDarkHeroTop
                    ? "text-white/75 hover:text-white"
                    : "text-[var(--text-secondary)]"
                }`}
                key={item.path}
                to={item.path}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              className={`hidden items-center gap-2 rounded-lg border px-4 py-2 text-xs font-black uppercase no-underline transition hover:-translate-y-0.5 md:inline-flex ${isDarkHeroTop ? "border-white/25 bg-white/10 text-white backdrop-blur-md" : "border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-primary)]"}`}
              to={isLoggedIn ? "/admin" : "/login"}
            >
              {isLoggedIn ? "Admin" : "Masuk"} <FiArrowRight />
            </Link>
            <button
              className={`grid h-10 w-10 place-items-center rounded-lg border xl:hidden ${isDarkHeroTop ? "border-white/25 bg-white/10 text-white backdrop-blur-md" : "border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-primary)]"}`}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <FiMenu />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-gradient-to-br from-[#0d332d] to-[#0b4960] px-6 py-5 text-white"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: "easeInOut" }}
          >
            <div className="mx-auto flex max-w-7xl items-center justify-between">
              <Link
                className="inline-flex items-center gap-3 font-extrabold text-white no-underline"
                to="/"
                onClick={() => setMenuOpen(false)}
              >
                <img
                  className="h-11 w-11 rounded-lg object-cover"
                  src={logo}
                  alt="CV Fafirus"
                />
                <span>CV Fafirus</span>
              </Link>
              <button
                className="grid h-10 w-10 place-items-center rounded-lg bg-white/10"
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
              >
                <FiX />
              </button>
            </div>
            <nav className="mx-auto mt-16 flex max-w-7xl flex-col">
              {navItems.map((item, index) => (
                <Link
                  className="group flex items-center justify-between border-b border-white/10 py-5 text-white no-underline"
                  key={item.path}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="flex items-center gap-6">
                    <span className="font-mono text-xs text-white/35">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-serif text-5xl font-normal transition group-hover:text-[#8DE08C]">
                      {item.label}
                    </span>
                  </span>
                  <FiArrowRight className="text-white/35 transition group-hover:translate-x-2 group-hover:text-[#8DE08C]" />
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
