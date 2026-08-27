import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiBox,
  FiCheckCircle,
  FiCpu,
  FiHome,
  FiLayers,
  FiMap,
  FiMonitor,
  FiRefreshCw,
  FiStar,
  FiTool,
  FiUsers,
} from "react-icons/fi";
import { SectionHeading } from "../components/sections/SectionHeading";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1800&q=90",
    label: "Interior Experience",
  },
  {
    image:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1800&q=90",
    label: "Design and Built",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=90",
    label: "VR Presentation",
  },
];

const stats = [
  ["5+", "Tahun pengalaman"],
  ["80+", "Total proyek"],
  ["12+", "Mitra dan kolaborator"],
  ["3", "Lini layanan utama"],
];

const services = [
  { title: "Arsitektur Residensial", icon: FiHome },
  { title: "Desain Interior", icon: FiLayers },
  { title: "Bangunan Komersial", icon: FiTool },
  { title: "Renovasi Bangunan", icon: FiRefreshCw },
  { title: "Perencanaan Lansekap", icon: FiMap },
];

const mainServices = [
  {
    title: "VR App .exe",
    price: "Rp 10.000/m2",
    note: "Minimum Rp 1.000.000",
    icon: FiMonitor,
  },
  {
    title: "VR App .apk",
    price: "Rp 25.000/m2",
    note: "Minimum Rp 2.500.000",
    icon: FiCpu,
  },
  {
    title: "Sewa Meta Quest 3 + operator",
    price: "Rp 450-500 ribu/hari",
    note: "Cocok untuk presentasi dan event",
    icon: FiBox,
  },
  {
    title: "Beli Meta Quest 3 dan 3S",
    price: "Rp 7jt - 11jt",
    note: "Range harga perangkat",
    icon: FiStar,
  },
];

const projects = [
  [
    "Interior Kantor Kolaboratif",
    "Bandung",
    "100 - 200 Million",
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
  ],
  [
    "Retail Kitchen Experience",
    "Bekasi",
    "Lebih dari 200 Million",
    "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=80",
  ],
  [
    "Residential Compact Living",
    "Tangerang Selatan",
    "50 - 100 Million",
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
  ],
];

const partners = [
  "Telkom University",
  "PT. Koloni Arsitektur Indonesia",
  "PT. Dapur Gemilang",
];

const reasons = [
  "Desain, estimasi, dan visualisasi berada dalam satu alur kerja.",
  "Format layanan fleksibel untuk residensial, komersial, renovasi, dan VR.",
  "Presentasi VR membantu klien mengambil keputusan lebih cepat.",
];

const testimonials = [
  [
    "Kolaborasi dengan Fafirus membuat proses review interior jauh lebih jelas.",
    "Raka, Project Owner",
  ],
  [
    "Estimasi dan visualisasi VR membantu tim kami menyamakan persepsi sejak awal.",
    "Maya, Business Owner",
  ],
];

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
      <section className="relative h-screen min-h-[680px] overflow-hidden">
        {slides.map((slide, index) => (
          <motion.div
            key={slide.label}
            className="absolute inset-0"
            initial={false}
            animate={{
              opacity: current === index ? 1 : 0,
              scale: current === index ? 1 : 1.06,
            }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          >
            <img
              className="h-full w-full object-cover"
              src={slide.image}
              alt={slide.label}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-black/10" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
          </motion.div>
        ))}

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-20 text-white lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-5 flex items-center gap-3"
          >
            <span className="h-px w-9 bg-[#8DE08C]" />
            <span className="text-xs font-black uppercase tracking-wide text-white/60">
              CV. FAFIRUS JAYA BERKAH
            </span>
          </motion.div>
          {["Ruang", "yang", "Terukur"].map((line, index) => (
            <div
              className={`overflow-hidden ${index === 1 ? "pl-12 md:pl-24" : ""}`}
              key={line}
            >
              <motion.h1
                className={`font-serif text-6xl font-normal leading-none md:text-8xl lg:text-[10rem] ${index === 1 ? "italic" : ""}`}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 1,
                  delay: index * 0.1,
                  ease: "easeOut",
                }}
              >
                {line}
              </motion.h1>
            </div>
          ))}
          <motion.div
            className="mt-8 flex flex-col gap-7 md:flex-row md:items-end md:gap-16"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
          >
            <p className="max-w-sm text-sm leading-relaxed text-white/65">
              Desain interior, arsitektur, renovasi, lansekap, dan presentasi VR
              untuk membantu klien memahami ruang sebelum proyek berjalan.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                className="inline-flex items-center gap-3 rounded-lg bg-white px-6 py-4 text-xs font-black uppercase text-[#10251f] no-underline transition hover:bg-[#8DE08C]"
                to="/konsultasi"
              >
                Konsultasi <FiArrowRight />
              </Link>
              <Link
                className="inline-flex items-center gap-3 rounded-lg border border-white/40 px-6 py-4 text-xs font-black uppercase text-white no-underline transition hover:bg-white hover:text-[#10251f]"
                to="/proyek"
              >
                Lihat Proyek
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 right-6 z-10 flex flex-col items-end gap-3 text-white lg:right-8">
          <p className="font-mono text-xs text-white/50">
            {slides[current].label}
          </p>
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

      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeading
            kicker="Tentang Fafirus"
            title="Studio desain yang menyatukan ruang, biaya, dan teknologi"
          />
          <div>
            <p className="text-lg leading-relaxed text-[var(--text-secondary)]">
              CV Fafirus membantu pemilik rumah, bisnis, dan institusi merancang
              ruang yang fungsional, terukur, dan mudah divisualisasikan. Kami
              menggabungkan desain interior, arsitektur, estimasi, serta
              presentasi VR agar keputusan proyek lebih matang sejak awal.
            </p>
            <Link
              className="mt-6 inline-flex items-center gap-3 rounded-lg bg-gradient-to-br from-[#377E36] to-[#146A87] px-5 py-3 text-sm font-black uppercase text-white no-underline"
              to="/tentang"
            >
              Detail Tentang Kami <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-[#153a32] to-[#0d4f68] px-6 py-14 text-white lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-4">
          {stats.map(([number, label]) => (
            <motion.div
              className="rounded-lg bg-white/10 p-6 text-center"
              key={label}
              whileHover={{ y: -4 }}
            >
              <p className="font-serif text-5xl">{number}</p>
              <p className="mt-2 text-xs font-black uppercase text-white/55">
                {label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            kicker="Layanan Kami"
            title="Lima layanan yang ditawarkan"
          />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {services.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  className="rounded-lg bg-[var(--bg-card)] p-6 shadow-[var(--shadow)]"
                  key={item.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Icon className="mb-10 text-3xl text-[var(--accent)]" />
                  <h3 className="text-lg font-black">{item.title}</h3>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            kicker="Layanan Utama"
            title="Harga layanan utama VR"
          />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {mainServices.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  className="rounded-lg bg-[var(--bg-card)] p-6 shadow-[var(--shadow)]"
                  key={item.title}
                  whileHover={{ y: -8 }}
                >
                  <Icon className="mb-8 text-3xl text-[var(--accent-2)]" />
                  <span className="text-xs font-black uppercase text-[var(--accent)]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-3 text-lg font-black">{item.title}</h3>
                  <p className="mt-5 text-2xl font-black text-[var(--text-primary)]">
                    {item.price}
                  </p>
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">
                    {item.note}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            kicker="Proyek Pilihan"
            title="Beberapa pekerjaan pilihan kami"
          />
          <div className="grid gap-4 md:grid-cols-3">
            {projects.map(([title, address, range, image]) => (
              <motion.article
                className="overflow-hidden rounded-lg bg-[var(--bg-card)] shadow-[var(--shadow)]"
                key={title}
                whileHover={{ y: -8 }}
              >
                <img
                  className="aspect-[4/3] w-full object-cover"
                  src={image}
                  alt={title}
                />
                <div className="p-5">
                  <span className="text-xs font-black uppercase text-[var(--accent)]">
                    {range}
                  </span>
                  <h3 className="mt-3 text-lg font-black">{title}</h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {address}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            kicker="Mitra Resmi"
            title="Kolaborasi yang memperluas dampak"
          />
          <div className="grid gap-4 md:grid-cols-3">
            {partners.map((item) => (
              <motion.div
                className="grid min-h-32 place-items-center rounded-lg border border-[var(--border)] bg-[var(--bg-card)] p-6 text-center text-lg font-black shadow-[var(--shadow)]"
                key={item}
                whileHover={{ scale: 1.02 }}
              >
                {item}
              </motion.div>
            ))}
          </div>
          <div className="mt-5 rounded-lg bg-gradient-to-br from-[#377E36] to-[#146A87] p-8 text-white">
            <h3 className="text-2xl font-black">
              Tertarik menjadi mitra kami selanjutnya?
            </h3>
            <Link
              className="mt-5 inline-flex items-center gap-3 rounded-lg bg-white px-5 py-3 text-sm font-black uppercase text-[#10251f] no-underline"
              to="/kontak"
            >
              Hubungi Kami <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            kicker="Mengapa Fafirus"
            title="Lebih jelas sejak brief pertama"
          />
          <div className="grid gap-4">
            {reasons.map((item) => (
              <div
                className="flex gap-4 rounded-lg bg-[var(--bg-card)] p-5 shadow-[var(--shadow)]"
                key={item}
              >
                <FiCheckCircle className="mt-1 shrink-0 text-xl text-[var(--accent)]" />
                <p className="m-0 text-[var(--text-secondary)]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading kicker="Testimoni" title="Apa kata mereka" />
          <div className="grid gap-4 md:grid-cols-2">
            {testimonials.map(([quote, name]) => (
              <article
                className="rounded-lg bg-[var(--bg-card)] p-7 shadow-[var(--shadow)]"
                key={name}
              >
                <FiUsers className="mb-8 text-3xl text-[var(--accent-2)]" />
                <p className="text-xl leading-relaxed text-[var(--text-primary)]">
                  "{quote}"
                </p>
                <p className="mt-6 text-sm font-black uppercase text-[var(--text-muted)]">
                  {name}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-lg bg-gradient-to-br from-[#153a32] to-[#0d4f68] p-8 text-white md:p-12">
          <p className="text-xs font-black uppercase text-white/55">
            Mulai Bersama Kami
          </p>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl leading-none md:text-6xl">
            Siap membuat ruang yang lebih terukur?
          </h2>
          <Link
            className="mt-8 inline-flex items-center gap-3 rounded-lg bg-white px-6 py-4 text-xs font-black uppercase text-[#10251f] no-underline transition hover:bg-[#8DE08C]"
            to="/konsultasi"
          >
            Jadwalkan Konsultasi <FiArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
