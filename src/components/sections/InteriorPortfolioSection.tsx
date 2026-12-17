import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FiPlay, FiRefreshCw, FiVideoOff } from "react-icons/fi";
import {
  interiorProjects,
  type VideoPortfolioItem,
} from "../../data/interiorProjects";
import { SectionHeading } from "./SectionHeading";
import { VideoDemoModal } from "./VideoDemoModal";

const ALL_CLIENTS = "Semua";

type CardPreviewStatus = "loading" | "ready" | "fallback" | "error";

function InteriorVideoCard({
  project,
  index,
  onOpen,
}: {
  project: VideoPortfolioItem;
  index: number;
  onOpen: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [status, setStatus] = useState<CardPreviewStatus>("loading");
  const [retryCount, setRetryCount] = useState(0);

  // Prevent endless loading shimmer on browsers (e.g. mobile data-saver)
  // that defer decoding the first video frame until playback starts.
  useEffect(() => {
    if (status !== "loading") return;

    const timer = window.setTimeout(() => {
      setStatus((prev) => (prev === "loading" ? "fallback" : prev));
    }, 3500);

    return () => window.clearTimeout(timer);
  }, [status, retryCount]);

  const handleMouseEnter = () => {
    if (status === "error") return;
    const video = videoRef.current;
    if (!video) return;
    void video.play().catch(() => {
      // Ignore autoplay restrictions during hover preview
    });
  };

  const handleMouseLeave = () => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
  };

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.readyState >= 2) {
      setStatus("ready");
    }
    try {
      if (video.duration > 1 && video.currentTime === 0) {
        video.currentTime = 0.8;
      }
    } catch {
      // Ignore seek errors on unloaded media
    }
  };

  const handleRetryPreview = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setStatus("loading");
    setRetryCount((count) => count + 1);
  };

  return (
    <motion.article
      className="group flex flex-col overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg-card)] shadow-[var(--shadow)]"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: Math.min(index * 0.05, 0.3) }}
      whileHover={{ y: -6 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="flex h-full w-full cursor-pointer flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-inset"
        role="button"
        tabIndex={0}
        onClick={onOpen}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onOpen();
          }
        }}
        aria-label={`Putar video demo ${project.title} untuk ${project.client}`}
      >
        <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-[#071a18] via-[#0d2d28] to-[#0a2c38]">
          {status !== "error" && (
            <video
              key={`${project.id}-${retryCount}`}
              ref={videoRef}
              className={`h-full w-full object-cover transition duration-700 group-hover:scale-105 ${
                status === "ready" ? "opacity-100" : "opacity-0"
              }`}
              src={project.video}
              muted
              loop
              playsInline
              preload="metadata"
              onLoadedMetadata={handleLoadedMetadata}
              onLoadedData={() => setStatus("ready")}
              onSeeked={() => setStatus("ready")}
              onCanPlay={() => setStatus("ready")}
              onPlaying={() => setStatus("ready")}
              onError={() => setStatus("error")}
            />
          )}

          {status === "loading" && (
            <div
              className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#071a18] via-[#0d2d28] to-[#0a2c38]"
              role="status"
              aria-live="polite"
            >
              <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              <span className="relative size-9 animate-spin rounded-full border-2 border-white/20 border-t-[#8DE08C]" />
              <span className="relative text-[11px] font-bold uppercase tracking-wider text-white/75">
                Memuat pratinjau...
              </span>
            </div>
          )}

          {status === "fallback" && (
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(141,224,140,0.22),transparent_55%),linear-gradient(135deg,#071a18_0%,#0c2c28_55%,#0a3342_100%)]" />
          )}

          {status === "error" && (
            <div
              className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-[#071a18] via-[#122624] to-[#0a2028] px-5 text-center"
              role="alert"
            >
              <span className="grid size-11 place-items-center rounded-full border border-amber-400/30 bg-amber-400/10 text-lg text-amber-300">
                <FiVideoOff />
              </span>
              <p className="text-xs font-bold text-white">
                Pratinjau video gagal dimuat
              </p>
              <button
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-white/20"
                type="button"
                onClick={handleRetryPreview}
              >
                <FiRefreshCw className="text-xs" />
                Coba Lagi
              </button>
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061613]/85 via-[#061613]/20 to-transparent" />
          <span className="absolute left-4 top-4 z-10 rounded-full border border-white/20 bg-[#071a18]/75 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-[#8DE08C] backdrop-blur-md">
            {project.category} · VR
          </span>

          {(status === "ready" || status === "fallback") && (
            <>
              <div className="absolute inset-0 grid place-items-center">
                <span className="grid size-14 place-items-center rounded-full border border-white/30 bg-black/35 text-xl text-white backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:border-transparent group-hover:bg-[var(--accent)]">
                  <FiPlay className="translate-x-0.5" />
                </span>
              </div>
              <span className="absolute bottom-3 right-4 rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white/90 backdrop-blur-sm">
                {status === "fallback" ? "Ketuk Putar" : "Putar Demo"}
              </span>
            </>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <span className="text-xs font-black uppercase tracking-wider text-[var(--accent-2)]">
            {project.client}
          </span>
          <h3 className="mt-2 font-serif text-2xl font-normal leading-snug text-[var(--text-primary)]">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
            {project.description}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

export function InteriorPortfolioSection() {
  const [selectedClient, setSelectedClient] = useState<string>(ALL_CLIENTS);
  const [activeVideoIndex, setActiveVideoIndex] = useState<number | null>(null);

  const clientFilters = useMemo(() => {
    const counts = new Map<string, number>();
    for (const project of interiorProjects) {
      counts.set(project.client, (counts.get(project.client) ?? 0) + 1);
    }
    return [
      { label: ALL_CLIENTS, count: interiorProjects.length },
      ...Array.from(counts.entries()).map(([label, count]) => ({
        label,
        count,
      })),
    ];
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedClient === ALL_CLIENTS) return interiorProjects;
    return interiorProjects.filter(
      (project) => project.client === selectedClient,
    );
  }, [selectedClient]);

  const handleFilterChange = (client: string) => {
    setSelectedClient(client);
    setActiveVideoIndex(null);
  };

  return (
    <section
      className="bg-[var(--bg-elevated)] px-6 py-24 lg:px-8"
      aria-labelledby="interior-3d-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div id="interior-3d-heading">
            <SectionHeading
              kicker="Portofolio Desain 3D Interior"
              title="Demo video VR ruang interior"
            />
          </div>
          <p className="mb-8 max-w-md text-sm leading-6 text-[var(--text-secondary)]">
            Klik salah satu proyek di bawah ini untuk memutar video demo tur
            virtual 3D interior secara penuh.
          </p>
        </div>

        <div
          className="mb-10 flex flex-wrap gap-2.5"
          role="group"
          aria-label="Filter proyek 3D interior berdasarkan klien"
        >
          {clientFilters.map((filter) => {
            const isActive = selectedClient === filter.label;
            return (
              <button
                key={filter.label}
                type="button"
                onClick={() => handleFilterChange(filter.label)}
                aria-pressed={isActive}
                className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-bold transition ${
                  isActive
                    ? "border-transparent bg-[var(--accent)] text-white shadow-sm"
                    : "border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent-2)] hover:text-[var(--text-primary)]"
                }`}
              >
                {filter.label}{" "}
                <span className={isActive ? "text-white/80" : "opacity-60"}>
                  ({filter.count})
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <InteriorVideoCard
              key={project.id}
              project={project}
              index={index}
              onOpen={() => setActiveVideoIndex(index)}
            />
          ))}
        </div>
      </div>

      <VideoDemoModal
        items={filteredProjects}
        activeIndex={activeVideoIndex}
        onClose={() => setActiveVideoIndex(null)}
        onSelectIndex={setActiveVideoIndex}
      />
    </section>
  );
}
