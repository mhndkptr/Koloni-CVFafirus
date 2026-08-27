import { FiArrowRight } from "react-icons/fi";
import { SectionHeading } from "../components/sections/SectionHeading";

export default function Consultation() {
  return (
    <section className="px-6 py-32 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <SectionHeading kicker="Konsultasi" title="Ceritakan kebutuhan ruang Anda" />
          <p className="text-[var(--text-secondary)]">Form ini masih berupa tampilan awal. Nanti bisa disambungkan ke backend/admin untuk menyimpan lead konsultasi.</p>
        </div>
        <form className="grid gap-4 rounded-lg bg-[var(--bg-card)] p-6 shadow-[var(--shadow)]">
          <input className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 outline-none" placeholder="Nama" />
          <input className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 outline-none" placeholder="Email / WhatsApp" />
          <select className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 outline-none">
            <option>Desain Interior</option>
            <option>Arsitektur Residensial</option>
            <option>VR Interior</option>
            <option>Renovasi Bangunan</option>
          </select>
          <textarea className="min-h-36 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 outline-none" placeholder="Ceritakan brief singkat proyek" />
          <button className="inline-flex items-center justify-center gap-3 rounded-lg bg-gradient-to-br from-[#377E36] to-[#146A87] px-5 py-3 font-black text-white" type="button">
            Kirim Konsultasi <FiArrowRight />
          </button>
        </form>
      </div>
    </section>
  );
}
