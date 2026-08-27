import { useMemo, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight, FiCheck, FiCpu, FiMonitor } from "react-icons/fi";

type CalculatorTab = "app" | "device";
type AppType = "exe" | "apk";
type DeviceMode = "rent" | "buy";

const money = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
const appOptions = {
  exe: {
    label: "VR App .EXE",
    rate: 10_000,
    minimum: 1_000_000,
    note: "Untuk PC/Laptop melalui Oculus Link",
    features: [
      "Scene VR full immersive",
      "Navigasi teleport & joystick",
      "File .exe final + installer",
      "1x revisi minor",
    ],
  },
  apk: {
    label: "VR App .APK",
    rate: 25_000,
    minimum: 2_500_000,
    note: "Standalone untuk Quest 2 dan Quest 3",
    features: [
      "Scene VR wireless standalone",
      "Instalasi melalui SideQuest",
      "File .apk final",
      "1x revisi minor",
    ],
  },
};

export function PriceCalculator() {
  const [tab, setTab] = useState<CalculatorTab>("app");
  const [appType, setAppType] = useState<AppType>("exe");
  const [area, setArea] = useState(100);
  const [deviceMode, setDeviceMode] = useState<DeviceMode>("rent");
  const [days, setDays] = useState(1);
  const option = appOptions[appType];
  const appTotal = useMemo(
    () => Math.max(area * option.rate, option.minimum),
    [area, option],
  );
  const rentMin = days * 450_000;
  const rentMax = days * 500_000;

  return (
    <section
      className="bg-gradient-to-br from-[#0d332d] to-[#0b4960] px-6 py-24 text-white lg:px-8"
      id="kalkulator"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="text-xs font-black uppercase tracking-wider text-[#74C7E4]">
            Kalkulator Harga
          </span>
          <h2 className="mt-3 font-serif text-4xl font-normal leading-none md:text-6xl">
            Hitung estimasi proyek VR Anda
          </h2>
          <p className="mt-5 mb-5 text-sm leading-relaxed text-white/65">
            Pilih kebutuhan dan sesuaikan ukurannya. Hasil merupakan estimasi
            awal untuk membantu perencanaan anggaran.
          </p>
        </div>
        <div className="mb-6 flex justify-center">
          <div className="grid w-full max-w-md grid-cols-2 gap-1 rounded-lg bg-white/10 p-1.5">
            <TabButton active={tab === "app"} onClick={() => setTab("app")}>
              VR Application
            </TabButton>
            <TabButton
              active={tab === "device"}
              onClick={() => setTab("device")}
            >
              Meta Quest
            </TabButton>
          </div>
        </div>
        <motion.div
          className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 md:items-start"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="rounded-lg bg-[var(--bg-card)] p-6 text-[var(--text-primary)] shadow-[var(--shadow)] md:p-7">
            {tab === "app" ? (
              <>
                <PanelHeader
                  icon={<FiMonitor />}
                  title="VR Application"
                  subtitle="EXE Desktop atau APK Android"
                />
                <div className="grid grid-cols-2 gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-1.5">
                  {(Object.keys(appOptions) as AppType[]).map((id) => (
                    <button
                      key={id}
                      onClick={() => setAppType(id)}
                      className={`min-h-16 rounded-lg border p-3 text-left transition ${appType === id ? "border-transparent bg-gradient-to-br from-[#377E36] to-[#146A87] !text-white shadow-md" : "border-[var(--border)] bg-[var(--bg-card)] !text-[var(--text-primary)] hover:border-[#377E36]"}`}
                    >
                      <strong className="block text-sm">
                        {appOptions[id].label}
                      </strong>
                      <span
                        className={`text-[10px] ${appType === id ? "text-white/75" : "text-[var(--text-secondary)]"}`}
                      >
                        {money(appOptions[id].rate)}/m²
                      </span>
                    </button>
                  ))}
                </div>
                <RangeControl
                  label="Luas Proyek"
                  value={area}
                  suffix="m²"
                  min={1}
                  max={2000}
                  onChange={setArea}
                />
                <div className="mt-6 rounded-lg bg-[var(--bg-elevated)] p-5">
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <span className="text-xs text-[var(--text-secondary)]">
                      {area} m² × {money(option.rate)}
                    </span>
                    <strong className="text-2xl text-[var(--accent)]">
                      {money(appTotal)}
                    </strong>
                  </div>
                  {area * option.rate < option.minimum && (
                    <p className="mt-2 text-xs font-bold text-amber-600">
                      Harga minimum {money(option.minimum)} berlaku.
                    </p>
                  )}
                  <p className="mt-2 text-xs text-[var(--text-secondary)]">
                    {option.note}
                  </p>
                </div>
                <FeatureList items={option.features} />
              </>
            ) : (
              <>
                <PanelHeader
                  icon={<FiCpu />}
                  title="Meta Quest"
                  subtitle="Perangkat presentasi VR"
                />
                <div className="grid grid-cols-2 gap-2 rounded-lg bg-[var(--bg-elevated)] p-1.5">
                  <button
                    onClick={() => setDeviceMode("rent")}
                    className={choiceClass(deviceMode === "rent")}
                  >
                    Sewa + Operator
                  </button>
                  <button
                    onClick={() => setDeviceMode("buy")}
                    className={choiceClass(deviceMode === "buy")}
                  >
                    Beli Unit
                  </button>
                </div>
                {deviceMode === "rent" ? (
                  <>
                    <RangeControl
                      label="Durasi Sewa"
                      value={days}
                      suffix="hari"
                      min={1}
                      max={30}
                      onChange={setDays}
                    />
                    <div className="mt-6 rounded-lg bg-[var(--bg-elevated)] p-5">
                      <span className="text-xs text-[var(--text-secondary)]">
                        Estimasi {days} hari
                      </span>
                      <strong className="mt-2 block text-2xl text-[var(--accent)]">
                        {money(rentMin)} – {money(rentMax)}
                      </strong>
                      <p className="mt-2 text-xs text-[var(--text-secondary)]">
                        Rp450–500 ribu/hari, termasuk Quest 2 atau Quest 3 dan
                        operator.
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="mt-6 rounded-lg bg-[var(--bg-elevated)] p-5">
                    <span className="text-xs text-[var(--text-secondary)]">
                      Estimasi pembelian unit baru
                    </span>
                    <strong className="mt-2 block text-2xl text-[var(--accent)]">
                      Rp7 juta – Rp11 juta
                    </strong>
                    <p className="mt-2 text-xs text-[var(--text-secondary)]">
                      Quest 2 atau Quest 3 resmi, setup aplikasi, panduan, dan
                      gratis ongkir seluruh Indonesia.
                    </p>
                  </div>
                )}
                <FeatureList
                  items={[
                    "Perangkat siap digunakan",
                    "Panduan pemakaian dan setup",
                    "Cocok untuk presentasi klien atau event",
                    "Dapat dikombinasikan dengan VR App",
                  ]}
                />
              </>
            )}
          </div>
          <InfoPanel />
        </motion.div>
        <div className="mt-10 text-center">
          <p className="mb-5 text-xs text-white/50">
            *Estimasi akhir dapat berubah mengikuti kompleksitas, kelengkapan
            asset, lokasi, dan lingkup pekerjaan.
          </p>
          <Link
            className="inline-flex items-center gap-3 rounded-lg bg-white px-6 py-4 text-xs font-black uppercase text-[#10251f] no-underline transition hover:bg-[#8DE08C]"
            to="/konsultasi"
          >
            Dapatkan Penawaran Resmi <FiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      className={`rounded-lg border px-4 py-3 text-xs font-black uppercase transition ${active ? "border-white bg-white shadow-md" : "border-white/15 bg-[#123d35]/35 hover:bg-white/15"}`}
      style={{ color: active ? "#123d35" : "#ffffff" }}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
function PanelHeader({
  icon,
  title,
  subtitle,
}: {
  icon: ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <div className="grid size-11 place-items-center rounded-lg bg-[var(--bg-elevated)] text-xl text-[var(--accent-2)]">
        {icon}
      </div>
      <div>
        <h3 className="font-black">{title}</h3>
        <p className="text-xs text-[var(--text-secondary)]">{subtitle}</p>
      </div>
    </div>
  );
}
function FeatureList({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 grid list-none gap-3 p-0">
      {items.map((item) => (
        <li
          className="flex items-center gap-3 text-sm text-[var(--text-secondary)]"
          key={item}
        >
          <FiCheck className="shrink-0 text-[var(--accent)]" />
          {item}
        </li>
      ))}
    </ul>
  );
}
function InfoPanel() {
  const steps = [
    [
      "01",
      "Konsultasi Gratis",
      "Diskusi kebutuhan dan cakupan proyek tanpa biaya.",
    ],
    [
      "02",
      "Proposal & Kesepakatan",
      "Rincian biaya, output, serta timeline disepakati bersama.",
    ],
    [
      "03",
      "Proses Produksi",
      "Pengerjaan dimulai setelah pembayaran awal diterima.",
    ],
    [
      "04",
      "Serah Terima",
      "File atau perangkat diserahkan setelah pemeriksaan akhir.",
    ],
  ];
  return (
    <div className="rounded-lg bg-white/10 p-6 md:p-7">
      <p className="text-xs font-black uppercase tracking-wider text-[#74C7E4]">
        Cara Kerja
      </p>
      <ol className="mt-6 grid list-none gap-5 p-0">
        {steps.map(([number, title, description]) => (
          <li className="grid grid-cols-[32px_1fr] gap-3" key={number}>
            <span className="text-xs font-black text-white/35">{number}</span>
            <div>
              <h4 className="text-sm font-black">{title}</h4>
              <p className="mt-1 text-xs leading-relaxed text-white/55">
                {description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
function RangeControl({
  label,
  value,
  suffix,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  suffix: string;
  min: number;
  max: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="mt-6">
      <div className="mb-3 flex items-center justify-between gap-4">
        <label className="text-xs font-black uppercase text-[var(--text-secondary)]">
          {label}
        </label>
        <div className="flex items-center rounded-lg border border-[var(--border)] px-3 py-2">
          <input
            className="w-16 bg-transparent text-right font-bold outline-none"
            type="number"
            min={min}
            max={max}
            value={value}
            onChange={(event) =>
              onChange(Math.max(min, Math.min(max, Number(event.target.value))))
            }
          />
          <span className="ml-1 text-xs text-[var(--text-secondary)]">
            {suffix}
          </span>
        </div>
      </div>
      <input
        className="w-full accent-[#377E36]"
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
      <div className="mt-1 flex justify-between text-[10px] text-[var(--text-muted)]">
        <span>
          {min} {suffix}
        </span>
        <span>
          {max} {suffix}
        </span>
      </div>
    </div>
  );
}
const choiceClass = (active: boolean) =>
  `min-h-12 rounded-lg border px-4 py-3 text-sm font-black transition ${active ? "border-transparent bg-gradient-to-br from-[#377E36] to-[#146A87] !text-white shadow-md" : "border-[var(--border)] bg-[var(--bg-card)] !text-[var(--text-primary)] hover:border-[#377E36]"}`;
