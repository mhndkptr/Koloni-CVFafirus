import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1800&q=90",
    label: "Interior Experience",
  },
  {
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1800&q=90",
    label: "Design and Built",
  },
  {
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=90",
    label: "VR Presentation",
  },
];

const highlights = ["Desain Interior", "Design and Built", "VR Interior", "Estimasi Proyek"];

export default function Home() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrent((value) => (value + 1) % slides.length);
    }, 5200);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <>
      <section className="relative h-screen min-h-[640px] overflow-hidden">
        {slides.map((slide, index) => (
          <motion.div
            key={slide.label}
            className="absolute inset-0"
            initial={false}
            animate={{ opacity: current === index ? 1 : 0, scale: current === index ? 1 : 1.06 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          >
            <img className="h-full w-full object-cover" src={slide.image} alt={slide.label} />
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-black/10" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
          </motion.div>
        ))}

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-20 text-white lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="mb-5 flex items-center gap-3">
            <span className="h-px w-9 bg-[#8DE08C]" />
            <span className="text-xs font-black uppercase tracking-wide text-white/60">CV Fafirus Interior Technology</span>
          </motion.div>

          {["Ruang", "yang", "Terukur"].map((line, index) => (
            <div className={`overflow-hidden ${index === 1 ? "pl-12 md:pl-24" : ""}`} key={line}>
              <motion.h1
                className={`font-serif text-6xl font-normal leading-none md:text-8xl lg:text-[10rem] ${index === 1 ? "italic" : ""}`}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: index * 0.1, ease: "easeOut" }}
              >
                {line}
              </motion.h1>
            </div>
          ))}

          <motion.div className="mt-8 flex flex-col gap-7 md:flex-row md:items-end md:gap-16" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.6 }}>
            <p className="max-w-sm text-sm leading-relaxed text-white/65">
              Desain interior, design and built, dan presentasi VR untuk membantu klien memahami ruang sebelum proyek berjalan.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link className="inline-flex items-center gap-3 rounded-lg bg-white px-6 py-4 text-xs font-black uppercase text-[#10251f] no-underline transition hover:bg-[#8DE08C]" to="/proyek">
                Lihat Proyek <FiArrowRight />
              </Link>
              <Link className="inline-flex items-center gap-3 rounded-lg border border-white/40 px-6 py-4 text-xs font-black uppercase text-white no-underline transition hover:bg-white hover:text-[#10251f]" to="/layanan">
                Layanan Kami
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 right-6 z-10 flex flex-col items-end gap-3 text-white lg:right-8">
          <p className="font-mono text-xs text-white/50">{slides[current].label}</p>
          <div className="flex gap-2">
            {slides.map((slide, index) => (
              <button
                key={slide.label}
                className={`h-0.5 transition-all ${current === index ? "w-10 bg-[#8DE08C]" : "w-4 bg-white/35"}`}
                type="button"
                onClick={() => setCurrent(index)}
                aria-label={`Slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-[#153a32] to-[#0d4f68] px-6 py-7 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-4">
          {highlights.map((item) => (
            <motion.div className="rounded-lg bg-white/10 px-5 py-5 text-sm font-black uppercase text-white" key={item} whileHover={{ y: -4 }}>
              {item}
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
