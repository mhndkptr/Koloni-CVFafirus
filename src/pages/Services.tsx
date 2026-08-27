import { Fragment } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiHome,
  FiLayers,
  FiMap,
  FiMonitor,
  FiRefreshCw,
  FiTool,
} from "react-icons/fi";
import { PriceCalculator } from "../components/sections/PriceCalculator";
import { SectionHeading } from "../components/sections/SectionHeading";

const serviceCategories = [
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

const processes = [
  { title: "Proses Kerja Desain Interior", icon: FiLayers },
  { title: "Proses Kerja Desain dan Built Bangunan", icon: FiTool },
  { title: "Proses Kerja Layanan Presentasi VR Interior", icon: FiMonitor },
];

export default function Services() {
  return (
    <>
      <section className="px-6 pt-28 lg:px-8" style={{ paddingBottom: "6rem" }}>
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            kicker="Apa yang Kami Kerjakan"
            title="Kategori layanan yang ditawarkan"
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {serviceCategories.map((item, index) => {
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
                      alt={`Contoh ${item.title}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061211]/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 grid size-10 place-items-center rounded-lg bg-white/90 text-[#146A87] shadow-lg">
                      <Icon />
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-black">{item.title}</h3>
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
              className="inline-flex items-center justify-center gap-3 rounded-lg bg-white px-5 py-3 text-xs font-black uppercase text-[#10251f] no-underline transition hover:-translate-y-0.5 hover:bg-[#8DE08C]"
              to="/konsultasi"
            >
              Diskusi Konsultasi <FiArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="bg-[var(--bg-elevated)] px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            kicker="Proses Kerja"
            title="Pilih alur kerja sesuai kebutuhan proyek"
          />
          <div className="mx-auto flex max-w-6xl flex-col items-stretch lg:grid lg:grid-cols-[1fr_72px_1fr_72px_1fr] lg:items-center">
              {processes.map((process, processIndex) => {
                const Icon = process.icon;
                return (
                  <Fragment key={process.title}>
                    <motion.article
                      className="relative flex min-h-48 w-full flex-col items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-card)] p-7 text-center shadow-[var(--shadow)] sm:min-h-52 lg:min-h-56"
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: processIndex * 0.1 }}
                      whileHover={{ y: -6 }}
                    >
                      <span className="absolute left-5 top-5 text-xs font-black text-[var(--accent)]/60">
                        0{processIndex + 1}
                      </span>
                      <div className="grid p-3 size-14 place-items-center rounded-full bg-gradient-to-br from-[#377E36] to-[#146A87] text-2xl text-white shadow-lg">
                        <Icon />
                      </div>
                      <h3 className="mt-6 max-w-xs text-xl font-black leading-snug">
                        {process.title}
                      </h3>
                    </motion.article>
                    {processIndex < processes.length - 1 && (
                      <div
                        className="mx-auto h-12 w-px shrink-0 bg-gradient-to-b from-[#377E36] to-[#146A87] lg:h-px lg:w-full lg:bg-gradient-to-r"
                        aria-hidden="true"
                      />
                    )}
                  </Fragment>
                );
              })}
          </div>
        </div>
      </section>

      <PriceCalculator />
      <section className="px-6 py-24 lg:px-8">
        <motion.div
          className="mx-auto grid max-w-7xl gap-8 rounded-lg bg-gradient-to-br from-[#153a32] to-[#0d4f68] p-8 text-white md:grid-cols-[1fr_auto] md:items-end md:p-12"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <p className="text-xs font-black uppercase tracking-wider text-white/55">
              Mulai Bersama Kami
            </p>
            <h2 className="mt-4 max-w-3xl font-serif text-4xl leading-none md:text-6xl">
              Wujudkan ruang yang lebih matang dan terukur.
            </h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-white/70">
              Ceritakan kebutuhan, target, dan anggaran proyek Anda. Tim kami
              siap membantu menentukan layanan serta langkah awal yang paling
              sesuai.
            </p>
          </div>
          <Link
            className="inline-flex w-fit items-center gap-3 rounded-lg bg-white px-6 py-4 text-xs font-black uppercase text-[#10251f] no-underline transition hover:bg-[#8DE08C]"
            to="/konsultasi"
          >
            Jadwalkan Konsultasi <FiArrowRight />
          </Link>
        </motion.div>
      </section>
    </>
  );
}
