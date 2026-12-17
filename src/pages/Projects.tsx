import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiCalendar,
  FiMapPin,
  FiPlay,
  FiRefreshCw,
  FiVideoOff,
} from "react-icons/fi";
import { InteriorPortfolioSection } from "../components/sections/InteriorPortfolioSection";
import { SectionHeading } from "../components/sections/SectionHeading";
import { VideoDemoModal } from "../components/sections/VideoDemoModal";
import type { VideoPortfolioItem } from "../data/interiorProjects";
import dapurGemilangVideo from "../assets/videos/portfolio-dapurGemilang.mp4";
import koloniArsitekturVideo from "../assets/videos/portfolio-koloniArsitektur.mp4";

const featuredProjects: VideoPortfolioItem[] = [
  {
    id: "featured-koloni-arsitektur",
    client: "PT. Koloni Arsitektur",
    title: "VR Architectural Tour",
    category: "VR Interior",
    description:
      "Tur virtual arsitektur untuk menampilkan desain bangunan dan ruangannya secara imersif sebelum dibangun.",
    video: koloniArsitekturVideo,
  },
  {
    id: "featured-dapur-gemilang",
    client: "PT. Dapur Gemilang",
    title: "VR Kitchen Experience",
    category: "VR Interior",
    description:
      "Pengalaman virtual interaktif untuk meninjau alur kerja dapur, komposisi furnitur, dan detail ruang sebelum direalisasikan.",
    video: dapurGemilangVideo,
  },
];

const projects = [
  {
    title: "Fakultas Ilmu Komunikasi Universitas Padjadjaran (FIKOM UNPAD)",
    address: "Universitas Padjadjaran",
    value: 30_000_000,
    year: "2023",
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Kantor IT Direktorat Perencanaan dan Sistem Informasi (DPSI)",
    address: "Universitas Padjadjaran",
    value: 15_000_000,
    year: "2023",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Taman Infra Direktorat Perencanaan dan Sistem Informasi (DPSI)",
    address: "Universitas Padjadjaran",
    value: 15_000_000,
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Restoran Mie Fasol",
    address: "Jatinangor",
    value: 60_000_000,
    year: "2023",
    image:
      "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Interior Rumah Graha",
    address: "Cipamokolan",
    value: 17_000_000,
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Perencanaan Rumah Bumi Afaada Greenhill",
    address: "Cisitu Cimekar, Cimekar",
    value: 35_000_000,
    year: "2025",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Interior Rumah Mr. R",
    address: "Rancaekek",
    value: 70_000_000,
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Interior Rumah Mr. R",
    address: "Cisaranten",
    value: 450_000_000,
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Interior Rumah Mr. B",
    address: "Babakan Ciparay",
    value: 30_000_000,
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Arsitektur Rumah Cempaka Arum",
    address: "Griya Cempaka Arum",
    value: 300_000_000,
    year: "2025",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Arsitektur Rumah Cipanghegar",
    address: "Cipanghegar",
    value: 200_000_000,
    year: "2025",
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85",
  },
];

const ranges = [
  {
    label: "Di bawah Rp50 juta",
    description:
      "Perencanaan awal, ruang terpilih, dan pekerjaan dengan lingkup ringkas.",
    test: (value: number) => value < 50_000_000,
  },
  {
    label: "Rp50–100 juta",
    description:
      "Pengembangan interior dan ruang komersial dengan lingkup menengah.",
    test: (value: number) => value >= 50_000_000 && value <= 100_000_000,
  },
  {
    label: "Rp100–250 juta",
    description:
      "Perencanaan arsitektur dengan kebutuhan dan cakupan lebih menyeluruh.",
    test: (value: number) => value > 100_000_000 && value <= 250_000_000,
  },
  {
    label: "Di atas Rp250 juta",
    description:
      "Proyek arsitektur dan interior berskala besar serta detail pekerjaan kompleks.",
    test: (value: number) => value > 250_000_000,
  },
];

const money = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

type FeaturedVideoStatus = "loading" | "ready" | "error";

function FeaturedProjectCard({
  project,
  index,
  onOpen,
}: {
  project: VideoPortfolioItem;
  index: number;
  onOpen: () => void;
}) {
  const [status, setStatus] = useState<FeaturedVideoStatus>("loading");
  const [retryCount, setRetryCount] = useState(0);

  const handleRetry = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setStatus("loading");
    setRetryCount((count) => count + 1);
  };

  return (
    <motion.article
      className={`group relative cursor-pointer overflow-hidden rounded-lg bg-gradient-to-br from-[#071a18] via-[#0d2d28] to-[#0a2c38] text-white shadow-[var(--shadow)] ${index === 0 ? "min-h-[440px] lg:min-h-[560px]" : "min-h-[400px] lg:mt-16 lg:min-h-[496px]"}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onClick={onOpen}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Putar video demo ${project.title} untuk ${project.client}`}
    >
      {status !== "error" && (
        <video
          key={`${project.id}-${retryCount}`}
          className={`absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03] ${
            status === "ready" ? "opacity-100" : "opacity-0"
          }`}
          src={project.video}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onLoadedData={() => setStatus("ready")}
          onCanPlay={() => setStatus("ready")}
          onPlaying={() => setStatus("ready")}
          onError={() => setStatus("error")}
        />
      )}

      {status === "loading" && (
        <div
          className="pointer-events-none absolute inset-0 animate-pulse bg-gradient-to-r from-transparent via-white/10 to-transparent"
          aria-hidden="true"
        />
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061613] via-[#061613]/25 to-transparent" />

      <div className="absolute left-5 top-5 grid size-11 place-items-center rounded-full border border-white/25 bg-black/25 text-lg backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:border-transparent group-hover:bg-[var(--accent)]">
        <FiPlay className="translate-x-0.5" />
      </div>

      {status === "loading" && (
        <div
          className="absolute right-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-[11px] font-bold text-white/85 backdrop-blur-md"
          role="status"
          aria-live="polite"
        >
          <span className="size-3.5 animate-spin rounded-full border-2 border-white/25 border-t-[#8DE08C]" />
          Memuat video...
        </div>
      )}

      {status === "error" && (
        <div
          className="absolute right-5 top-5 flex items-center gap-2 rounded-full border border-amber-400/35 bg-[#071a18]/85 px-3 py-1.5 text-[11px] font-bold text-amber-200 backdrop-blur-md"
          role="alert"
        >
          <FiVideoOff className="shrink-0 text-sm" />
          <span>Pratinjau gagal</span>
          <button
            className="ml-1 inline-flex cursor-pointer items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-black uppercase text-white transition hover:bg-white/25"
            type="button"
            onClick={handleRetry}
          >
            <FiRefreshCw className="text-[10px]" />
            Ulangi
          </button>
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 p-7 md:p-9">
        <span className="text-xs font-black uppercase tracking-wider text-[#8DE08C]">
          {project.category} · {project.client}
        </span>
        <h2
          className={`mt-3 max-w-2xl font-serif font-normal leading-none ${index === 0 ? "text-4xl md:text-6xl" : "text-4xl md:text-5xl"}`}
        >
          {project.title}
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-7 text-white/70">
          {project.description}
        </p>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [activeFeaturedIndex, setActiveFeaturedIndex] = useState<number | null>(
    null,
  );

  return (
    <>
      <section className="px-6 pb-24 pt-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            kicker="Proyek Unggulan"
            title="Pengalaman ruang dalam presentasi imersif"
          />
          <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
            {featuredProjects.map((project, index) => (
              <FeaturedProjectCard
                key={project.id}
                project={project}
                index={index}
                onOpen={() => setActiveFeaturedIndex(index)}
              />
            ))}
          </div>
        </div>

        <VideoDemoModal
          items={featuredProjects}
          activeIndex={activeFeaturedIndex}
          onClose={() => setActiveFeaturedIndex(null)}
          onSelectIndex={setActiveFeaturedIndex}
        />
      </section>

      <InteriorPortfolioSection />

      <section className="border-t border-[var(--border)] bg-[var(--bg-primary)] px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            kicker="Portofolio Lainnya"
            title="Proyek berdasarkan rentang nilai dana"
          />
          <div className="space-y-16">
            {ranges.map((range, rangeIndex) => {
              const rangeProjects = projects.filter((project) =>
                range.test(project.value),
              );
              return (
                <section
                  key={range.label}
                  aria-labelledby={`range-${rangeIndex}`}
                >
                  <div className="mb-6 flex flex-col gap-2 border-b border-[var(--border)] pb-5 md:flex-row md:items-end md:justify-between">
                    <div>
                      <p className="text-xs font-black uppercase text-[var(--accent)]">
                        Rentang Nilai Dana
                      </p>
                      <h2
                        className="mt-2 text-2xl font-black md:text-3xl"
                        id={`range-${rangeIndex}`}
                      >
                        {range.label}
                      </h2>
                    </div>
                    <p className="max-w-lg text-sm leading-6 text-[var(--text-secondary)]">
                      {range.description}
                    </p>
                  </div>
                  <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {rangeProjects.map((project, projectIndex) => (
                      <motion.article
                        className="group overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg-card)] shadow-[var(--shadow)]"
                        key={`${project.title}-${project.address}`}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: projectIndex * 0.05 }}
                        whileHover={{ y: -7 }}
                      >
                        <div className="relative overflow-hidden">
                          <img
                            className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-105"
                            src={project.image}
                            alt={project.title}
                            loading="lazy"
                          />
                          <span className="absolute right-4 top-4 rounded-full bg-[#071a18]/80 px-3 py-1.5 text-[10px] font-black uppercase text-white backdrop-blur-md">
                            {money(project.value)}
                          </span>
                        </div>
                        <div className="p-5">
                          <h3 className="text-lg font-black leading-snug">
                            {project.title}
                          </h3>
                          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs font-bold text-[var(--text-secondary)]">
                            <span className="inline-flex items-center gap-2">
                              <FiMapPin className="text-[var(--accent-2)]" />
                              {project.address}
                            </span>
                            <span className="inline-flex items-center gap-2">
                              <FiCalendar className="text-[var(--accent-2)]" />
                              {project.year}
                            </span>
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
