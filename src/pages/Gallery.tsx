import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiX, FiZoomIn } from "react-icons/fi";
import { SectionHeading } from "../components/sections/SectionHeading";

const galleryModules = import.meta.glob<string>(
  "../assets/gallery/*.{png,jpg,jpeg,webp,avif}",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

const galleryImages = Object.entries(galleryModules)
  .sort(([pathA], [pathB]) =>
    pathA.localeCompare(pathB, undefined, { numeric: true }),
  )
  .map(([path, src], index) => ({
    src,
    alt: `Dokumentasi desain dan pengerjaan proyek CV Fafirus ${index + 1}`,
    name: path.split("/").pop()?.replace(/\.[^.]+$/, "") ?? `galeri-${index + 1}`,
  }));

const masonrySizes = [
  "h-80 lg:h-[460px]",
  "h-64 lg:h-[320px]",
  "h-72 lg:h-[390px]",
  "h-64 lg:h-[340px]",
  "h-80 lg:h-[440px]",
  "h-72 lg:h-[360px]",
  "h-80 lg:h-[420px]",
  "h-64 lg:h-[300px]",
  "h-72 lg:h-[380px]",
  "h-80 lg:h-[450px]",
  "h-64 lg:h-[330px]",
];

export default function Gallery() {
  const [activeImage, setActiveImage] = useState<(typeof galleryImages)[number] | null>(null);

  useEffect(() => {
    if (!activeImage) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveImage(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [activeImage]);

  return (
    <>
      <section className="px-6 pb-8 pt-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            kicker="Galeri Proyek"
            title="Detail ruang dari gagasan hingga diwujudkan"
          />
        </div>
      </section>

      <section className="px-6 pb-24 lg:px-8">
        <div className="gallery-masonry mx-auto">
          {galleryImages.map((image, index) => (
            <GalleryItem image={image} index={index} key={image.name} onSelect={setActiveImage} />
          ))}
        </div>
      </section>

      <AnimatePresence>
        {activeImage && (
          <motion.div className="fixed inset-0 z-50 grid place-items-center bg-[#03100e]/92 p-4 backdrop-blur-md md:p-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveImage(null)} role="dialog" aria-modal="true" aria-label="Tampilan penuh gambar galeri">
            <button className="absolute right-5 top-5 z-10 grid size-11 place-items-center rounded-full border border-white/25 bg-black/40 text-xl text-white transition hover:bg-white hover:text-[#10251f]" type="button" onClick={() => setActiveImage(null)} aria-label="Tutup gambar"><FiX /></button>
            <motion.div className="w-full max-w-3xl rounded-xl border border-white/15 bg-[#10251f] p-3 shadow-2xl md:p-4" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .96 }} transition={{ duration: .25 }} onClick={(event) => event.stopPropagation()}>
              <img className="mx-auto max-h-[70vh] max-w-full rounded-lg object-contain" src={activeImage.src} alt={activeImage.alt} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function GalleryItem({ image, index, onSelect }: { image: (typeof galleryImages)[number]; index: number; onSelect: (image: (typeof galleryImages)[number]) => void }) {
  return <motion.figure className={`group relative mb-5 break-inside-avoid overflow-hidden rounded-lg bg-[var(--bg-card)] shadow-[var(--shadow)] ${masonrySizes[index % masonrySizes.length]}`} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: .5, delay: (index % 3) * .06 }}>
    <button className="relative block h-full w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0 text-left" type="button" onClick={() => onSelect(image)} aria-label={`Lihat gambar penuh: ${image.alt}`}>
      <img className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.035]" src={image.src} alt={image.alt} loading={index < 3 ? "eager" : "lazy"} />
      <span className="absolute bottom-4 right-4 grid size-10 place-items-center rounded-full bg-black/55 text-lg text-white opacity-0 shadow-lg backdrop-blur-md transition group-hover:opacity-100 group-focus-within:opacity-100"><FiZoomIn /></span>
    </button>
  </motion.figure>;
}
