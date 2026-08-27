import { motion } from "framer-motion";
import { FiCpu, FiPenTool, FiTrendingUp, FiUsers } from "react-icons/fi";
import { SectionHeading } from "../components/sections/SectionHeading";

const leaders = [
  {
    title: "Direktur",
    text: "Mengawal arah bisnis, standar layanan, dan relasi strategis.",
    icon: FiUsers,
  },
  {
    title: "Principal Desain Interior",
    text: "Menerjemahkan kebutuhan pengguna menjadi pengalaman ruang.",
    icon: FiPenTool,
  },
  {
    title: "Principal Estimator",
    text: "Menyusun estimasi biaya dan cakupan pekerjaan secara transparan.",
    icon: FiTrendingUp,
  },
  {
    title: "Principal Teknologi Interior",
    text: "Akhmadi, S.T., M.Ds. memimpin integrasi teknologi dan VR.",
    icon: FiCpu,
  },
];

export default function About() {
  return (
    <section className="px-6 py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <SectionHeading
              kicker="Tentang"
              title="Studio interior dengan presisi desain dan teknologi"
            />
            <p className="max-w-xl text-[var(--text-secondary)]">
              CV. Fafirus Jaya Berkah membantu klien menghubungkan ide desain,
              perhitungan biaya, pekerjaan lapangan, dan presentasi VR dalam
              satu proses yang mudah dipahami.
            </p>
          </motion.div>
          <motion.img
            className="aspect-[4/3] w-full rounded-lg object-cover shadow-[var(--shadow)]"
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85"
            alt="Studio interior"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
          />
        </div>
        <div className="mt-16 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {leaders.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                className="rounded-lg bg-[var(--bg-card)] p-6 shadow-[var(--shadow)]"
                key={item.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
              >
                <Icon className="mb-8 text-2xl text-[var(--accent-2)]" />
                <h3 className="text-lg font-black">{item.title}</h3>
                <p className="mt-3 text-sm text-[var(--text-secondary)]">
                  {item.text}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
