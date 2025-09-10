export default function SponsorsRow({items=[]}){
  const track=[...items,...items];
  return (
    <div className="relative overflow-hidden rounded-xl border border-[var(--line)] bg-white/80 dark:bg-white/10">
      <div className="marquee px-6 py-4">
        {track.map((it,i)=>(
          <img key={i} src={it.src} alt={it.alt||"logo"} className="h-10 w-auto object-contain opacity-80 hover:opacity-100 transition"
               loading="lazy" decoding="async"/>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[var(--bg)] to-transparent"/>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[var(--bg)] to-transparent"/>
    </div>
  );
}
