import type { ReactNode } from "react";

const Phone = ({ x, y, s = 1, rot = 0, children }: { x: number; y: number; s?: number; rot?: number; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect width="120" height="230" rx="22" fill="#0a1226" stroke="url(#gb)" strokeWidth="2" />
    <rect x="8" y="8" width="104" height="214" rx="16" fill="#060a16" />{children}
  </g>
);
const Post = ({ y, c }: { y: number; c: string }) => (
  <g transform={`translate(14 ${y})`}>
    <circle cx="8" cy="8" r="8" fill={c} /><rect x="22" y="3" width="40" height="5" rx="2.5" fill="#fff" opacity=".5" />
    <rect y="22" width="92" height="46" rx="8" fill={c} opacity=".4" />
    <circle cx="10" cy="80" r="4" fill="#f472b6" /><rect x="20" y="77" width="30" height="5" rx="2.5" fill="#fff" opacity=".3" />
  </g>
);
const Chip = ({ x, y, d = "0s", g = "gv" }: { x: number; y: number; d?: string; g?: string }) => (
  <g transform={`translate(${x} ${y})`}><g className="animate-float" style={{ animationDelay: d }}>
    <rect width="120" height="48" rx="14" fill="#101b38" stroke="#6aa0ff" strokeOpacity=".4" />
    <circle cx="26" cy="24" r="12" fill={`url(#${g})`} /><rect x="46" y="15" width="56" height="6" rx="3" fill="#fff" opacity=".6" /><rect x="46" y="28" width="38" height="5" rx="2.5" fill="#fff" opacity=".3" />
  </g></g>
);
const Browser = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={w} height={h} rx="14" fill="#0a1226" stroke="url(#gb)" strokeWidth="2" /><rect width={w} height="26" rx="14" fill="#101b38" />
    <circle cx="16" cy="13" r="4" fill="#f472b6" /><circle cx="30" cy="13" r="4" fill="#22d3ee" />
    <rect x="20" y="46" width={w * 0.45} height="14" rx="7" fill="url(#gb)" /><rect x="20" y="70" width={w * 0.65} height="8" rx="4" fill="#fff" opacity=".25" />
    <rect x="20" y="86" width={w * 0.5} height="8" rx="4" fill="#fff" opacity=".18" /><rect x="20" y="112" width="64" height="24" rx="12" fill="url(#gv)" />
    <rect x={w * 0.66} y="40" width={w * 0.28} height="100" rx="10" fill="url(#gb)" opacity=".3" />
    {h > 190 && [0, 1, 2].map((i) => <rect key={i} x={20 + i * ((w - 40) / 3)} y="156" width={(w - 60) / 3} height={h - 176} rx="10" fill="url(#gc)" opacity={0.25 + i * 0.1} />)}
  </g>
);

const scenes: Record<string, () => ReactNode> = {
  home: () => (<><Browser x={20} y={70} w={250} h={170} /><g className="animate-float"><Phone x={265} y={50} s={0.95}><Post y={22} c="#2f6bff" /><Post y={112} c="#8b5cf6" /></Phone></g><Chip x={30} y={255} d="-2s" /><Chip x={285} y={10} d="-4s" g="gc" /></>),
  social: () => (<><g className="animate-float"><Phone x={150} y={50}><Post y={22} c="#2f6bff" /><Post y={112} c="#f472b6" /></Phone></g><Chip x={20} y={70} d="-1s" /><Chip x={290} y={150} d="-3s" g="gc" /><Chip x={30} y={240} d="-5s" g="gb" /></>),
  web: () => (<><Browser x={40} y={40} w={340} h={250} /><Chip x={290} y={10} d="-2s" g="gc" /></>),
  mobile: () => (<><g className="animate-float"><Phone x={90} y={70} rot={-8}><Post y={22} c="#2f6bff" /><Post y={112} c="#22d3ee" /></Phone></g><g className="animate-float" style={{ animationDelay: "-3s" }}><Phone x={230} y={40} rot={8}><Post y={22} c="#8b5cf6" /><Post y={112} c="#f472b6" /></Phone></g></>),
  ai: () => (<>
    <rect x="70" y="60" width="190" height="56" rx="18" fill="#101b38" stroke="#6aa0ff" strokeOpacity=".4" /><rect x="90" y="82" width="120" height="8" rx="4" fill="#fff" opacity=".4" />
    <rect x="160" y="140" width="190" height="64" rx="18" fill="url(#gb)" /><rect x="182" y="162" width="130" height="8" rx="4" fill="#fff" opacity=".8" /><rect x="182" y="180" width="90" height="8" rx="4" fill="#fff" opacity=".5" />
    <rect x="70" y="228" width="110" height="48" rx="18" fill="#101b38" stroke="#6aa0ff" strokeOpacity=".4" />{[100, 125, 150].map((cx) => <circle key={cx} cx={cx} cy="252" r="5" fill="#6aa0ff" />)}
    <g className="animate-float"><path d="M330 50 l9 22 22 9 -22 9 -9 22 -9 -22 -22 -9 22 -9z" fill="url(#gv)" /></g></>),
  software: () => (<><rect x="30" y="40" width="360" height="250" rx="16" fill="#0a1226" stroke="url(#gb)" strokeWidth="2" /><rect x="30" y="40" width="70" height="250" rx="16" fill="#101b38" />
    {[70, 100, 130].map((y) => <rect key={y} x="46" y={y} width="38" height="8" rx="4" fill="#fff" opacity=".3" />)}
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={125 + i * 42} y={250 - (40 + i * 22)} width="26" height={40 + i * 22} rx="6" fill="url(#gb)" />)}
    <polyline points="125,150 170,120 215,135 260,90 305,70" fill="none" stroke="#f472b6" strokeWidth="3" strokeLinecap="round" /><rect x="320" y="60" width="56" height="40" rx="10" fill="url(#gv)" opacity=".8" /></>),
  automation: () => (<>
    <path d="M110 190 C150 190 150 100 190 100 M230 100 C270 100 270 190 310 190" fill="none" stroke="#6aa0ff" strokeWidth="2" strokeDasharray="6 6" />
    {[[50, 160, "gb"], [180, 70, "gv"], [310, 160, "gc"]].map(([x, y, g]) => <g key={String(x)} className="animate-float" style={{ animationDelay: `${-Number(x) / 60}s` }}><rect x={x as number} y={y as number} width="70" height="60" rx="16" fill={`url(#${g})`} /><rect x={(x as number) + 16} y={(y as number) + 24} width="38" height="8" rx="4" fill="#fff" opacity=".8" /></g>)}
    <rect x="130" y="250" width="160" height="40" rx="14" fill="#101b38" stroke="#6aa0ff" strokeOpacity=".4" /><circle cx="156" cy="270" r="9" fill="#22d3ee" /><rect x="176" y="265" width="90" height="8" rx="4" fill="#fff" opacity=".4" /></>),
  maintenance: () => (<><g className="animate-orbit" style={{ transformOrigin: "210px 170px" }}><circle cx="210" cy="170" r="130" fill="none" stroke="#6aa0ff" strokeOpacity=".5" strokeDasharray="6 10" /><circle cx="210" cy="40" r="8" fill="#22d3ee" /></g>
    <path d="M210 70 L290 100 V170 C290 220 250 250 210 268 C170 250 130 220 130 170 V100 Z" fill="url(#gb)" /><path d="M175 168 l26 26 46 -52" fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" /></>),
};

export default function Visual({ name, className = "" }: { name: string; className?: string }) {
  const Scene = scenes[name] ?? scenes.home;
  return (
    <svg viewBox="0 0 420 340" fill="none" aria-hidden="true" className={`h-full w-full overflow-visible ${className}`}>
      <defs>
        <linearGradient id="gb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2f6bff" /><stop offset="1" stopColor="#8fb5ff" /></linearGradient>
        <linearGradient id="gv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8b5cf6" /><stop offset="1" stopColor="#f472b6" /></linearGradient>
        <linearGradient id="gc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#22d3ee" /><stop offset="1" stopColor="#2f6bff" /></linearGradient>
      </defs>
      <circle cx="210" cy="170" r="150" fill="url(#gb)" opacity=".1" /><circle cx="300" cy="90" r="90" fill="url(#gv)" opacity=".12" />
      <Scene />
    </svg>
  );
}
