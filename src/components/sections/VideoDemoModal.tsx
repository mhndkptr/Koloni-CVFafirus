import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiAlertCircle,
  FiChevronLeft,
  FiChevronRight,
  FiRefreshCw,
  FiX,
} from "react-icons/fi";
import type { VideoPortfolioItem } from "../../data/interiorProjects";

interface VideoDemoModalProps {
  items: VideoPortfolioItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

type ModalVideoStatus = "loading" | "buffering" | "ready" | "error";

function ModalVideoPlayer({ item }: { item: VideoPortfolioItem }) {
  const [status, setStatus] = useState<ModalVideoStatus>("loading");
  const [retryCount, setRetryCount] = useState(0);

  const handleRetry = () => {
    setStatus("loading");
    setRetryCount((count) => count + 1);
  };

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-[#04100e]">
      {status !== "error" && (
        <video
          key={`${item.id}-${retryCount}`}
          className={`h-full w-full object-contain transition-opacity duration-300 ${
            status === "loading" ? "opacity-0" : "opacity-100"
          }`}
          src={item.video}
          controls
          autoPlay
          playsInline
          onLoadedData={() => setStatus("ready")}
          onCanPlay={() => setStatus("ready")}
          onPlaying={() => setStatus("ready")}
          onWaiting={() =>
            setStatus((prev) => (prev === "error" ? prev : "buffering"))
          }
          onStalled={() =>
            setStatus((prev) => (prev === "ready" ? "buffering" : prev))
          }
          onError={() => setStatus("error")}
        />
      )}

      {status === "loading" && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-[#071a18] via-[#0b2724] to-[#08222c] px-6 text-center"
          role="status"
          aria-live="polite"
        >
          <span className="size-11 animate-spin rounded-full border-[3px] border-white/15 border-t-[#8DE08C]" />
          <div>
            <p className="text-sm font-bold text-white">Memuat video demo...</p>
            <p className="mt-1 text-xs text-white/60">
              {item.title} · {item.client}
            </p>
          </div>
        </div>
      )}

      {status === "buffering" && (
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/35"
          role="status"
          aria-live="polite"
        >
          <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-[#071a18]/90 px-4 py-2 text-xs font-bold text-white shadow-lg backdrop-blur-md">
            <span className="size-4 animate-spin rounded-full border-2 border-white/20 border-t-[#8DE08C]" />
            Menyangga video...
          </div>
        </div>
      )}

      {status === "error" && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-[#071a18] via-[#112422] to-[#081d25] px-6 text-center"
          role="alert"
        >
          <div className="grid size-14 place-items-center rounded-full border border-amber-400/30 bg-amber-400/10 text-2xl text-amber-300">
            <FiAlertCircle />
          </div>
          <div className="max-w-md">
            <p className="text-base font-bold text-white">
              Video demo gagal dimuat
            </p>
            <p className="mt-1.5 text-sm leading-6 text-white/70">
              Terjadi kendala saat memuat file video untuk{" "}
              <span className="font-semibold text-white">{item.title}</span>.
              Periksa koneksi internet Anda lalu coba muat ulang.
            </p>
          </div>
          <button
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-xs font-black uppercase tracking-wider text-white transition hover:brightness-110"
            type="button"
            onClick={handleRetry}
          >
            <FiRefreshCw className="text-sm" />
            Muat Ulang Video
          </button>
        </div>
      )}
    </div>
  );
}

export function VideoDemoModal({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
}: VideoDemoModalProps) {
  const isOpen =
    activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const currentItem = isOpen ? items[activeIndex] : null;
  const hasMultiple = items.length > 1;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft" && hasMultiple) {
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      } else if (event.key === "ArrowRight" && hasMultiple) {
        onSelectIndex((activeIndex + 1) % items.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, hasMultiple, isOpen, items.length, onClose, onSelectIndex]);

  const handlePrev = () => {
    if (activeIndex === null || !hasMultiple) return;
    onSelectIndex((activeIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    if (activeIndex === null || !hasMultiple) return;
    onSelectIndex((activeIndex + 1) % items.length);
  };

  return (
    <AnimatePresence>
      {currentItem && activeIndex !== null && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04100e]/85 p-4 backdrop-blur-md sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
        >
          <motion.div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-white/15 bg-[#071a18] text-white shadow-2xl"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <span className="block truncate text-xs font-black uppercase tracking-wider text-[#8DE08C]">
                  {currentItem.category} · {currentItem.client}
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                {hasMultiple && (
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-white/75">
                    {activeIndex + 1} / {items.length}
                  </span>
                )}
                <button
                  className="grid size-9 cursor-pointer place-items-center rounded-lg border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup pemutar video"
                >
                  <FiX className="text-lg" />
                </button>
              </div>
            </div>

            <div className="relative bg-black">
              <ModalVideoPlayer key={currentItem.id} item={currentItem} />
            </div>

            <div className="flex flex-col gap-4 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
              <div className="min-w-0">
                <h3
                  className="font-serif text-2xl font-normal leading-tight text-white sm:text-3xl"
                  id="video-modal-title"
                >
                  {currentItem.title}
                </h3>
                <p className="mt-1.5 max-w-2xl text-sm leading-6 text-white/70">
                  {currentItem.description}
                </p>
              </div>

              {hasMultiple && (
                <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
                  <button
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-white/20"
                    type="button"
                    onClick={handlePrev}
                    aria-label="Video sebelumnya"
                  >
                    <FiChevronLeft className="text-base" />
                    Sebelumnya
                  </button>
                  <button
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-white/20"
                    type="button"
                    onClick={handleNext}
                    aria-label="Video selanjutnya"
                  >
                    Selanjutnya
                    <FiChevronRight className="text-base" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
