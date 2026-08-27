import logo from "../../assets/logo/logo-cvfafirus.jpg";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-secondary)]">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 py-7 text-[var(--text-secondary)] md:flex-row md:items-center lg:px-8">
      <div className="inline-flex items-center gap-3 font-extrabold text-[var(--text-primary)]">
        <img className="h-10 w-10 rounded-lg object-cover" src={logo} alt="CV Fafirus" />
        <span>CV Fafirus</span>
      </div>
      <p className="m-0 max-w-xl text-sm">Interior design, design and built, serta layanan presentasi VR interior.</p>
      </div>
    </footer>
  );
}
