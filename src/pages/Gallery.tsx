import { motion } from "framer-motion";
import { SectionHeading } from "../components/sections/SectionHeading";

const items = [
  "https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1617103996702-96ff29b1c467?auto=format&fit=crop&w=1000&q=85",
];

export default function Gallery() {
  return (
    <section className="px-6 py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading kicker="Galeri" title="Cuplikan suasana interior dan VR" />
        <div className="grid gap-4 md:grid-cols-3">
          {items.map((image, index) => (
            <motion.img
              className={`w-full rounded-lg object-cover shadow-[var(--shadow)] ${index === 1 || index === 4 ? "aspect-[3/4]" : "aspect-square"}`}
              key={image}
              src={image}
              alt={`Galeri CV Fafirus ${index + 1}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
