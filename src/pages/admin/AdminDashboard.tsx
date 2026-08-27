import { motion } from "framer-motion";

const portfolios = [
  ["Interior Kantor Kolaboratif", "100 - 200 Million"],
  ["Retail Kitchen Experience", "Lebih dari 200 Million"],
  ["Residential Compact Living", "50 - 100 Million"],
];

export default function AdminDashboard() {
  const stats = [
    ["Lead Konsultasi", "24", "+18%"],
    ["Estimasi VR", "11", "+7%"],
    ["Portofolio Aktif", "8", "+3%"],
    ["Mitra Resmi", "3", "stabil"],
  ];

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map(([label, value, change]) => (
          <motion.article className="rounded-lg bg-[var(--bg-card)] p-5 shadow-[var(--shadow)]" key={label} whileHover={{ y: -4 }}>
            <span className="text-sm text-[var(--text-muted)]">{label}</span>
            <strong className="my-2 block text-4xl font-black">{value}</strong>
            <small className="text-[var(--text-muted)]">{change}</small>
          </motion.article>
        ))}
      </div>
      <div className="mt-5 grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <article className="rounded-lg bg-[var(--bg-card)] p-6 shadow-[var(--shadow)]">
          <h2 className="mb-2 text-xl font-black">Pipeline Pekerjaan</h2>
          {portfolios.map(([title, range]) => (
            <div className="flex justify-between gap-4 border-t border-[var(--border)] py-4" key={title}>
              <span>{title}</span>
              <strong>{range}</strong>
            </div>
          ))}
        </article>
        <article className="rounded-lg bg-[var(--bg-card)] p-6 shadow-[var(--shadow)]">
          <h2 className="mb-2 text-xl font-black">Catatan Harga</h2>
          {["VR App .exe Rp 10.000/m2", "VR App .apk Rp 25.000/m2", "Meta Quest 3 + operator Rp 450-500 ribu/hari"].map((item) => (
            <div className="border-t border-[var(--border)] py-4" key={item}><span>{item}</span></div>
          ))}
        </article>
      </div>
    </>
  );
}
