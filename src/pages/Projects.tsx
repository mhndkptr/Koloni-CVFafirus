import { motion } from "framer-motion";
import { SectionHeading } from "../components/sections/SectionHeading";

const projects = [
  ["Interior Kantor Kolaboratif", "Bandung, Jawa Barat", "100 - 200 Million", "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80"],
  ["Retail Kitchen Experience", "Bekasi, Jawa Barat", "Lebih dari 200 Million", "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=80"],
  ["Residential Compact Living", "Tangerang Selatan", "50 - 100 Million", "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80"],
  ["Compact Cafe Interior", "Jakarta Selatan", "Under 50 Million", "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80"],
];

export default function Projects() {
  return (
    <section className="px-6 py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading kicker="Proyek" title="Portofolio berdasarkan range nilai dana" />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {projects.map(([title, address, range, image]) => (
            <motion.article className="overflow-hidden rounded-lg bg-[var(--bg-card)] shadow-[var(--shadow)]" key={title} whileHover={{ y: -8 }}>
              <img className="aspect-[4/3] w-full object-cover" src={image} alt={title} />
              <div className="p-5">
                <span className="text-xs font-black uppercase text-[var(--accent)]">{range}</span>
                <h3 className="mt-3 text-lg font-black">{title}</h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">{address}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
