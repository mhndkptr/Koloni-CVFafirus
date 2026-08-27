import { motion } from "framer-motion";
import { FiBox, FiMonitor, FiTool } from "react-icons/fi";
import { PriceCalculator } from "../components/sections/PriceCalculator";
import { SectionHeading } from "../components/sections/SectionHeading";

const services = [
  { title: "Proses Kerja Desain Interior", icon: FiMonitor },
  { title: "Proses Kerja Desain dan Built Bangunan", icon: FiTool },
  { title: "Proses Kerja Layanan Presentasi VR Interior", icon: FiBox },
];

export default function Services() {
  return (
    <>
      <section className="px-6 py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading kicker="Layanan" title="Dari konsep ruang sampai presentasi VR" />
          <div className="grid gap-4 md:grid-cols-3">
            {services.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article className="min-h-64 rounded-lg bg-[var(--bg-card)] p-7 shadow-[var(--shadow)]" key={item.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
                  <Icon className="text-3xl text-[var(--accent)]" />
                  <h3 className="mt-10 text-xl font-black">{item.title}</h3>
                  <p className="mt-3 text-[var(--text-secondary)]">Brief, konsep, estimasi, produksi, review, dan finalisasi disusun sebagai alur kerja yang jelas.</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
      <PriceCalculator />
    </>
  );
}
