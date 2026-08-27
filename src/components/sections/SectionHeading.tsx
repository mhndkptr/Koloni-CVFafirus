export function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-8 max-w-3xl">
      <span className="text-xs font-black uppercase text-[var(--accent-2)]">{kicker}</span>
      <h2 className="mt-2 font-serif text-4xl font-normal leading-none text-[var(--text-primary)] md:text-6xl">{title}</h2>
    </div>
  );
}
