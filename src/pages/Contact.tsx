import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { SectionHeading } from "../components/sections/SectionHeading";

export default function Contact() {
  return (
    <section className="px-6 py-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          kicker="Kontak"
          title="Mari mulai percakapan proyek Anda"
        />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              label: "Email",
              value: "cv.fafirusjayaberkah@gmail.com",
              icon: FiMail,
            },
            { label: "Telepon", value: "+62 812 0000 0000", icon: FiPhone },
            {
              label: "Area Layanan",
              value: "Bandung, Jabodetabek, dan sekitarnya",
              icon: FiMapPin,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <article
                className="rounded-lg bg-[var(--bg-card)] p-6 shadow-[var(--shadow)]"
                key={item.label}
              >
                <Icon className="mb-8 text-3xl text-[var(--accent-2)]" />
                <h3 className="text-lg font-black">{item.label}</h3>
                <p className="mt-2 text-[var(--text-secondary)]">
                  {item.value}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
