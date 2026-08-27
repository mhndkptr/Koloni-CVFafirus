import { motion } from "framer-motion";
import { FiCalendar, FiCheckCircle } from "react-icons/fi";
import { SectionHeading } from "../components/sections/SectionHeading";

const companyStats = [
  { value: "3+", label: "Tahun berdiri" },
  { value: "80+", label: "Proyek diselesaikan" },
  { value: "12+", label: "Mitra dan kolaborator" },
  { value: "5", label: "Kategori layanan" },
];

const team = [
  {
    name: "Farhan Nurhildi, S.Ds",
    role: "Direktur",
    description:
      "Memimpin arah perusahaan dan menyatukan kolaborasi desain, teknologi, serta pelaksanaan proyek.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Ridwan Haris",
    role: "Principal Desain Interior",
    description:
      "Mengembangkan konsep ruang yang fungsional, relevan, dan memiliki identitas visual yang kuat.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Hamzah Nur Azmi Firjatillah",
    role: "Principal Estimator",
    description:
      "Mengawal perhitungan biaya dan kebutuhan pekerjaan agar setiap proyek terukur dan transparan.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Akhmadi, S.T., M.Ds.",
    role: "Principal Teknologi Interior",
    description:
      "Mengintegrasikan BIM, visualisasi, dan teknologi VR ke dalam proses desain interior.",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=85",
  },
];

const director = team[0];
const principals = team.slice(1);

export default function About() {
  return (
    <main>
      <section className="relative flex min-h-[78vh] items-end overflow-hidden px-6 pb-16 pt-36 text-white lg:px-8 lg:pb-20">
        <img
          className="absolute inset-0 h-full w-full object-cover"
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=90"
          alt="Ruang kerja CV Fafirus Jaya Berkah"
        />
        <div className="absolute inset-0 bg-[#071a18]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071a18] via-[#071a18]/35 to-transparent" />

        <div className="relative mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <span className="text-xs font-black uppercase text-[#79c978]">
              Tentang Fafirus
            </span>
            <h1 className="mt-4 max-w-4xl font-serif text-5xl font-normal leading-none md:text-7xl lg:text-8xl">
              Siapakah Kami
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
              Mitra lintas disiplin yang menghubungkan gagasan, desain,
              teknologi, dan pelaksanaan menjadi solusi yang dapat diwujudkan.
            </p>
          </motion.div>

          <motion.div
            className="inline-flex w-fit items-center gap-4 border-l-2 border-[#79c978] bg-white/10 px-5 py-4 backdrop-blur-md"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <FiCalendar className="text-2xl text-[#79c978]" />
            <div>
              <p className="m-0 text-[10px] font-black uppercase text-white/60">
                Berdiri sejak
              </p>
              <p className="m-0 mt-1 font-black">28 Februari 2023</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <motion.div
              className="lg:sticky lg:top-28 lg:self-start"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
            >
              <SectionHeading
                kicker="Profil Perusahaan"
                title="Tentang CV Fafirus Jaya Berkah"
              />
              <div className="mt-8 h-1 w-24 bg-gradient-to-r from-[#377E36] to-[#146A87]" />
            </motion.div>

            <motion.div
              className="space-y-7 text-base leading-8 text-[var(--text-secondary)] md:text-lg md:leading-9"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
            >
              <p className="m-0 text-xl font-semibold leading-9 text-[var(--text-primary)] md:text-2xl md:leading-10">
                CV Fafirus Jaya Berkah menghasilkan produk dan jasa terintegrasi
                di bidang arsitektur, desain interior, konstruksi, teknologi
                informasi, dan desain komunikasi visual.
              </p>
              <p className="m-0">
                Layanan yang diberikan meliputi perencanaan dan perancangan
                bangunan, penyusunan gambar kerja dan visualisasi 3D, desain
                interior berbasis identitas merek, perancangan furnitur custom,
                hingga pembangunan dan renovasi gedung serta infrastruktur jalan
                lingkungan.
              </p>
              <p className="m-0">
                Perusahaan juga mengembangkan portal web dan platform digital
                komersial, sistem manajemen proyek berbasis web, serta
                visualisasi desain berbasis BIM dan VR. Di bidang desain
                komunikasi visual, layanan kami mencakup perancangan logo, brand
                guideline, signage, media promosi, dan environmental graphic.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--border)] bg-[var(--bg-secondary)] px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
          {companyStats.map((stat, index) => (
            <motion.div
              className="border-[var(--border)] px-4 py-9 odd:border-r lg:border-r lg:px-8 lg:py-12 lg:last:border-r-0"
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
            >
              <p className="m-0 font-serif text-4xl text-[var(--accent)] md:text-5xl">
                {stat.value}
              </p>
              <p className="m-0 mt-2 text-xs font-black uppercase leading-5 text-[var(--text-secondary)] md:text-sm">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="px-6 py-24 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            kicker="Tim Kami"
            title="Dipimpin oleh keahlian lintas disiplin"
          />

          <motion.article
            className="group mt-12 grid overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg-card)] shadow-[var(--shadow)] lg:grid-cols-[0.9fr_1.1fr]"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <div className="relative min-h-[360px] overflow-hidden lg:min-h-[460px]">
              <img
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                src={director.image}
                alt={`${director.name}, ${director.role}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/10" />
            </div>
            <div className="relative flex flex-col justify-center p-8 md:p-12 lg:p-14">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#377E36] to-[#146A87]" />
              <span className="mb-7 grid size-12 place-items-center rounded-full bg-gradient-to-br from-[#377E36] to-[#146A87] text-xl text-white">
                <FiCheckCircle />
              </span>
              <p className="m-0 text-xs font-black uppercase text-[var(--accent-2)]">
                {director.role}
              </p>
              <h3 className="mt-3 font-serif text-4xl font-normal leading-tight md:text-5xl">
                {director.name}
              </h3>
              <p className="mt-6 max-w-xl text-base leading-8 text-[var(--text-secondary)]">
                {director.description}
              </p>
              <p className="mt-10 text-xs font-black uppercase text-[var(--text-muted)]">
                Leadership · CV Fafirus Jaya Berkah
              </p>
            </div>
          </motion.article>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {principals.map((member, index) => (
              <motion.article
                className="group overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg-card)] shadow-[var(--shadow)]"
                key={member.name}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -7 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-secondary)]">
                  <img
                    className="h-full w-full object-cover grayscale-[15%] transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
                    src={member.image}
                    alt={`${member.name}, ${member.role}`}
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
                <div className="relative p-6">
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#377E36] to-[#146A87]" />
                  <p className="m-0 text-xs font-black uppercase leading-5 text-[var(--accent-2)]">
                    {member.role}
                  </p>
                  <h3 className="mt-2 text-xl font-black leading-snug">
                    {member.name}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
                    {member.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
