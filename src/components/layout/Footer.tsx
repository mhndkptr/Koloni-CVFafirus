import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiInstagram,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
  FiYoutube,
} from "react-icons/fi";
import logo from "../../assets/logo/logo-fafirus.png";

const navLinks = [
  { label: "Beranda", to: "/" },
  { label: "Tentang", to: "/tentang" },
  { label: "Layanan", to: "/layanan" },
  { label: "Proyek", to: "/proyek" },
  { label: "Galeri", to: "/galeri" },
  { label: "Kontak", to: "/kontak" },
];

const services = [
  "Arsitektur Residensial",
  "Desain Interior",
  "Bangunan Komersial",
  "Renovasi Bangunan",
  "Perencanaan Lansekap",
  "Presentasi VR Interior",
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden border-t border-[var(--border)] bg-[var(--bg-secondary)]">
      <div className="border-b border-[var(--border)] py-7">
        <div className="flex min-w-max animate-[marquee_32s_linear_infinite] gap-8 whitespace-nowrap text-4xl font-black uppercase text-[var(--text-primary)]/10 md:text-6xl">
          <span>Interior Design</span>
          <span>Design and Built</span>
          <span>VR Presentation</span>
          <span>Landscape Planning</span>
          <span>CV Fafirus</span>
          <span>Interior Design</span>
          <span>Design and Built</span>
          <span>VR Presentation</span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link
              className="inline-flex items-center gap-3 text-[var(--text-primary)] no-underline"
              to="/"
            >
              <img
                className="h-12 w-12 rounded-lg object-cover"
                src={logo}
                alt="CV Fafirus"
              />
              <div>
                <p className="m-0 text-xl font-black">
                  CV. Fafirus Jaya Berkah
                </p>
                <p className="m-0 text-xs font-black uppercase text-[var(--accent-2)]">
                  Multibidang, Barang dan Jasa
                </p>
              </div>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
              Studio desain yang menyatukan arsitektur, interior, estimasi, dan
              presentasi VR agar setiap ruang dapat dipahami lebih jelas sejak
              awal.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                className="inline-flex items-center gap-3 rounded-lg bg-gradient-to-br from-[#377E36] to-[#146A87] px-5 py-3 text-xs font-black uppercase text-white no-underline transition hover:-translate-y-0.5"
                to="/konsultasi"
              >
                Mulai Konsultasi <FiArrowRight />
              </Link>
              <Link
                className="inline-flex items-center gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-5 py-3 text-xs font-black uppercase text-[var(--text-primary)] no-underline transition hover:-translate-y-0.5"
                to="/proyek"
              >
                Lihat Proyek
              </Link>
            </div>
            <div className="mt-7 flex gap-3">
              {[FiInstagram, FiLinkedin, FiYoutube].map((Icon, index) => (
                <a
                  className="grid h-10 w-10 place-items-center rounded-lg border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition hover:text-[var(--accent)]"
                  href="#"
                  key={index}
                  aria-label="Social link"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-xs font-black uppercase text-[var(--text-primary)]">
              Navigasi
            </h3>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {navLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    className="text-sm text-[var(--text-secondary)] no-underline transition hover:text-[var(--accent)]"
                    to={item.to}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-xs font-black uppercase text-[var(--text-primary)]">
              Layanan
            </h3>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {services.map((item) => (
                <li className="text-sm text-[var(--text-secondary)]" key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-xs font-black uppercase text-[var(--text-primary)]">
              Kontak
            </h3>
            <ul className="m-0 flex list-none flex-col gap-4 p-0 text-sm text-[var(--text-secondary)]">
              <li className="flex gap-3">
                <FiMapPin className="mt-1 shrink-0 text-[var(--accent-2)]" />
                Bandung, Jawa Barat
              </li>
              <li className="flex gap-3">
                <FiMail className="mt-1 shrink-0 text-[var(--accent-2)]" />
                <a
                  className="text-[var(--text-secondary)] no-underline hover:text-[var(--accent)]"
                  href="mailto:hello@cvfafirus.id"
                >
                  hello@cvfafirus.id
                </a>
              </li>
              <li className="flex gap-3">
                <FiPhone className="mt-1 shrink-0 text-[var(--accent-2)]" />
                <a
                  className="text-[var(--text-secondary)] no-underline hover:text-[var(--accent)]"
                  href="tel:+6281200000000"
                >
                  +62 812 0000 0000
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[var(--border)] pt-7 text-xs text-[var(--text-muted)] md:flex-row md:items-center md:justify-between">
          <p className="m-0">
            © {year} CV. FAFIRUS JAYA BERKAH. Hak cipta dilindungi.
          </p>
          <div className="flex flex-wrap gap-5">
            {["Privacy Policy", "Terms", "Sitemap"].map((item) => (
              <a
                className="text-[var(--text-muted)] no-underline transition hover:text-[var(--text-secondary)]"
                href="#"
                key={item}
              >
                {item}
              </a>
            ))}
          </div>
          <p className="m-0">Bandung, Indonesia</p>
        </div>
      </div>
    </footer>
  );
}
