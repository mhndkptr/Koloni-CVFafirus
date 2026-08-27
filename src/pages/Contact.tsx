import {
  FiArrowUpRight,
  FiCheckCircle,
  FiClock,
  FiMail,
  FiMapPin,
  FiMessageSquare,
  FiPhone,
  FiSend,
} from "react-icons/fi";
import type { FormEvent } from "react";
import { toast } from "sonner";
import { SectionHeading } from "../components/sections/SectionHeading";

const contactItems = [
  {
    label: "Email",
    value: "cv.fafirusjayaberkah@gmail.com",
    href: "mailto:cv.fafirusjayaberkah@gmail.com",
    icon: FiMail,
  },
  {
    label: "Telepon",
    value: "+62 812 0000 0000",
    href: "tel:+6281200000000",
    icon: FiPhone,
  },
  {
    label: "Area Layanan",
    value: "Bandung, Jabodetabek, dan sekitarnya",
    icon: FiMapPin,
  },
];

const fieldClass =
  "w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-4 text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--accent-2)] focus:ring-4 focus:ring-[color-mix(in_srgb,var(--accent-2)_12%,transparent)]";

export default function Contact() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    toast.info("Fitur kirim pesan sedang dalam pengembangan.", {
      description:
        "Silakan hubungi kami melalui email atau telepon untuk sementara.",
      duration: 4500,
    });
  };

  return (
    <div className="overflow-hidden px-6 pb-20 pt-28 sm:px-6 md:pt-32 lg:px-8 lg:pb-28">
      <section className="relative mx-auto max-w-7xl">
        <div className="pointer-events-none absolute -right-32 -top-28 h-80 w-80 rounded-full bg-[var(--accent-2)] opacity-[0.08] blur-3xl" />
        <div className="pointer-events-none absolute -left-32 top-44 h-72 w-72 rounded-full bg-[var(--accent)] opacity-[0.08] blur-3xl" />
        <div className="relative">
          <SectionHeading
            kicker="Kontak"
            title="Mari mulai percakapan proyek Anda"
          />
          <p className="-mt-1 mb-9 max-w-2xl text-base leading-7 text-[var(--text-secondary)] md:text-lg">
            Ceritakan ruang yang ingin Anda wujudkan. Tim kami siap
            mendengarkan, berdiskusi, dan membantu menemukan langkah terbaik
            untuk proyek Anda.
          </p>

          <div className="grid gap-5 md:grid-cols-3">
            {contactItems.map((item) => {
              const Icon = item.icon;
              const content = (
                <>
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-[var(--bg-elevated)] text-xl text-[var(--accent-2)]">
                      <Icon />
                    </span>
                    {item.href && (
                      <FiArrowUpRight className="text-lg text-[var(--text-muted)] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-2)]" />
                    )}
                  </div>
                  <h3 className="mt-7 text-lg font-black">{item.label}</h3>
                  <p className="mt-2 break-words leading-6 text-[var(--text-secondary)]">
                    {item.value}
                  </p>
                </>
              );

              return item.href ? (
                <a
                  className="group rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 shadow-[var(--shadow)] transition duration-300 hover:-translate-y-1 hover:border-[var(--accent-2)]"
                  href={item.href}
                  key={item.label}
                >
                  {content}
                </a>
              ) : (
                <article
                  className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 shadow-[var(--shadow)]"
                  key={item.label}
                >
                  {content}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="mx-auto mt-16 max-w-7xl md:mt-20"
        aria-labelledby="message-title"
      >
        <div className="grid overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-card)] shadow-[var(--shadow)] lg:grid-cols-[0.82fr_1.18fr]">
          <div className="relative overflow-hidden bg-gradient-to-br from-[#245d32] via-[#276c50] to-[#125f79] p-7 text-white sm:p-10 lg:p-12">
            <div className="absolute -bottom-24 -right-20 h-64 w-64 rounded-full border border-white/15" />
            <div className="absolute -bottom-14 -right-10 h-44 w-44 rounded-full border border-white/15" />
            <div className="relative">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/12 text-xl ring-1 ring-white/20">
                <FiMessageSquare />
              </span>
              <p className="mt-8 text-xs font-black uppercase tracking-[0.2em] text-white/70">
                Tinggalkan Pesan
              </p>
              <h2
                id="message-title"
                className="mt-3 font-serif text-4xl leading-tight md:text-5xl"
              >
                Ide besar selalu dimulai dari sebuah cerita.
              </h2>
              <p className="mt-5 max-w-md leading-7 text-white/75">
                Isi formulir singkat ini dan pesan Anda akan langsung diteruskan
                ke email tim CV Fafirus Jaya Berkah.
              </p>
              <div className="mt-10 space-y-4 text-sm text-white/85">
                <p className="flex items-center gap-3">
                  <FiCheckCircle className="shrink-0 text-lg" />
                  Konsultasi awal tanpa komitmen
                </p>
                <p className="flex items-center gap-3">
                  <FiClock className="shrink-0 text-lg" />
                  Kami merespons secepatnya pada jam kerja
                </p>
              </div>
            </div>
          </div>

          <form
            className="grid gap-5 p-7 sm:p-10 md:grid-cols-2 lg:p-12"
            onSubmit={handleSubmit}
          >
            <label className="grid gap-2.5 text-sm font-bold">
              Nama lengkap
              <input
                className={fieldClass}
                name="Nama"
                placeholder="Masukkan nama Anda"
                required
                type="text"
              />
            </label>
            <label className="grid gap-2.5 text-sm font-bold">
              Alamat email
              <input
                className={fieldClass}
                name="Email"
                placeholder="nama@email.com"
                required
                type="email"
              />
            </label>
            <label className="grid gap-2.5 text-sm font-bold">
              Nomor WhatsApp
              <input
                className={fieldClass}
                inputMode="tel"
                name="WhatsApp"
                placeholder="08xx xxxx xxxx"
                type="tel"
              />
            </label>
            <label className="grid gap-2.5 text-sm font-bold">
              Topik
              <select
                className={fieldClass}
                defaultValue=""
                name="Topik"
                required
              >
                <option disabled value="">
                  Pilih kebutuhan Anda
                </option>
                <option>Desain Interior</option>
                <option>Arsitektur Residensial</option>
                <option>VR Interior</option>
                <option>Renovasi Bangunan</option>
                <option>Lainnya</option>
              </select>
            </label>
            <label className="grid gap-2.5 text-sm font-bold md:col-span-2">
              Ceritakan kebutuhan Anda
              <textarea
                className={`${fieldClass} min-h-36 resize-y`}
                name="Pesan"
                placeholder="Ceritakan gambaran proyek, lokasi, atau pertanyaan Anda..."
                required
              />
            </label>
            <div className="flex flex-col gap-4 pt-1 md:col-span-2 md:flex-row md:items-center md:justify-between">
              <p className="max-w-sm text-xs leading-5 text-[var(--text-muted)]">
                Dengan mengirim pesan, Anda menyetujui kami menghubungi Anda
                kembali melalui email atau WhatsApp.
              </p>
              <button
                className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-gradient-to-br from-[#377E36] to-[#146A87] px-6 py-3.5 font-black text-white shadow-lg shadow-[#146A87]/15 transition hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-[#146A87]/20"
                type="submit"
              >
                Kirim Pesan <FiSend />
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
