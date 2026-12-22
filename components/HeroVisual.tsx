export default function HeroVisual() {
  const o = { transformOrigin: "260px 260px" } as const;
  return (
    <div aria-hidden="true" className="mx-auto aspect-square w-full max-w-[380px] md:max-w-[520px]">
      <svg viewBox="0 0 520 520" fill="none" className="h-full w-full overflow-visible">
        <defs>
          <radialGradient id="core"><stop offset="0" stopColor="#8fb5ff" /><stop offset="1" stopColor="#2f6bff" /></radialGradient>
          <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6aa0ff" /><stop offset="1" stopColor="#b9c2d3" stopOpacity=".2" /></linearGradient>
        </defs>
        <circle className="animate-breathe" style={o} cx="260" cy="260" r="150" fill="rgba(47,107,255,.10)" />
        <circle cx="260" cy="260" r="110" stroke="url(#ring)" strokeWidth="1.2" strokeDasharray="4 8" />
        <circle cx="260" cy="260" r="180" stroke="url(#ring)" strokeWidth="1.2" />
        <circle cx="260" cy="260" r="235" stroke="rgba(185,194,211,.15)" />
        <g className="animate-orbit" style={o} stroke="rgba(106,160,255,.45)">
          <line x1="260" y1="260" x2="260" y2="80" /><line x1="260" y1="260" x2="416" y2="350" /><line x1="260" y1="260" x2="104" y2="350" />
          <circle cx="260" cy="80" r="11" fill="#2f6bff" stroke="none" /><circle cx="416" cy="350" r="11" fill="#6aa0ff" stroke="none" /><circle cx="104" cy="350" r="11" fill="#b9c2d3" stroke="none" />
        </g>
        <g className="animate-orbit-rev" style={o}>
          <circle cx="260" cy="25" r="7" fill="#6aa0ff" /><circle cx="470" cy="330" r="6" fill="#b9c2d3" /><circle cx="90" cy="400" r="6" fill="#2f6bff" />
        </g>
        <circle cx="260" cy="260" r="46" fill="url(#core)" />
        <circle cx="260" cy="260" r="26" fill="#04060c" />
        <circle cx="260" cy="260" r="10" fill="#8fb5ff" />
      </svg>
    </div>
  );
}
