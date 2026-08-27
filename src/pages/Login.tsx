import { useState } from "react";
import type { FormEvent } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo/logo-fafirus.png";
import { useAuth } from "../context/AuthContext";
import { ThemeToggle } from "../components/ui/ThemeToggle";

export default function Login() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { login, register } = useAuth();

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") || "");
    const password = String(data.get("password") || "");
    const name = String(data.get("name") || "Admin CV Fafirus");

    if (mode === "register") await register({ name, email, password });
    else await login(email, password, name);
    navigate("/admin");
  };

  return (
    <main className="grid min-h-screen place-items-center bg-[linear-gradient(rgba(8,24,21,0.76),rgba(10,54,70,0.72)),url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1700&q=80')] bg-cover bg-center px-6 py-10">
      <div className="pointer-events-none fixed left-6 right-6 top-6 flex justify-between">
        <Link
          className="pointer-events-auto rounded-lg bg-[var(--bg-card)] px-4 py-2 font-bold text-[var(--text-primary)] no-underline"
          to="/"
        >
          Kembali
        </Link>
        <ThemeToggle />
      </div>
      <motion.form
        className="w-full max-w-md rounded-lg bg-[var(--bg-card)] p-7 shadow-[var(--shadow)]"
        onSubmit={submit}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <img
          className="h-14 w-14 rounded-lg object-cover"
          src={logo}
          alt="CV Fafirus"
        />
        <h1 className="mt-5 font-serif text-4xl font-normal text-[var(--text-primary)]">
          {mode === "login" ? "Masuk Admin" : "Daftar Akun"}
        </h1>
        <p className="mt-2 text-[var(--text-secondary)]">
          Akses panel untuk memantau portofolio, lead konsultasi, estimasi VR,
          dan mitra.
        </p>
        <div className="my-5 grid grid-cols-2 gap-2 rounded-lg bg-[var(--bg-elevated)] p-1.5">
          <button
            className={`min-h-11 rounded-lg font-extrabold ${mode === "login" ? "bg-gradient-to-br from-[#377E36] to-[#146A87] text-white" : "text-[var(--text-secondary)]"}`}
            type="button"
            onClick={() => setMode("login")}
          >
            Login
          </button>
          <button
            className={`min-h-11 rounded-lg font-extrabold ${mode === "register" ? "bg-gradient-to-br from-[#377E36] to-[#146A87] text-white" : "text-[var(--text-secondary)]"}`}
            type="button"
            onClick={() => setMode("register")}
          >
            Register
          </button>
        </div>
        {mode === "register" && (
          <input
            className="mt-3 w-full rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-[var(--text-primary)] outline-none"
            name="name"
            placeholder="Nama lengkap"
          />
        )}
        <input
          className="mt-3 w-full rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-[var(--text-primary)] outline-none"
          name="email"
          type="email"
          placeholder="Email"
          required
        />
        <div className="relative">
          <input
            className="mt-3 w-full rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 pr-20 text-[var(--text-primary)] outline-none"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            required
          />
          <button
            className="absolute right-2 top-5 rounded-lg bg-[var(--bg-secondary)] px-3 py-1.5 text-sm font-bold text-[var(--text-primary)]"
            type="button"
            onClick={() => setShowPassword((value) => !value)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
        <button
          className="mt-5 w-full rounded-lg bg-gradient-to-br from-[#377E36] to-[#146A87] px-5 py-3 font-extrabold text-white transition hover:-translate-y-0.5"
          type="submit"
        >
          {mode === "login" ? "Masuk Dashboard" : "Buat Akun"}
        </button>
      </motion.form>
    </main>
  );
}
