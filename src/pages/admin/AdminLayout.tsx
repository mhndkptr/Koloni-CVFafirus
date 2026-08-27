import { Link, Outlet, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "../../assets/logo/logo-fafirus.png";
import { useAuth } from "../../context/AuthContext";
import { ThemeToggle } from "../../components/ui/ThemeToggle";

export default function AdminLayout() {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  return (
    <main className="grid min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] lg:grid-cols-[260px_1fr]">
      <aside className="flex flex-col gap-2 bg-gradient-to-b from-[#0d332d] to-[#0b4960] p-5 text-white">
        <Link
          className="mb-5 inline-flex items-center gap-3 font-extrabold text-white no-underline"
          to="/"
        >
          <img
            className="h-11 w-11 rounded-lg object-cover"
            src={logo}
            alt="CV Fafirus"
          />
          <span>CV Fafirus</span>
        </Link>
        {["Dashboard", "Portofolio", "Kalkulator", "Mitra", "Settings"].map(
          (item) => (
            <button
              className="rounded-lg bg-white/10 px-4 py-3 text-left font-bold text-white transition hover:bg-white/15"
              key={item}
            >
              {item}
            </button>
          ),
        )}
        <button
          className="rounded-lg bg-white/10 px-4 py-3 text-left font-bold text-white transition hover:bg-white/15"
          onClick={() => navigate("/")}
        >
          Lihat Website
        </button>
        <button
          className="rounded-lg bg-white/10 px-4 py-3 text-left font-bold text-white transition hover:bg-white/15"
          onClick={() => {
            logout();
            navigate("/");
          }}
        >
          Keluar
        </button>
      </aside>
      <section className="px-6 py-7 lg:px-8">
        <header className="mx-auto mb-6 flex max-w-7xl items-center justify-between gap-4">
          <div>
            <span className="text-xs font-black uppercase text-[var(--accent-2)]">
              Admin Panel
            </span>
            <h1 className="mt-1 text-2xl font-black">
              Halo, {user?.name || "Admin CV Fafirus"}
            </h1>
          </div>
          <ThemeToggle />
        </header>
        <motion.div
          className="mx-auto max-w-7xl"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Outlet />
        </motion.div>
      </section>
    </main>
  );
}
