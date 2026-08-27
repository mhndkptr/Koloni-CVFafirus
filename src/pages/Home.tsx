import { useEffect, useRef, useState } from "react";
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
  FiUser,
  FiVolume2,
  FiVolumeX,
} from "react-icons/fi";
import { SectionHeading } from "../components/sections/SectionHeading";
import dapurGemilangVideo from "../assets/videos/portofolio-dapurGemilang.mp4";
import telkomUniversityLogo from "../assets/logo/logo-telu.png";
import koloniArsitekturLogo from "../assets/logo/logo-koloniArsitektur.png";
import dapurGemilangLogo from "../assets/logo/logo-dapurGemilang.png";

const stats = [
  ["3+", "Tahun pengalaman"],
  ["80+", "Total proyek"],
  ["12+", "Mitra dan kolaborator"],
  ["3", "Lini layanan utama"],
];

const heroVisuals = [
  "https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85",
];

const services = [
  {
    title: "Arsitektur Residensial",
    description:
      "Perencanaan hunian yang nyaman, fungsional, dan sesuai karakter keluarga.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85",
    icon: FiHome,
  },
  {
    title: "Desain Interior",
    description:
      "Konsep ruang, material, pencahayaan, dan furnitur untuk pengalaman interior yang matang.",
    image:
      "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=85",
    icon: FiLayers,
  },
  {
    title: "Bangunan Komersial",
    description:
      "Rancangan ruang usaha yang membantu operasional, brand, dan pengalaman pelanggan.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85",
    icon: FiTool,
  },
  {
    title: "Renovasi Bangunan",
    description:
      "Transformasi ruang lama menjadi lebih efisien, segar, dan siap digunakan kembali.",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=85",
    icon: FiRefreshCw,
  },
  {
    title: "Perencanaan Lansekap",
    description:
      "Pengolahan area luar agar bangunan, vegetasi, dan aktivitas terasa menyatu.",
    image:
      "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=900&q=85",
    icon: FiMap,
  },
];

const mainServices = [
  {
    title: "VR App .EXE",
    price: "Rp 10.000/m2",
    note: "Minimum Rp 1.000.000",
    description:
      "Aplikasi VR untuk PC/Laptop. Jalankan via Oculus Link, full immersive walkthrough tanpa batas.",
    features: [
      "Scene VR full immersive",
      "Navigasi teleport & joystick",
      "Lighting & shadow realistis",
      "File .exe final + installer",
      "1x revisi minor",
    ],
    icon: FiMonitor,
  },
  {
    title: "VR App .APK",
    price: "Rp 25.000/m2",
    note: "Minimum Rp 2.500.000",
    description:
      "Aplikasi VR untuk Oculus Quest 2 & Quest 3. Wireless, standalone, instalasi mudah.",
    features: [
      "Scene VR wireless standalone",
      "Instalasi via SideQuest",
      "Kompatibel Quest 2 & Quest 3",
      "File .apk final",
      "1x revisi minor",
    ],
    icon: FiCpu,
  },
  {
    title: "Sewa Oculus",
    price: "Rp 450-500 ribu/hari",
    note: "Quest 2 atau Quest 3 + operator",
    description:
      "Sewa Quest 2 atau Quest 3 untuk presentasi klien, pameran properti, atau event.",
    features: [
      "Unit Oculus resmi bergaransi",
      "Sudah terinstal aplikasi VR",
      "Panduan pemakaian & setup",
      "Pengiriman gratis Jabodetabek",
      "Support teknis selama sewa",
    ],
    icon: FiBox,
  },
  {
    title: "Beli Oculus",
    price: "Rp 7jt - 11jt",
    note: "Quest 2 atau Quest 3 baru resmi",
    description:
      "Unit Quest 2 atau Quest 3 baru resmi. Garansi distributor. Gratis ongkir seluruh Indonesia.",
    features: [
      "Unit baru resmi bergaransi",
      "Quest 2 atau Quest 3",
      "Gratis ongkir seluruh Indonesia",
      "Setup & instalasi aplikasi VR",
      "Panduan penggunaan lengkap",
    ],
    icon: FiStar,
  },
];

const projects = [
  {
    client: "PT. Koloni Tri Arsitama",
    title: "Immersive Workspace Journey",
    description:
      "Simulasi VR interior ruang kerja yang membantu tim mengeksplorasi tata ruang, material, dan suasana pencahayaan sebelum tahap pembangunan.",
    video: "https://storage.googleapis.com/coverr-main/mp4/Mt_Baker.mp4",
  },
  {
    client: "PT. Dapur Gemilang",
    title: "VR Kitchen Experience",
    description:
      "Pengalaman virtual interaktif untuk meninjau alur kerja dapur, komposisi furnitur, dan detail ruang secara imersif sebelum direalisasikan.",
    video: dapurGemilangVideo,
  },
];

function ProjectVideoCard({ project }: { project: (typeof projects)[number] }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hideVolumeTimer = useRef<number | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [volume, setVolume] = useState(0.5);
  const [showVolume, setShowVolume] = useState(false);

  const showVolumeControl = () => {
    if (hideVolumeTimer.current !== null) {
      window.clearTimeout(hideVolumeTimer.current);
    }
    setShowVolume(true);
  };

  const scheduleVolumeHide = () => {
    hideVolumeTimer.current = window.setTimeout(() => {
      setShowVolume(false);
    }, 500);
  };

  useEffect(() => {
    return () => {
      if (hideVolumeTimer.current !== null) {
        window.clearTimeout(hideVolumeTimer.current);
      }
    };
  }, []);

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) videoRef.current.muted = nextMuted;
  };

  const changeVolume = (value: number) => {
    setVolume(value);
    if (videoRef.current) videoRef.current.volume = value;
  };

  return (
    <motion.article
      className="group overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg-card)] shadow-[var(--shadow)]"
      whileHover={{ y: -8 }}
    >
      <div className="relative aspect-video overflow-hidden bg-black">
        <video
          ref={videoRef}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          src={project.video}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="metadata"
          onLoadedMetadata={(event) => {
            event.currentTarget.volume = volume;
          }}
        />
        <div
          className="absolute bottom-4 right-4 flex flex-col items-center text-white"
          onMouseEnter={showVolumeControl}
          onMouseLeave={scheduleVolumeHide}
          onFocus={showVolumeControl}
          onBlur={scheduleVolumeHide}
        >
          <div
            className={`absolute bottom-12 flex flex-col items-center gap-3 rounded-lg border border-white/20 bg-black/65 px-3 py-3 shadow-xl backdrop-blur-md transition duration-200 ${
              showVolume
                ? "pointer-events-auto translate-y-0 opacity-100"
                : "pointer-events-none translate-y-2 opacity-0"
            }`}
          >
            <span className="text-xs font-bold tabular-nums">
              {Math.round(volume * 100)}%
            </span>
            <input
              className="h-24 w-4 cursor-pointer accent-[#58a957] [direction:rtl] [writing-mode:vertical-lr]"
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(event) => changeVolume(Number(event.target.value))}
              aria-label={`Volume video ${project.title}`}
            />
          </div>
          <button
            type="button"
            className="grid size-10 shrink-0 place-items-center rounded-full border border-white/30 bg-black/55 text-lg shadow-lg backdrop-blur-md transition hover:bg-white hover:text-[#10251f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            onClick={toggleMute}
            aria-label={isMuted ? "Nyalakan suara" : "Matikan suara"}
            title={isMuted ? "Nyalakan suara" : "Matikan suara"}
          >
            {isMuted ? <FiVolumeX /> : <FiVolume2 />}
          </button>
        </div>
      </div>
      <div className="p-6">
        <span className="text-xs font-black uppercase text-[var(--accent)]">
          VR Interior Pada {project.client}
        </span>
        <h3 className="mt-3 text-xl font-black">{project.title}</h3>
        <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
          {project.description}
        </p>
      </div>
    </motion.article>
  );
}

const partners = [
  {
    name: "Telkom University",
    logo: telkomUniversityLogo,
    logoClassName: "max-h-16 w-[92%] group-hover:scale-105",
    collaboration: "Mitra pendidikan dan inovasi",
  },
  {
    name: "PT. Koloni Arsitektur Indonesia",
    logo: koloniArsitekturLogo,
    logoClassName: "h-36 w-36 scale-125 group-hover:scale-[1.3]",
    collaboration: "Mitra arsitektur dan perencanaan",
  },
  {
    name: "PT. Dapur Gemilang",
    logo: dapurGemilangLogo,
    logoClassName: "h-32 w-32 group-hover:scale-105",
    collaboration: "Mitra interior dan kitchen experience",
  },
];

const reasons = [
  "Desain, estimasi, dan visualisasi berada dalam satu alur kerja.",
  "Format layanan fleksibel untuk residensial, komersial, renovasi, dan VR.",
  "Presentasi VR membantu klien mengambil keputusan lebih cepat.",
];

const testimonials = [
  {
    quote:
      "Kolaborasi dengan Fafirus membuat proses review interior jauh lebih jelas.",
    name: "Raka",
    role: "Project Owner",
  },
  {
    quote:
      "Estimasi dan visualisasi VR membantu tim kami menyamakan persepsi sejak awal.",
    name: "Maya",
    role: "Business Owner",
  },
];

export default function Home() {
  const [activeVisual, setActiveVisual] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveVisual((current) => (current + 1) % heroVisuals.length);
    }, 4200);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <>
      <section className="relative min-h-screen overflow-hidden bg-[#061211] px-6 pt-28 text-white lg:px-8">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(88,184,93,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(67,166,198,0.08)_1px,transparent_1px)] bg-[size:64px_64px]" />
        <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(55,126,54,0.22),transparent_34%,rgba(20,106,135,0.2)_68%,transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#061211] to-transparent" />

        <div className="relative z-10 mx-auto grid min-h-[calc(100vh-8rem)] max-w-7xl gap-12 pb-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-xl"
            >
              <span className="h-2 w-2 rounded-full bg-[#8DE08C] shadow-[0_0_18px_rgba(141,224,140,0.8)]" />
              <span className="text-xs font-black uppercase tracking-wide text-white/65">
                CV. FAFIRUS JAYA BERKAH
              </span>
            </motion.div>

            <motion.h1
              className="max-w-4xl font-serif text-5xl font-normal leading-[0.96] md:text-7xl lg:text-8xl"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: "easeOut" }}
            >
              Interior presisi untuk ruang masa depan.
            </motion.h1>

            <motion.p
              className="mt-7 max-w-xl text-base leading-relaxed text-white/66 md:text-lg"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.25 }}
            >
              Kami menggabungkan arsitektur, desain interior, estimasi, dan
              presentasi VR agar konsep ruang dapat dilihat, dihitung, dan
              disepakati lebih cepat.
            </motion.p>

            <motion.div
              className="mt-9 flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38 }}
            >
              <Link
                className="inline-flex items-center gap-3 rounded-lg bg-gradient-to-br from-[#377E36] to-[#146A87] px-6 py-4 text-xs font-black uppercase text-white no-underline shadow-[0_18px_50px_rgba(20,106,135,0.28)] transition hover:-translate-y-0.5"
                to="/konsultasi"
              >
                Mulai Konsultasi <FiArrowRight />
              </Link>
              <Link
                className="inline-flex items-center gap-3 rounded-lg border border-white/15 bg-white/5 px-6 py-4 text-xs font-black uppercase text-white no-underline backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-white hover:text-[#10251f]"
                to="/layanan"
              >
                Jelajahi Layanan
              </Link>
            </motion.div>

            <motion.div
              className="mt-10 grid max-w-xl grid-cols-3 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              {[
                ["80+", "Proyek"],
                ["VR", "Ready"],
                ["5", "Layanan"],
              ].map(([value, label]) => (
                <div className="bg-[#061211]/70 p-4" key={label}>
                  <p className="m-0 font-serif text-3xl text-[#8DE08C]">
                    {value}
                  </p>
                  <p className="m-0 mt-1 text-xs font-black uppercase text-white/45">
                    {label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            className="relative min-h-[520px]"
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: "easeOut" }}
          >
            <div className="absolute inset-x-8 top-10 h-[420px] rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl" />
            <div className="absolute right-0 top-0 h-[460px] w-[82%] overflow-hidden rounded-[28px] shadow-2xl">
              {heroVisuals.map((image, index) => (
                <motion.img
                  className="absolute inset-0 h-full w-full object-cover"
                  key={image}
                  src={image}
                  alt={`Interior futuristik CV Fafirus ${index + 1}`}
                  initial={false}
                  animate={{
                    opacity: activeVisual === index ? 1 : 0,
                    scale: activeVisual === index ? 1 : 1.08,
                    y: activeVisual === index ? [0, -10, 0] : 0,
                  }}
                  transition={{
                    opacity: { duration: 0.9, ease: "easeInOut" },
                    scale: { duration: 1.2, ease: "easeInOut" },
                    y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                  }}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-[#061211]/45 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 flex gap-2">
                {heroVisuals.map((image, index) => (
                  <button
                    className={`h-1 rounded-full transition-all ${activeVisual === index ? "w-10 bg-[#8DE08C]" : "w-4 bg-white/35"}`}
                    key={image}
                    type="button"
                    onClick={() => setActiveVisual(index)}
                    aria-label={`Hero visual ${index + 1}`}
                  />
                ))}
              </div>
            </div>
            <div className="hidden">
              <FiMonitor className="mb-6 text-3xl text-[#43A6C6]" />
              <p className="text-xs font-black uppercase text-white/45">
                VR Preview
              </p>
              <p className="mt-2 text-2xl font-black text-white">
                360° Interior
              </p>
              <p className="mt-2 text-sm text-white/55">
                Simulasi ruang sebelum produksi.
              </p>
            </div>
            <div className="absolute bottom-12 right-8 w-64 rounded-2xl border border-white/12 bg-white/10 p-5 shadow-2xl backdrop-blur-xl">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs font-black uppercase text-white/45">
                  Estimate Engine
                </span>
                <FiCpu className="text-[#8DE08C]" />
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#8DE08C] to-[#43A6C6]"
                  initial={{ width: "24%" }}
                  animate={{ width: "82%" }}
                  transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
                />
              </div>
              <p className="mt-4 text-sm text-white/65">
                Biaya, luas, dan output VR dalam satu alur.
              </p>
            </div>
            <div className="absolute bottom-4 left-16 flex items-center gap-3 rounded-full border border-white/10 bg-[#081a18]/70 px-4 py-3 text-sm text-white/70 backdrop-blur-xl">
              <span className="h-2 w-2 rounded-full bg-[#8DE08C]" />
              Design system active
            </div>
          </motion.div>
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
              CV. Fafirus Jaya Berkah membantu pemilik rumah, bisnis, dan
              institusi merancang ruang yang fungsional, terukur, dan mudah
              divisualisasikan. Kami menggabungkan desain interior, arsitektur,
              estimasi, serta presentasi VR agar keputusan proyek lebih matang
              sejak awal.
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
            title="Kategori layanan yang ditawarkan"
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {services.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  className="group overflow-hidden rounded-lg bg-[var(--bg-card)] shadow-[var(--shadow)]"
                  key={item.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -8 }}
                >
                  <div className="relative overflow-hidden">
                    <img
                      className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
                      src={item.image}
                      alt={`Contoh output ${item.title}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061211]/55 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 grid h-10 w-10 place-items-center rounded-lg bg-white/90 text-[#146A87] shadow-lg">
                      <Icon />
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-black text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
          <motion.div
            className="mt-6 grid gap-6 rounded-lg border border-[var(--border)] bg-gradient-to-br from-[#377E36] to-[#146A87] p-7 text-white md:grid-cols-[1fr_auto] md:items-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <p className="m-0 text-xs font-black uppercase text-white/55">
                Kebutuhan Khusus
              </p>
              <h3 className="mt-2 text-2xl font-black">
                Punya scope berbeda atau ingin negosiasi paket layanan?
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/72">
                Kami bisa menyesuaikan lingkup pekerjaan, tahapan pembayaran,
                output desain, kebutuhan VR, dan durasi pekerjaan sesuai
                prioritas proyek Anda.
              </p>
            </div>
            <Link
              className="inline-flex items-center justify-center gap-3 rounded-lg bg-white px-5 py-3 text-xs font-black uppercase text-[#10251f] no-underline transition hover:-translate-y-0.5"
              to="/konsultasi"
            >
              Diskusi Konsultasi <FiArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              kicker="Layanan Utama"
              title="Harga layanan utama VR"
            />
            <Link
              className="inline-flex w-fit items-center gap-3 rounded-lg bg-gradient-to-br from-[#377E36] to-[#146A87] px-5 py-3 text-xs font-black uppercase text-white no-underline shadow-[var(--shadow)] transition hover:-translate-y-0.5"
              to="/layanan"
            >
              Kalkulator Harga <FiArrowRight />
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {mainServices.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  className="flex min-h-full flex-col rounded-lg border border-[var(--border)] bg-[var(--bg-card)] p-6 shadow-[var(--shadow)]"
                  key={item.title}
                  whileHover={{ y: -8 }}
                >
                  <div className="mb-7 flex items-center justify-between gap-4">
                    <div className="grid h-12 w-12 place-items-center rounded-lg bg-[var(--bg-elevated)] text-2xl text-[var(--accent-2)]">
                      <Icon />
                    </div>
                    <span className="text-xs font-black uppercase text-[var(--accent)]">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-black">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                  <div className="my-6 rounded-lg bg-[var(--bg-elevated)] p-4">
                    <p className="m-0 text-2xl font-black text-[var(--text-primary)]">
                      {item.price}
                    </p>
                    <p className="m-0 mt-1 text-xs font-bold uppercase text-[var(--text-muted)]">
                      {item.note}
                    </p>
                  </div>
                  <ul className="m-0 mt-auto flex list-none flex-col gap-3 p-0">
                    {item.features.map((feature) => (
                      <li
                        className="flex gap-3 text-sm text-[var(--text-secondary)]"
                        key={feature}
                      >
                        <FiCheckCircle className="mt-0.5 shrink-0 text-[var(--accent)]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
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
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectVideoCard project={project} key={project.client} />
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
          <div className="grid gap-5 md:grid-cols-3">
            {partners.map((partner, index) => (
              <motion.div
                className="group relative overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg-card)] p-5 shadow-[var(--shadow)]"
                key={partner.name}
                whileHover={{ y: -7 }}
                transition={{ duration: 0.25 }}
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#377E36] to-[#146A87]" />
                <div className="mb-5 flex items-center justify-between">
                  <span className="rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-1 text-[10px] font-black uppercase text-[var(--accent)]">
                    Mitra Resmi
                  </span>
                  <span className="text-xs font-black text-[var(--text-secondary)]/50">
                    0{index + 1}
                  </span>
                </div>
                <div className="grid h-40 place-items-center overflow-hidden rounded-md border border-black/5 bg-white p-3 transition duration-300 group-hover:border-[#377E36]/30">
                  <img
                    className={`${partner.logoClassName} object-contain transition duration-300`}
                    src={partner.logo}
                    alt={`Logo ${partner.name}`}
                  />
                </div>
                <div className="pt-5">
                  <h3 className="text-lg font-black leading-snug">
                    {partner.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                    {partner.collaboration}
                  </p>
                </div>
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
          <div className="grid gap-5 md:grid-cols-2">
            {testimonials.map((testimonial, index) => (
              <motion.article
                className="group relative overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg-card)] p-7 shadow-[var(--shadow)]"
                key={testimonial.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#377E36] to-[#146A87]" />
                <span
                  className="pointer-events-none absolute right-6 top-3 font-serif text-8xl leading-none text-[var(--accent)] opacity-[0.08]"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>
                <div
                  className="mb-6 flex items-center gap-1 text-sm text-[#e5a623]"
                  aria-label="Rating 5 dari 5"
                >
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <FiStar fill="currentColor" key={starIndex} />
                  ))}
                </div>
                <p className="relative min-h-24 text-lg font-semibold leading-8 text-[var(--text-primary)] md:text-xl">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="mt-7 flex items-center gap-4 border-t border-[var(--border)] pt-5">
                  <div className="grid size-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#377E36] to-[#146A87] text-xl text-white shadow-md transition duration-300 group-hover:scale-105">
                    <FiUser />
                  </div>
                  <div>
                    <h3 className="font-black leading-tight">
                      {testimonial.name}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </motion.article>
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
