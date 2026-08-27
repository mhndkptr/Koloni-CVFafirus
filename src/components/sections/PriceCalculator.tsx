import { useMemo, useState } from "react";
import { motion } from "framer-motion";

const money = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

export function PriceCalculator() {
  const [tab, setTab] = useState<"exe" | "apk" | "quest">("exe");
  const [area, setArea] = useState(120);
  const [days, setDays] = useState(3);

  const result = useMemo(() => {
    if (tab === "exe") return Math.max(area * 10000, 1000000);
    if (tab === "apk") return Math.max(area * 25000, 2500000);
    return days * 475000;
  }, [area, days, tab]);

  return (
    <section className="bg-gradient-to-br from-[#0d332d] to-[#0b4960] px-6 py-20 text-white lg:px-8" id="kalkulator">
      <div className="mx-auto max-w-7xl">
      <div className="mb-8 max-w-3xl">
        <span className="text-xs font-black uppercase text-[#74C7E4]">Transparent Pricing</span>
        <h2 className="mt-2 font-serif text-4xl font-normal leading-none text-white md:text-6xl">Kalkulator estimasi VR Interior</h2>
      </div>
      <motion.div
        className="grid max-w-5xl gap-6 rounded-lg bg-[var(--bg-card)] p-6 text-[var(--text-primary)] shadow-[var(--shadow)]"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="grid gap-2 rounded-lg bg-[var(--bg-elevated)] p-1.5 md:grid-cols-3">
          {[
            ["exe", "VR App .exe"],
            ["apk", "VR App .apk"],
            ["quest", "Sewa Meta Quest 3"],
          ].map(([id, label]) => (
            <button
              key={id}
              className={`min-h-11 rounded-lg px-4 text-sm font-extrabold transition ${tab === id ? "bg-gradient-to-br from-[#377E36] to-[#146A87] text-white" : "text-[var(--text-secondary)] hover:bg-[var(--bg-card)]"}`}
              onClick={() => setTab(id as typeof tab)}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === "quest" ? (
          <Control label="Durasi Sewa" value={days} suffix="hari" min={1} max={30} onChange={setDays} />
        ) : (
          <Control label="Luas Proyek" value={area} suffix="m2" min={20} max={1000} onChange={setArea} />
        )}

        <div className="rounded-lg bg-gradient-to-br from-[#123d35] to-[#0d4f68] p-5 text-white">
          <span className="text-sm text-white/65">Estimasi</span>
          <strong className="mt-1 block text-4xl font-black text-[#90dfb0] md:text-5xl">{money(result)}</strong>
          <p className="mt-3 text-white/70">
            {tab === "exe" && "Rp 10.000/m2 dengan minimum Rp 1.000.000."}
            {tab === "apk" && "Rp 25.000/m2 dengan minimum Rp 2.500.000."}
            {tab === "quest" && "Range operator dan Meta Quest 3 dihitung rata-rata Rp 475.000/hari."}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <span className="rounded-lg bg-[var(--bg-elevated)] px-4 py-3 text-sm font-bold text-[var(--text-secondary)]">Beli Meta Quest 3 dan 3S: range Rp 7jt - 11jt</span>
          <span className="rounded-lg bg-[var(--bg-elevated)] px-4 py-3 text-sm font-bold text-[var(--text-secondary)]">Sewa Meta Quest 3 + operator: range Rp 450-500 ribu/hari</span>
        </div>
      </motion.div>
      </div>
    </section>
  );
}

function Control({
  label,
  value,
  suffix,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  suffix: string;
  min: number;
  max: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="grid gap-3 font-extrabold">
      <span>{label}</span>
      <div className="grid items-center gap-4 md:grid-cols-[1fr_96px]">
        <input className="w-full accent-[#377E36]" type="range" min={min} max={max} value={value} onChange={(event) => onChange(Number(event.target.value))} />
        <output className="rounded-lg bg-gradient-to-br from-[#123d35] to-[#0d4f68] px-3 py-2 text-center text-white">{value} {suffix}</output>
      </div>
    </label>
  );
}
