import React from 'react';
import { Seg, lerp, pop, wordAt, rnd, TL } from './util';
import { USFlag, ChinaFlag, RussiaFlag } from './Robot';

const OUT = '#05080f';
const HEAD = "'Anton', Impact, sans-serif";
const BODY = "'Montserrat', 'DejaVu Sans', sans-serif";

type P = { f: number; seg: Seg; T: number };

const Pill: React.FC<{ x: number; y: number; text: string; s: number; bg?: string; color?: string; size?: number; rot?: number }> = ({
  x, y, text, s, bg = '#ff2d55', color = '#fff', size = 46, rot = 0,
}) => {
  const w = text.length * size * 0.56 + 70;
  const h = size + 40;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={Math.min(1, s * 1.5)}>
      <rect x={-w / 2 + 8} y={-h / 2 + 10} width={w} height={h} rx={h / 2} fill={OUT} opacity={0.45} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={bg} stroke={OUT} strokeWidth={6} />
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={HEAD} fontSize={size} fill={color} letterSpacing={1}>
        {text}
      </text>
    </g>
  );
};

const BigText: React.FC<{ x: number; y: number; text: string; s: number; size: number; fill?: string; rot?: number }> = ({
  x, y, text, s, size, fill = '#fff', rot = 0,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={Math.min(1, s * 1.4)}>
    <text x={6} y={8} textAnchor="middle" fontFamily={HEAD} fontSize={size} fill={OUT} opacity={0.55}>{text}</text>
    <text x={0} y={0} textAnchor="middle" fontFamily={HEAD} fontSize={size} fill={fill} stroke={OUT} strokeWidth={size * 0.08} paintOrder="stroke" letterSpacing={2}>
      {text}
    </text>
  </g>
);

const Particles: React.FC<{ T: number; n: number; color: string; seed: number; speed?: number; size?: number; op?: number }> = ({
  T, n, color, seed, speed = 0.6, size = 4, op = 0.6,
}) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const x = rnd(i + seed) * 1080;
      const y = ((rnd(i * 3 + seed) * 1920 - T * speed * (0.5 + rnd(i + 7))) % 1920 + 1920) % 1920;
      const tw = 0.4 + 0.6 * Math.abs(Math.sin(T * 0.05 + i));
      return <circle key={i} cx={x} cy={y} r={size * (0.5 + rnd(i * 5 + seed))} fill={color} opacity={op * tw} />;
    })}
  </g>
);

/* ===================== INTRO ===================== */
export const IntroScene: React.FC<P> = ({ f, T, seg }) => {
  const beams = [0, 1, 2, 3, 4, 5];
  const l1 = pop(f, 2, 10), l2 = pop(f, 9, 10), l3 = pop(f, 17, 11);
  const tMin = wordAt(seg, 'minuto');
  const badge = pop(f, tMin - 4, 8);
  const go = pop(f, wordAt(seg, 'vamos'), 7);
  const shake = f > tMin - 4 && f < tMin + 6 ? Math.sin(f * 3) * 8 : 0;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <radialGradient id="in-bg" cx="50%" cy="40%" r="80%">
          <stop offset="0" stopColor="#2848b8" />
          <stop offset="0.5" stopColor="#0d1748" />
          <stop offset="1" stopColor="#03050f" />
        </radialGradient>
        <linearGradient id="in-beam" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#5ff0ff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#5ff0ff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="in-red" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff4d6a" />
          <stop offset="1" stopColor="#c4001f" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#in-bg)" />
      {beams.map((i) => {
        const a = -60 + i * 24 + Math.sin(T * 0.03 + i) * 10;
        return (
          <g key={i} transform={`rotate(${a} 540 1900)`}>
            <path d="M540 1900 L470 -200 L610 -200 Z" fill="url(#in-beam)" opacity={0.6} />
          </g>
        );
      })}
      {/* suelo LED */}
      <g stroke="#5ff0ff" strokeOpacity={0.18} strokeWidth={2}>
        {Array.from({ length: 12 }).map((_, i) => (
          <path key={i} d={`M540 1250 L${-600 + i * 205} 1920`} />
        ))}
        {Array.from({ length: 8 }).map((_, i) => {
          const y = 1250 + Math.pow((i + ((T * 0.04) % 1)) / 8, 2) * 670;
          return <path key={`h${i}`} d={`M0 ${y} H1080`} />;
        })}
      </g>
      <Particles T={T} n={50} color="#7fe9ff" seed={3} />
      <g transform={`translate(${shake} 0)`}>
        <BigText x={540} y={560} text={TL.tipo === 'semanal' ? 'LO MÁS IMPORTANTE' : 'LAS NOTICIAS'} s={l1} size={TL.tipo === 'semanal' ? 112 : 150} />
        <BigText x={540} y={710} text={TL.tipo === 'semanal' ? 'DE LA SEMANA' : 'MÁS IMPORTANTES'} s={l2} size={124} fill="#ffe14d" />
        <BigText x={540} y={810} text={TL.tipo === 'semanal' ? 'EL RESUMEN DE 7 DÍAS' : 'DE LAS ÚLTIMAS 24 HORAS'} s={l3} size={74} />
        {/* insignia */}
        <g transform={`translate(540 950) scale(${badge}) rotate(${-4 + (1 - badge) * 20})`}>
          <rect x={-350} y={-78} width={700} height={156} rx={78} fill={OUT} opacity={0.5} transform="translate(10 12)" />
          <rect x={-350} y={-78} width={700} height={156} rx={78} fill="url(#in-red)" stroke={OUT} strokeWidth={8} />
          <g transform="translate(-262 0)">
            <circle r={52} fill="#fff" stroke={OUT} strokeWidth={7} />
            <rect x={-12} y={-74} width={24} height={20} rx={4} fill="#fff" stroke={OUT} strokeWidth={6} />
            <path d={`M0 0 L${Math.sin(T * 0.25) * 34} ${-Math.cos(T * 0.25) * 34}`} stroke="#ff2d55" strokeWidth={8} strokeLinecap="round" />
            <circle r={7} fill={OUT} />
          </g>
          <text x={60} y={33} textAnchor="middle" fontFamily={HEAD} fontSize={94} fill="#fff">EN 1 MINUTO</text>
        </g>
      </g>
      {go > 0.01 && (
        <g opacity={lerp(f, [wordAt(seg, 'vamos'), wordAt(seg, 'vamos') + 30], [1, 0], null)}>
          {Array.from({ length: 14 }).map((_, i) => {
            const a = (i / 14) * Math.PI * 2;
            const r = 120 + go * 380;
            return <path key={i} d={`M${540 + Math.cos(a) * r * 0.6} ${950 + Math.sin(a) * r * 0.6} L${540 + Math.cos(a) * r} ${950 + Math.sin(a) * r}`} stroke="#ffe14d" strokeWidth={10} strokeLinecap="round" />;
          })}
        </g>
      )}
    </svg>
  );
};

/* ===================== DEBATE ===================== */
const Podium: React.FC<{ x: number; name: string; s: number; T: number; side: number }> = ({ x, name, s, T, side }) => (
  <g transform={`translate(${x} 900) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={150} ry={26} fill="#000" opacity={0.35} />
    <path d="M-120 0 L-100 -300 L100 -300 L120 0 Z" fill="#2a2350" stroke={OUT} strokeWidth={7} />
    <path d="M-100 -300 L100 -300 L90 -270 L-90 -270 Z" fill="#ffd23f" stroke={OUT} strokeWidth={5} />
    <path d="M-95 -230 L95 -230" stroke="#7a6cff" strokeWidth={4} opacity={0.6} />
    <rect x={-104} y={-200} width={208} height={64} rx={10} fill="#ffffff" stroke={OUT} strokeWidth={6} />
    <text x={0} y={-155} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill={OUT}>{name}</text>
    <path d={`M${side * 30} -300 Q ${side * 60} -380 ${side * 20} -420`} fill="none" stroke={OUT} strokeWidth={8} />
    <ellipse cx={side * 20} cy={-428} rx={16} ry={22} fill="#3a3a48" stroke={OUT} strokeWidth={5} />
    <circle cx={side * 20} cy={-438} r={5} fill="#ff3b4e" opacity={Math.floor(T / 10) % 2 ? 1 : 0.3} />
    <path d="M-80 -120 L-80 -20 M0 -120 L0 -20 M80 -120 L80 -20" stroke="#4a3f86" strokeWidth={6} />
  </g>
);

export const DebateScene: React.FC<P> = ({ f, T, seg }) => {
  const vsT = wordAt(seg, 'cara');
  const vs = pop(f, vsT, 7);
  const pods = pop(f, 4, 12);
  const clock = pop(f, wordAt(seg, 'jueves') - 2, 10);
  const elec = pop(f, wordAt(seg, 'elecciones') - 3, 10);
  const mit = pop(f, wordAt(seg, 'cancelan') - 2, 10);
  const memT = wordAt(seg, 'memoria');
  const mem = pop(f, memT - 4, 8);
  const flash = lerp(f, [vsT, vsT + 8], [0.7, 0], null);
  const glitch = f > memT ? (Math.floor(f / 3) % 2 ? 6 : -6) : 0;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <radialGradient id="db-bg" cx="50%" cy="45%" r="80%">
          <stop offset="0" stopColor="#5a2a9a" />
          <stop offset="0.55" stopColor="#1d0f3e" />
          <stop offset="1" stopColor="#07030f" />
        </radialGradient>
        <linearGradient id="db-spot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffe9a8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#db-bg)" />
      {/* público */}
      <g fill="#0b0620">
        {Array.from({ length: 26 }).map((_, i) => {
          const x = i * 44 - 10;
          const y = 1080 + Math.sin(i * 1.7) * 12 + Math.sin(T * 0.2 + i) * 4;
          return <g key={i}><circle cx={x} cy={y} r={26} /><rect x={x - 32} y={y + 18} width={64} height={120} rx={26} /></g>;
        })}
      </g>
      {/* focos */}
      {[0, 1, 2, 3].map((i) => {
        const a = Math.sin(T * 0.04 + i * 1.6) * 18;
        return (
          <g key={i} transform={`rotate(${a} ${150 + i * 260} 380)`}>
            <path d={`M${150 + i * 260} 380 L${70 + i * 260} 1300 L${230 + i * 260} 1300 Z`} fill="url(#db-spot)" opacity={0.5} />
            <circle cx={150 + i * 260} cy={380} r={18} fill="#fff6d0" />
          </g>
        );
      })}
      {/* cuerdas del ring */}
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M-20 ${960 + i * 52} Q 540 ${930 + i * 52} 1100 ${960 + i * 52}`} fill="none" stroke={i === 1 ? '#ffffff' : '#ff2d55'} strokeWidth={14} opacity={0.9} />
      ))}
      <rect x={30} y={900} width={30} height={220} rx={8} fill="#c9cfdb" stroke={OUT} strokeWidth={5} />
      <rect x={1020} y={900} width={30} height={220} rx={8} fill="#c9cfdb" stroke={OUT} strokeWidth={5} />
      <Podium x={190} name="SÁNCHEZ" s={pods} T={T} side={1} />
      <Podium x={890} name="FEIJÓO" s={pods} T={T + 5} side={-1} />
      {/* reloj */}
      <g opacity={1 - mit}>
        <Pill x={540} y={530} text="JUEVES · 22:00 H" s={clock} bg="#ffe14d" color={OUT} size={50} />
      </g>
      <g opacity={1 - mem}>
        <Pill x={540} y={530} text="LOS DOS CANCELAN MÍTINES" s={mit} bg="#7a5cff" size={42} />
      </g>
      <Pill x={540} y={880} text="ELECCIONES 29-N" s={elec * (1 - mem)} bg="#ffffff" color={OUT} size={40} rot={-3} />
      {/* VS */}
      <g transform={`translate(540 710) scale(${0.8 * vs * (1 - mem)}) rotate(${-8 + (1 - vs) * 30})`}>
        <path d="M-120 -40 L40 -140 L10 -30 L130 -60 L-40 140 L-10 20 L-130 50 Z" fill="#ffe14d" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
        <text x={0} y={46} textAnchor="middle" fontFamily={HEAD} fontSize={150} fill="#ff2d55" stroke={OUT} strokeWidth={10} paintOrder="stroke">VS</text>
      </g>
      {/* memoria 0% */}
      <g transform={`translate(${540 + glitch} 640) scale(${mem})`}>
        <rect x={-320} y={-90} width={640} height={250} rx={24} fill="#0a0f1f" stroke="#ff2d55" strokeWidth={8} />
        <text x={0} y={-12} textAnchor="middle" fontFamily={HEAD} fontSize={52} fill="#ff2d55">MEMORIA: 0%</text>
        <rect x={-250} y={22} width={500} height={38} rx={10} fill="none" stroke="#ff2d55" strokeWidth={5} />
        <rect x={-246} y={26} width={Math.max(0, 30 - (f - memT) * 2)} height={30} rx={8} fill="#ff2d55" />
        <text x={0} y={120} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={27} fill="#ffe14d">ERROR 404: DATOS NO ENCONTRADOS</text>
      </g>
      <rect width={1080} height={1920} fill="#ffffff" opacity={flash} />
    </svg>
  );
};

/* ===================== CANARIAS ===================== */
const ISLANDS: { name: string; x: number; y: number; d: string }[] = [
  { name: 'El Hierro', x: 130, y: 735, d: 'M-40 0 Q -30 -30 0 -26 Q 34 -20 40 6 Q 10 26 -40 0 Z' },
  { name: 'La Palma', x: 175, y: 600, d: 'M-18 -50 Q 14 -46 20 0 Q 16 46 -6 50 Q -24 10 -18 -50 Z' },
  { name: 'La Gomera', x: 265, y: 680, d: 'M-30 -18 Q 10 -34 32 -8 Q 26 26 -10 26 Q -36 14 -30 -18 Z' },
  { name: 'Tenerife', x: 400, y: 640, d: 'M-90 30 Q -60 -40 40 -56 Q 100 -60 92 -36 Q 30 0 -20 44 Q -70 60 -90 30 Z' },
  { name: 'Gran Canaria', x: 590, y: 700, d: 'M-56 0 Q -50 -50 0 -56 Q 54 -50 56 0 Q 50 52 0 56 Q -52 50 -56 0 Z' },
  { name: 'Fuerteventura', x: 840, y: 650, d: 'M-90 90 Q -60 40 0 0 Q 50 -60 96 -80 Q 80 -30 40 20 Q -20 80 -90 90 Z' },
  { name: 'Lanzarote', x: 955, y: 540, d: 'M-50 40 Q -20 -10 30 -50 Q 60 -54 54 -30 Q 20 20 -30 54 Q -56 60 -50 40 Z' },
];

export const CanariasScene: React.FC<P> = ({ f, T, seg }) => {
  const map = pop(f, 2, 14);
  const hT = wordAt(seg, 'hierro');
  const hosp = pop(f, wordAt(seg, 'hospital') - 2, 10);
  const recT = wordAt(seg, 'record');
  const rec = pop(f, recT - 2, 9);
  const count = Math.round(lerp(f, [recT, recT + 40], [0, 1488]));
  const countTxt = count >= 1000 ? `${Math.floor(count / 1000)}.${String(count % 1000).padStart(3, '0')}` : String(count);
  const gam = pop(f, wordAt(seg, 'gambia') - 4, 10);
  const pulse = (f - hT) % 30;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="cn-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#060d22" />
          <stop offset="0.45" stopColor="#123059" />
          <stop offset="0.7" stopColor="#1d5b78" />
          <stop offset="1" stopColor="#04121e" />
        </linearGradient>
        <radialGradient id="cn-moon" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fdf6d8" />
          <stop offset="1" stopColor="#fdf6d8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#cn-sky)" />
      <Particles T={T} n={40} color="#ffffff" seed={11} speed={0.05} size={2.5} op={0.5} />
      <circle cx={870} cy={430} r={160} fill="url(#cn-moon)" opacity={0.35} />
      <circle cx={870} cy={430} r={44} fill="#fdf6d8" />
      {/* olas */}
      {Array.from({ length: 9 }).map((_, i) => {
        const y = 860 + i * 70;
        const ph = T * 0.06 * (1 + i * 0.1) + i;
        let d = `M-20 ${y}`;
        for (let x = -20; x <= 1100; x += 40) d += ` L${x} ${y + Math.sin(x * 0.012 + ph) * (10 + i * 2)}`;
        return <path key={i} d={d} fill="none" stroke="#7fd6ff" strokeOpacity={0.12 + i * 0.03} strokeWidth={3 + i * 0.6} />;
      })}
      {/* reflejo luna */}
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={830 - (i % 3) * 20 + Math.sin(T * 0.1 + i) * 14} y={880 + i * 40} width={80 - i * 6} height={6} rx={3} fill="#fdf6d8" opacity={0.35 - i * 0.03} />
      ))}
      {/* mapa */}
      <g opacity={map} transform={`translate(0 ${(1 - map) * 40})`}>
        <text x={540} y={520} textAnchor="middle" fontFamily={HEAD} fontSize={44} fill="#9fd8ff" letterSpacing={6}>ISLAS CANARIAS</text>
        {ISLANDS.map((is) => {
          const hl = is.name === 'El Hierro' && f >= hT;
          return (
            <g key={is.name} transform={`translate(${is.x} ${is.y})`}>
              <path d={is.d} fill={hl ? '#ffb020' : '#e9dcb8'} stroke={OUT} strokeWidth={5} />
              <text x={0} y={is.name === 'Lanzarote' ? -66 : is.name === 'La Palma' ? -64 : is.name === 'Fuerteventura' ? 120 : 54} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={is.name === 'El Hierro' ? 26 : 20} fill={hl ? '#ffb020' : '#cfe6ff'}>
                {is.name.toUpperCase()}
              </text>
            </g>
          );
        })}
        {f >= hT && (
          <g transform="translate(130 735)">
            <circle r={40 + pulse * 3} fill="none" stroke="#ffb020" strokeWidth={6} opacity={1 - pulse / 30} />
            <circle r={40 + ((pulse + 15) % 30) * 3} fill="none" stroke="#ffb020" strokeWidth={4} opacity={1 - ((pulse + 15) % 30) / 30} />
          </g>
        )}
        {/* hospital de campaña */}
        <g transform={`translate(80 640) scale(${hosp})`}>
          <path d="M-70 40 L0 -40 L70 40 Z" fill="#f5f7fb" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
          <path d="M-20 40 L0 0 L20 40 Z" fill="#9aa6bd" />
          <rect x={-14} y={-20} width={28} height={10} fill="#e3122b" />
          <rect x={-5} y={-29} width={10} height={28} fill="#e3122b" />
        </g>
      </g>
      {/* contador */}
      <g transform={`translate(560 895) scale(${0.85 * rec * (1 - gam)})`} opacity={rec * (1 - gam)}>
        <rect x={-330} y={-90} width={660} height={190} rx={28} fill="#0a1830" stroke="#ffb020" strokeWidth={6} opacity={0.92} />
        <text x={0} y={22} textAnchor="middle" fontFamily={HEAD} fontSize={110} fill="#ffffff">{countTxt}</text>
        <text x={0} y={76} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={30} fill="#ffb020" letterSpacing={2}>LLEGADAS EN UN DÍA · RÉCORD</text>
      </g>
      <g opacity={gam}>
        <Pill x={540} y={880} text="SÁNCHEZ PIDE AYUDA A GAMBIA" s={gam} bg="#ffffff" color={OUT} size={36} />
      </g>
    </svg>
  );
};

/* ===================== TIEMPO ===================== */
const SPAIN = 'M6 34 L45 8 L75 13 L111 11 L165 17 L195 19 L231 20 L255 34 L306 42 L336 53 L381 57 L381 76 L351 95 L315 110 L303 125 L279 152 L276 167 L291 196 L270 213 L261 239 L237 251 L222 272 L180 273 L153 274 L125 296 L105 293 L96 277 L78 255 L63 255 L60 224 L75 194 L66 167 L78 141 L81 110 L99 87 L75 72 L39 68 L18 68 Z';
const Cloud: React.FC<{ x: number; y: number; s: number; c?: string }> = ({ x, y, s, c = '#aab4c8' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={20} rx={120} ry={46} fill={c} />
    <circle cx={-50} cy={0} r={52} fill={c} />
    <circle cx={20} cy={-24} r={66} fill={c} />
    <circle cx={80} cy={8} r={44} fill={c} />
  </g>
);

export const TiempoScene: React.FC<P> = ({ f, T, seg }) => {
  const map = pop(f, 3, 12);
  const vT = wordAt(seg, 'viento');
  const flash = Math.max(lerp(f, [vT, vT + 6], [0.8, 0], null), lerp(f, [vT + 12, vT + 16], [0.5, 0], null));
  const hasta = pop(f, wordAt(seg, 'viernes') - 4, 10);
  const bolt = f >= vT && f < vT + 18;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="tm-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b2230" />
          <stop offset="0.5" stopColor="#3a4a63" />
          <stop offset="1" stopColor="#151b26" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#tm-sky)" />
      {[0, 1, 2, 3, 4].map((i) => (
        <Cloud key={i} x={((i * 300 + T * (1.2 + i * 0.3)) % 1500) - 200} y={380 + (i % 2) * 90} s={1.2 + (i % 3) * 0.3} c={i % 2 ? '#56627a' : '#6b7690'} />
      ))}
      {bolt && (
        <path d="M760 420 L700 620 L760 620 L680 860 L820 580 L750 580 L820 420 Z" fill="#fff7a8" stroke="#ffe14d" strokeWidth={6} opacity={0.95} />
      )}
      {/* mapa España */}
      <g transform={`translate(310 540) scale(${1.15 * map})`} opacity={map}>
        <path d={SPAIN} fill="#2f6d4f" stroke="#e8f0ff" strokeWidth={5} strokeLinejoin="round" />
        <Cloud x={110} y={60} s={0.4} c="#dfe6f1" />
        <Cloud x={280} y={90} s={0.36} c="#dfe6f1" />
        <Cloud x={190} y={190} s={0.34} c="#dfe6f1" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${80 + i * 110} ${110 + (i % 2) * 90})`}>
            {[0, 1, 2].map((j) => (
              <path key={j} d={`M${j * 14} ${((T * 3 + j * 9) % 30)} l-6 14`} stroke="#7fd6ff" strokeWidth={5} strokeLinecap="round" />
            ))}
          </g>
        ))}
        <g transform={`translate(${(T * 4) % 120 - 40} 0)`} stroke="#ffffff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.85}>
          <path d="M30 170 Q 90 150 150 170 Q 190 185 170 205" />
          <path d="M200 260 Q 260 240 320 260" />
        </g>
      </g>
      {/* lluvia */}
      <g stroke="#a9d6ff" strokeWidth={4} strokeLinecap="round" opacity={0.55}>
        {Array.from({ length: 120 }).map((_, i) => {
          const x = (rnd(i) * 1300 - 100 + T * 6) % 1300 - 100;
          const y = (rnd(i + 50) * 2000 + T * (40 + rnd(i) * 20)) % 2000 - 60;
          return <path key={i} d={`M${x} ${y} l-14 46`} />;
        })}
      </g>
      {/* charcos */}
      {Array.from({ length: 6 }).map((_, i) => {
        const p = ((T + i * 9) % 30) / 30;
        return <ellipse key={i} cx={100 + i * 180} cy={1700 + (i % 2) * 60} rx={20 + p * 60} ry={6 + p * 16} fill="none" stroke="#a9d6ff" strokeWidth={3} opacity={1 - p} />;
      })}
      <Pill x={540} y={920} text="LLUVIA Y VIENTO HASTA EL VIERNES" s={hasta} bg="#ffe14d" color={OUT} size={36} rot={-2} />
      <rect width={1080} height={1920} fill="#ffffff" opacity={flash} />
    </svg>
  );
};

/* ===================== BEBÉS ===================== */
const Stork: React.FC<{ x: number; y: number; T: number }> = ({ x, y, T }) => {
  const flap = Math.sin(T * 0.45) * 30;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform={`rotate(${-flap} 0 -10)`}>
        <path d="M-10 -10 Q -60 -120 -170 -110 Q -100 -60 -40 0 Z" fill="#ffffff" stroke={OUT} strokeWidth={6} />
        <path d="M-170 -110 Q -140 -90 -120 -70 L -150 -98 Z" fill={OUT} />
      </g>
      <ellipse cx={0} cy={0} rx={90} ry={40} fill="#ffffff" stroke={OUT} strokeWidth={6} />
      <path d="M-80 0 Q -110 30 -150 30" stroke={OUT} strokeWidth={5} fill="none" />
      <path d="M70 -20 Q 110 -60 140 -60" stroke={OUT} strokeWidth={22} strokeLinecap="round" fill="none" />
      <path d="M70 -20 Q 110 -60 140 -60" stroke="#ffffff" strokeWidth={14} strokeLinecap="round" fill="none" />
      <circle cx={150} cy={-62} r={24} fill="#ffffff" stroke={OUT} strokeWidth={6} />
      <circle cx={156} cy={-68} r={5} fill={OUT} />
      <path d="M170 -64 L250 -48 L172 -52 Z" fill="#ff8a1e" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      <path d="M240 -50 Q 250 0 230 40" stroke={OUT} strokeWidth={4} fill="none" />
      {/* hatillo */}
      <g transform={`translate(225 ${70 + Math.sin(T * 0.3) * 6}) rotate(${Math.sin(T * 0.3) * 8})`}>
        <path d="M-40 -30 Q 0 -60 40 -30 Q 50 30 0 46 Q -50 30 -40 -30 Z" fill="#ffd6e8" stroke={OUT} strokeWidth={5} />
        <circle cx={0} cy={-8} r={18} fill="#ffd2a8" stroke={OUT} strokeWidth={4} />
        <path d="M-6 -6 q6 6 12 0" stroke={OUT} strokeWidth={3} fill="none" />
        <path d="M-40 -30 Q 0 -10 40 -30" stroke={OUT} strokeWidth={4} fill="none" />
      </g>
      <g transform={`rotate(${flap} 0 -10)`}>
        <path d="M10 -10 Q 50 -130 160 -130 Q 100 -70 40 0 Z" fill="#f2f5fb" stroke={OUT} strokeWidth={6} />
        <path d="M160 -130 Q 130 -105 112 -86 L 140 -118 Z" fill={OUT} />
      </g>
      <path d="M-60 30 L -110 80 M -40 34 L -86 90" stroke="#ff8a1e" strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

export const BebesScene: React.FC<P> = ({ f, T, seg }) => {
  const sx = lerp(f, [0, 150], [1300, -500], null);
  const chartT = wordAt(seg, 'suben');
  const ch = pop(f, chartT - 6, 12);
  const grow = lerp(f, [chartT, chartT + 18], [0, 1]);
  const decT = wordAt(seg, 'decada');
  const dec = pop(f, decT - 2, 9);
  const fiesta = wordAt(seg, 'fiesta');
  const pan = pop(f, wordAt(seg, 'panales') - 2, 10);
  const bars = [0.82, 0.74, 0.7, 0.66];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="bb-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffb7d5" />
          <stop offset="0.5" stopColor="#bfd8ff" />
          <stop offset="1" stopColor="#8fb2f0" />
        </linearGradient>
        <linearGradient id="bb-bar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7d8fb3" />
          <stop offset="1" stopColor="#4f5f80" />
        </linearGradient>
        <linearGradient id="bb-up" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4dff9a" />
          <stop offset="1" stopColor="#0ea85a" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#bb-sky)" />
      {Array.from({ length: 10 }).map((_, i) => {
        const x = (rnd(i + 4) * 1300 + T * (0.6 + rnd(i))) % 1300 - 120;
        return <Cloud key={i} x={x} y={420 + rnd(i * 9) * 1300} s={0.5 + rnd(i * 2) * 0.6} c="#ffffff" />;
      })}
      <Stork x={sx} y={560} T={T} />
      {/* gráfica */}
      <g transform={`translate(575 665) scale(${0.9 * ch})`} opacity={ch}>
        <rect x={-20} y={-40} width={480} height={360} rx={26} fill="#ffffff" opacity={0.9} stroke={OUT} strokeWidth={6} />
        <text x={220} y={0} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill={OUT}>NACIMIENTOS EN ESPAÑA</text>
        {bars.map((b, i) => (
          <g key={i}>
            <rect x={20 + i * 85} y={280 - b * 220} width={60} height={b * 220} rx={8} fill="url(#bb-bar)" stroke={OUT} strokeWidth={4} />
            <text x={50 + i * 85} y={305} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={20} fill={OUT}>{2021 + i}</text>
          </g>
        ))}
        <rect x={20 + 4 * 85} y={280 - (0.66 + 0.1 * grow) * 220} width={60} height={(0.66 + 0.1 * grow) * 220} rx={8} fill="url(#bb-up)" stroke={OUT} strokeWidth={5} />
        <text x={50 + 4 * 85} y={305} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={20} fill="#0ea85a">2025</text>
        <g transform={`translate(${390} ${100 - grow * 30}) scale(${grow})`}>
          <path d="M-30 30 L0 -20 L30 30 Z" fill="#0ea85a" stroke={OUT} strokeWidth={4} />
        </g>
      </g>
      <g transform={`translate(290 760) scale(${pop(f, chartT + 6, 7)}) rotate(-6)`}>
        <text x={0} y={0} textAnchor="middle" fontFamily={HEAD} fontSize={140} fill="#0ea85a" stroke={OUT} strokeWidth={9} paintOrder="stroke">+1,2%</text>
      </g>
      <Pill x={540} y={530} text="PRIMERA SUBIDA EN 10 AÑOS" s={dec} bg="#0ea85a" size={40} />
      {/* chupetes y pañales */}
      <g opacity={pan}>
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${130 + i * 80} ${880 + Math.sin(T * 0.2 + i) * 14}) rotate(${Math.sin(T * 0.1 + i) * 20}) scale(${pan})`}>
            <path d="M-34 -16 L34 -16 L26 20 Q 0 32 -26 20 Z" fill="#ffffff" stroke={OUT} strokeWidth={4} />
            <rect x={-30} y={-22} width={60} height={10} rx={4} fill="#7fd6ff" stroke={OUT} strokeWidth={3} />
          </g>
        ))}
      </g>
      {/* confeti */}
      {f >= fiesta - 2 &&
        Array.from({ length: 70 }).map((_, i) => {
          const g = f - fiesta + 2;
          const x = 540 + (rnd(i) - 0.5) * 60 + (rnd(i + 1) - 0.5) * g * 26;
          const y = 900 - g * (18 * rnd(i + 2) + 6) + g * g * 0.45;
          const cols = ['#ff2d55', '#ffe14d', '#4dff9a', '#5ff0ff', '#7a5cff'];
          return <rect key={i} x={x} y={y} width={16} height={9} rx={2} fill={cols[i % 5]} transform={`rotate(${g * 14 + i * 30} ${x} ${y})`} />;
        })}
    </svg>
  );
};

/* ===================== IRÁN ===================== */
export const IranScene: React.FC<P> = ({ f, T, seg }) => {
  const map = pop(f, 2, 14);
  const kT = wordAt(seg, 'kuwait');
  const bT = wordAt(seg, 'barein');
  const rT = wordAt(seg, 'respuesta');
  const res = pop(f, rT - 2, 10);
  const launch = { x: 820, y: 640 };
  const kw = { x: 380, y: 560 };
  const bh = { x: 560, y: 790 };
  const arc = (a: { x: number; y: number }, b: { x: number; y: number }, p: number, k: string) => {
    const cx = (a.x + b.x) / 2;
    const cy = Math.min(a.y, b.y) - 170;
    const pt = (t: number) => ({
      x: (1 - t) * (1 - t) * a.x + 2 * (1 - t) * t * cx + t * t * b.x,
      y: (1 - t) * (1 - t) * a.y + 2 * (1 - t) * t * cy + t * t * b.y,
    });
    const n = 30;
    let d = '';
    for (let i = 0; i <= n * p; i++) {
      const q = pt(i / n);
      d += `${i === 0 ? 'M' : 'L'}${q.x} ${q.y} `;
    }
    const h = pt(p);
    return (
      <g key={k}>
        <path d={d} fill="none" stroke="#ff3b4e" strokeWidth={6} strokeDasharray="14 10" />
        {p < 1 && p > 0 && <circle cx={h.x} cy={h.y} r={12} fill="#ffe14d" />}
      </g>
    );
  };
  const boom = (pt: { x: number; y: number }, t0: number, k: string) => {
    const g = f - t0;
    if (g < 0) return null;
    return (
      <g key={k} transform={`translate(${pt.x} ${pt.y})`}>
        <circle r={20 + Math.min(g, 20) * 4} fill="#ff6a00" opacity={Math.max(0, 0.7 - g / 30)} />
        <circle r={14} fill="#ff3b4e" />
        <circle r={14 + (g % 20) * 3} fill="none" stroke="#ff3b4e" strokeWidth={4} opacity={1 - (g % 20) / 20} />
      </g>
    );
  };
  const pk = lerp(f, [kT - 10, kT + 8], [0, 1], null);
  const pb = lerp(f, [bT - 10, bT + 8], [0, 1], null);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <radialGradient id="ir-bg" cx="50%" cy="40%" r="80%">
          <stop offset="0" stopColor="#3a0d14" />
          <stop offset="0.6" stopColor="#150409" />
          <stop offset="1" stopColor="#050104" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ir-bg)" />
      {/* radar */}
      <g transform="translate(540 660)" opacity={0.35}>
        {[120, 240, 360, 480].map((r) => <circle key={r} r={r} fill="none" stroke="#ff3b4e" strokeWidth={2} />)}
        <path d="M-520 0 H520 M0 -520 V520" stroke="#ff3b4e" strokeWidth={1.5} />
        <g transform={`rotate(${T * 3})`}>
          <path d="M0 0 L480 0 A480 480 0 0 0 415 -240 Z" fill="#ff3b4e" opacity={0.35} />
        </g>
      </g>
      <g opacity={map} transform="translate(0 70)">
        {/* Irán */}
        <path d="M480 470 L620 440 L760 470 L920 450 L1100 470 L1100 860 L900 880 L800 820 L720 760 L640 700 L560 620 L470 560 Z" fill="#4a2a2a" stroke="#ff8a8a" strokeWidth={4} />
        {/* Golfo */}
        <path d="M400 560 L470 560 L560 620 L640 700 L720 760 L800 820 L900 880 L760 930 L640 900 L560 860 L500 800 L430 700 Z" fill="#0d2238" stroke="#3b6b9a" strokeWidth={3} />
        {/* Península arábiga */}
        <path d="M-20 520 L300 520 L400 560 L430 700 L500 800 L560 860 L640 900 L760 930 L800 1000 L-20 1000 Z" fill="#3a2a22" stroke="#ff8a8a" strokeWidth={4} />
        <ellipse cx={bh.x} cy={bh.y} rx={12} ry={18} fill="#3a2a22" stroke="#ff8a8a" strokeWidth={3} />
        <text x={900} y={560} textAnchor="middle" fontFamily={HEAD} fontSize={64} fill="#ffb3b3" letterSpacing={4}>IRÁN</text>
        <text x={kw.x - 10} y={kw.y - 30} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill="#ffffff" opacity={f >= kT - 6 ? 1 : 0.4}>KUWAIT</text>
        <text x={bh.x - 110} y={bh.y + 14} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill="#ffffff" opacity={f >= bT - 6 ? 1 : 0.4}>BARÉIN</text>
        <circle cx={launch.x} cy={launch.y} r={10} fill="#ffe14d" />
        {pk > 0 && arc(launch, kw, pk, 'a1')}
        {pb > 0 && arc(launch, bh, pb, 'a2')}
        {boom(kw, kT + 8, 'b1')}
        {boom(bh, bT + 8, 'b2')}
        <g transform={`translate(${kw.x} ${kw.y + 50})`} opacity={f >= kT + 8 ? 1 : 0}>
          <rect x={-90} y={-18} width={180} height={36} rx={18} fill="#1a2440" stroke="#5ff0ff" strokeWidth={3} />
          <text x={0} y={9} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={20} fill="#5ff0ff">BASE DE EE. UU.</text>
        </g>
      </g>
      <Pill x={540} y={930} text="RESPUESTA A ATAQUES DE EE. UU." s={res} bg="#ffffff" color={OUT} size={36} />
      <rect width={1080} height={1920} fill="#ff0022" opacity={0.06 + 0.04 * Math.sin(T * 0.2)} />
    </svg>
  );
};

/* ===================== CHINA ===================== */
const Jet: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d="M-60 -6 L-160 -120 L-120 -120 L20 -10 Z" fill="#c9d2e0" stroke={OUT} strokeWidth={5} />
    <path d="M-250 -10 Q -250 -40 -200 -42 L 240 -42 Q 300 -40 320 -10 Q 300 20 240 22 L -200 22 Q -250 20 -250 -10 Z" fill="#ffffff" stroke={OUT} strokeWidth={6} />
    <path d="M-250 -10 L -300 -100 L -250 -100 L -190 -40 Z" fill="#2f5bd8" stroke={OUT} strokeWidth={5} />
    <path d="M-200 0 L 240 0" stroke="#2f5bd8" strokeWidth={10} />
    {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={-150 + i * 30} cy={-22} r={6} fill="#2a3a5a" />)}
    <path d="M270 -32 Q 296 -30 306 -14 L 276 -14 Z" fill="#2a3a5a" />
    <path d="M-60 10 L-170 120 L-130 120 L20 16 Z" fill="#dfe6f1" stroke={OUT} strokeWidth={5} />
    <ellipse cx={-70} cy={52} rx={40} ry={16} fill="#9aa6bd" stroke={OUT} strokeWidth={4} />
  </g>
);

export const ChinaScene: React.FC<P> = ({ f, T, seg }) => {
  const aT = wordAt(seg, 'avion');
  const px = lerp(f, [0, aT + 6], [1400, 560]);
  const py = lerp(f, [0, aT + 6], [480, 700]);
  const pr = lerp(f, [0, aT + 6], [-10, 0]);
  const hT = wordAt(seg, 'abrazo');
  const tres = pop(f, wordAt(seg, 'tres') - 3, 8);
  const put = pop(f, wordAt(seg, 'putin') - 2, 8);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="ch-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff9a5a" />
          <stop offset="0.45" stopColor="#ffcf8a" />
          <stop offset="0.6" stopColor="#9fc4ff" />
          <stop offset="1" stopColor="#4a6aa8" />
        </linearGradient>
        <radialGradient id="ch-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fff3c0" />
          <stop offset="1" stopColor="#fff3c0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ch-sky)" />
      <circle cx={220} cy={520} r={260} fill="url(#ch-sun)" opacity={0.8} />
      {/* skyline */}
      <g fill="#6a5a8a" opacity={0.7}>
        {Array.from({ length: 16 }).map((_, i) => {
          const h = 120 + rnd(i) * 260;
          return <rect key={i} x={i * 70} y={860 - h} width={58} height={h} />;
        })}
      </g>
      {/* pista */}
      <rect x={0} y={860} width={1080} height={1100} fill="#3b4256" />
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={((i * 180 - T * 6) % 1440) - 180} y={940} width={100} height={14} rx={4} fill="#ffffff" opacity={0.8} />
      ))}
      <path d="M380 860 L700 860 L1000 1920 L80 1920 Z" fill="#c8102e" opacity={lerp(f, [aT, aT + 20], [0, 0.85])} />
      <Jet x={px} y={py + Math.sin(T * 0.2) * (f < aT ? 6 : 0)} r={pr} />
      <text x={540} y={540} textAnchor="middle" fontFamily={HEAD} fontSize={44} fill="#3a1d5a" letterSpacing={6}>SHENZHEN · CUMBRE APEC</text>
      {/* corazones abrazo */}
      {f >= hT &&
        Array.from({ length: 10 }).map((_, i) => {
          const g = f - hT;
          const x = 540 + (rnd(i) - 0.5) * 500;
          const y = 900 - g * (6 + rnd(i + 3) * 6);
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${0.6 + rnd(i) * 0.8})`} opacity={Math.max(0, 1 - g / 60)}>
              <path d="M0 22 C -38 -4 -27 -36 -9 -29 C -3 -26 0 -19 0 -15 C 0 -19 3 -26 9 -29 C 27 -36 38 -4 0 22 Z" fill="#ff3b6e" stroke={OUT} strokeWidth={3} />
            </g>
          );
        })}
      <g opacity={tres}>
        <g transform={`translate(540 820) scale(${tres})`}>
          <rect x={-330} y={-90} width={660} height={180} rx={26} fill="#ffffff" stroke={OUT} strokeWidth={6} opacity={0.95} />
          <g transform={`translate(-300 -60)`}>
            <ChinaFlag x={0} y={0} w={150} h={100} />
          </g>
          <g transform={`translate(-75 -60)`}>
            <USFlag x={0} y={0} w={150} h={100} />
          </g>
          <g transform={`translate(150 -60) scale(${put})`}>
            <RussiaFlag x={0} y={0} w={150} h={100} />
          </g>
          <text x={-95} y={-6} fontFamily={HEAD} fontSize={60} fill={OUT}>+</text>
          <text x={130} y={-6} fontFamily={HEAD} fontSize={60} fill={OUT} opacity={put}>+</text>
          <text x={0} y={78} textAnchor="middle" fontFamily={HEAD} fontSize={36} fill={OUT}>REUNIÓN A TRES · JUEVES</text>
        </g>
      </g>
    </svg>
  );
};

/* ===================== VOYAGER ===================== */
const Probe: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d="M30 0 L190 60 M-20 20 L-170 80 M0 -20 L-40 -170" stroke="#c9d2e0" strokeWidth={6} />
    <rect x={180} y={50} width={40} height={40} rx={6} fill="#8a6a3a" stroke={OUT} strokeWidth={4} />
    <circle cx={-170} cy={80} r={10} fill="#c9d2e0" />
    <rect x={-40} y={-30} width={90} height={70} rx={8} fill="#c9a24a" stroke={OUT} strokeWidth={5} />
    <path d="M-40 -10 L50 -10 M-40 10 L50 10" stroke="#8a6a1a" strokeWidth={3} />
    <ellipse cx={5} cy={-70} rx={120} ry={36} fill="#f5f7fb" stroke={OUT} strokeWidth={6} />
    <ellipse cx={5} cy={-74} rx={90} ry={24} fill="#dfe6f1" />
    <path d="M5 -70 L5 -130" stroke={OUT} strokeWidth={5} />
    <circle cx={5} cy={-134} r={7} fill="#ffe14d" />
  </g>
);

export const VoyagerScene: React.FC<P> = ({ f, T, seg }) => {
  const luzT = wordAt(seg, 'luz');
  const lab = pop(f, luzT - 4, 10);
  const hT = wordAt(seg, 'veinticuatro');
  const hrs = pop(f, hT - 2, 8);
  const exT = wordAt(seg, 'ex');
  const chat = pop(f, exT - 4, 9);
  const sT = wordAt(seg, 'sigueme');
  const sig = pop(f, sT - 2, 7);
  const beam = ((f - luzT) % 50) / 50;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <radialGradient id="vy-bg" cx="60%" cy="35%" r="90%">
          <stop offset="0" stopColor="#1a1450" />
          <stop offset="0.5" stopColor="#070624" />
          <stop offset="1" stopColor="#010108" />
        </radialGradient>
        <radialGradient id="vy-neb" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ff4d9d" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ff4d9d" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="vy-neb2" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#5ff0ff" stopOpacity="0.28" />
          <stop offset="1" stopColor="#5ff0ff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="vy-earth" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#7fd6ff" />
          <stop offset="0.6" stopColor="#1f6fd8" />
          <stop offset="1" stopColor="#0a2a6a" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#vy-bg)" />
      <ellipse cx={800} cy={700} rx={500} ry={300} fill="url(#vy-neb)" />
      <ellipse cx={200} cy={1300} rx={500} ry={340} fill="url(#vy-neb2)" />
      {Array.from({ length: 160 }).map((_, i) => {
        const z = 0.2 + rnd(i + 2) * 1.2;
        const x = ((rnd(i) * 1080 - T * z * 0.8) % 1080 + 1080) % 1080;
        const y = rnd(i + 9) * 1920;
        return <circle key={i} cx={x} cy={y} r={z * 1.8} fill="#ffffff" opacity={0.3 + 0.7 * Math.abs(Math.sin(T * 0.06 + i))} />;
      })}
      {/* Tierra */}
      <g transform="translate(150 740)">
        <circle r={78} fill="url(#vy-earth)" stroke="#bfe8ff" strokeWidth={3} />
        <path d="M-40 -30 q20 -20 40 -6 q10 20 -14 30 q-30 4 -26 -24Z M10 20 q30 -10 40 10 q-10 24 -36 14Z" fill="#3fbf6a" opacity={0.9} />
        <path d="M-60 0 q40 -14 120 6" stroke="#ffffff" strokeWidth={6} opacity={0.6} fill="none" />
        <text x={0} y={120} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill="#bfe8ff">TIERRA</text>
      </g>
      {/* rayo de luz */}
      <path d="M240 740 L780 700" stroke="#5ff0ff" strokeWidth={3} strokeDasharray="8 14" opacity={0.6} />
      {f >= luzT - 10 && (
        <circle cx={240 + 540 * beam} cy={740 - 40 * beam} r={12} fill="#ffffff" stroke="#5ff0ff" strokeWidth={6} />
      )}
      <Probe x={850 + Math.sin(T * 0.03) * 10 + sig * 400} y={710 + Math.cos(T * 0.04) * 8} r={-14 + Math.sin(T * 0.02) * 4} />
      <g transform={`translate(540 580) scale(${lab})`} opacity={lab * (1 - sig)}>
        <text x={0} y={0} textAnchor="middle" fontFamily={HEAD} fontSize={86} fill="#ffe14d" stroke={OUT} strokeWidth={6} paintOrder="stroke">1 DÍA LUZ</text>
        <text x={0} y={52} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={32} fill="#ffffff">25.900 MILLONES DE KM</text>
      </g>
      <g transform={`translate(300 870) scale(${0.75 * hrs * (1 - sig)})`}>
        <circle r={70} fill="#ffffff" stroke={OUT} strokeWidth={6} />
        <path d={`M0 0 L0 -48 M0 0 L${Math.sin(T * 0.3) * 36} ${-Math.cos(T * 0.3) * 36}`} stroke={OUT} strokeWidth={8} strokeLinecap="round" />
        <text x={0} y={120} textAnchor="middle" fontFamily={HEAD} fontSize={48} fill="#ffffff" stroke={OUT} strokeWidth={4} paintOrder="stroke">24 H</text>
      </g>
      {/* chat */}
      <g transform={`translate(760 880) scale(${0.9 * chat * (1 - sig)})`}>
        <path d="M-200 -60 Q -200 -90 -170 -90 L 170 -90 Q 200 -90 200 -60 L 200 40 Q 200 70 170 70 L -120 70 L -170 110 L -160 70 Q -200 70 -200 40 Z" fill="#ffffff" stroke={OUT} strokeWidth={6} />
        <text x={0} y={-30} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={30} fill={OUT}>TU EX</text>
        <text x={0} y={22} textAnchor="middle" fontFamily={BODY} fontWeight={700} fontSize={26} fill="#5e6a82">escribiendo</text>
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={110 + i * 20} cy={14} r={6} fill="#5e6a82" opacity={Math.floor(T / 6) % 3 === i ? 1 : 0.3} />
        ))}
      </g>
      {/* síguenos */}
      <g transform={`translate(540 720) scale(${sig}) rotate(${-4 + Math.sin(T * 0.3) * 2})`} opacity={sig}>
        <text x={0} y={0} textAnchor="middle" fontFamily={HEAD} fontSize={120} fill="#ffffff" stroke={OUT} strokeWidth={10} paintOrder="stroke">¡SÍGUEME!</text>
        <g transform={`translate(0 110) scale(${1 + 0.06 * Math.sin(T * 0.5)})`}>
          <rect x={-190} y={-52} width={380} height={104} rx={52} fill="#ff2d55" stroke={OUT} strokeWidth={7} />
          <text x={0} y={24} textAnchor="middle" fontFamily={HEAD} fontSize={64} fill="#ffffff">+ SEGUIR</text>
        </g>
      </g>
      {f >= sT &&
        Array.from({ length: 16 }).map((_, i) => {
          const g = f - sT;
          const x = 100 + rnd(i) * 880;
          const y = 1100 - g * (5 + rnd(i + 3) * 8);
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${0.7 + rnd(i) * 0.9}) rotate(${Math.sin(g * 0.1 + i) * 20})`} opacity={Math.max(0, 1 - g / 70)}>
              <path d="M0 22 C -38 -4 -27 -36 -9 -29 C -3 -26 0 -19 0 -15 C 0 -19 3 -26 9 -29 C 27 -36 38 -4 0 22 Z" fill="#ff3b6e" stroke={OUT} strokeWidth={3} />
            </g>
          );
        })}
    </svg>
  );
};

/* ======================================================================
   BIBLIOTECA 2026-11-19: Shenzhen (Xi-Putin), préstamo UE, decretos, huelga
   ====================================================================== */
export const UkraineFlag: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g>
    <rect x={x} y={y} width={w} height={h / 2} fill="#0057b7" />
    <rect x={x} y={y + h / 2} width={w} height={h / 2} fill="#ffd700" />
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={OUT} strokeWidth={5} />
  </g>
);
export const EUFlag: React.FC<{ x: number; y: number; w: number; h: number; spin?: number }> = ({ x, y, w, h, spin = 0 }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill="#003399" stroke={OUT} strokeWidth={5} />
    {Array.from({ length: 12 }).map((_, i) => {
      const a = (i / 12) * Math.PI * 2 + spin;
      const r = h * 0.33;
      return <polygon key={i} points={star(x + w / 2 + Math.cos(a) * r, y + h / 2 + Math.sin(a) * r, h * 0.065)} fill="#ffcc00" />;
    })}
  </g>
);
export const SpainFlag: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill="#c60b1e" />
    <rect x={x} y={y + h / 4} width={w} height={h / 2} fill="#ffc400" />
    <rect x={x + w * 0.22} y={y + h * 0.36} width={w * 0.12} height={h * 0.28} rx={3} fill="#c60b1e" opacity={0.85} />
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={OUT} strokeWidth={5} />
  </g>
);
function star(cx: number, cy: number, r: number) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 ? r * 0.45 : r;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    pts.push(`${cx + Math.cos(a) * rr},${cy + Math.sin(a) * rr}`);
  }
  return pts.join(' ');
}

const Card: React.FC<{ x: number; y: number; w: number; h: number; s: number; children?: React.ReactNode; bg?: string; rot?: number }> = ({ x, y, w, h, s, children, bg = '#ffffff', rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={Math.min(1, s * 1.5)}>
    <rect x={-w / 2 + 10} y={-h / 2 + 12} width={w} height={h} rx={26} fill={OUT} opacity={0.45} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill={bg} stroke={OUT} strokeWidth={6} />
    {children}
  </g>
);

const Stamp: React.FC<{ x: number; y: number; text: string; s: number; color: string; rot?: number; size?: number }> = ({ x, y, text, s, color, rot = -8, size = 64 }) => {
  const w = text.length * size * 0.55 + 60;
  const sc = s > 0 ? 1 + (1 - s) * 1.6 : 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc})`} opacity={Math.min(1, s * 2)}>
      <rect x={-w / 2} y={-size * 0.8} width={w} height={size * 1.5} rx={14} fill="rgba(255,255,255,0.88)" stroke={color} strokeWidth={10} />
      <rect x={-w / 2 + 12} y={-size * 0.8 + 12} width={w - 24} height={size * 1.5 - 24} rx={8} fill="none" stroke={color} strokeWidth={3} />
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={HEAD} fontSize={size} fill={color} letterSpacing={3}>{text}</text>
    </g>
  );
};

const fmtCount = (v: number) => Math.round(v).toLocaleString('es-ES').replace(/,/g, '.');

/* ===================== SHENZHEN: XI Y PUTIN ===================== */
export const ShenzhenScene: React.FC<P> = ({ f, T, seg }) => {
  const xiT = wordAt(seg, 'shi');
  const puT = wordAt(seg, 'putin');
  const reT = wordAt(seg, 'reunen');
  const esT = wordAt(seg, 'estable');
  const juT = wordAt(seg, 'jueves');
  const kiT = wordAt(seg, 'kiev');
  const sXi = pop(f, xiT - 2, 9), sPu = pop(f, puT - 2, 9);
  const shake = pop(f, reT, 7);
  const est = pop(f, esT - 2, 9);
  const ju = pop(f, juT - 2, 9);
  const us = lerp(f, [juT + 4, juT + 22], [1300, 0]);
  const ki = pop(f, kiT - 3, 9);
  const phase2 = lerp(f, [juT - 4, juT + 6], [1, 0], null);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="sz-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#08051f" />
          <stop offset="0.45" stopColor="#2a0f4f" />
          <stop offset="0.62" stopColor="#7a1e5a" />
          <stop offset="0.66" stopColor="#0a1030" />
          <stop offset="1" stopColor="#030512" />
        </linearGradient>
        <linearGradient id="sz-tower" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1a2150" />
          <stop offset="0.5" stopColor="#2d3a80" />
          <stop offset="1" stopColor="#11163a" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#sz-sky)" />
      <Particles T={T} n={40} color="#ffffff" seed={11} speed={0.05} size={2.5} op={0.7} />
      {/* rascacielos con neones */}
      {Array.from({ length: 14 }).map((_, i) => {
        const w = 60 + rnd(i + 2) * 50;
        const h = 300 + rnd(i) * 520;
        const x = i * 80 - 20;
        const neon = ['#ff2d95', '#2fd8ff', '#ffe14d', '#7a5cff'][i % 4];
        return (
          <g key={i}>
            <rect x={x} y={1270 - h} width={w} height={h} fill="url(#sz-tower)" stroke="#05080f" strokeWidth={3} />
            <rect x={x} y={1270 - h} width={w} height={8} fill={neon} opacity={0.6 + 0.4 * Math.sin(T * 0.1 + i)} />
            {Array.from({ length: Math.floor(h / 40) }).map((_, j) => (
              <rect key={j} x={x + 10} y={1290 - h + j * 40} width={w - 20} height={6} fill="#ffe9a8" opacity={rnd(i * 31 + j) > 0.55 ? 0.65 : 0.12} />
            ))}
          </g>
        );
      })}
      {/* Ping An tower */}
      <path d="M520 1270 L530 420 L540 330 L550 420 L560 1270 Z" fill="#3a4a9a" stroke={OUT} strokeWidth={4} />
      <circle cx={540} cy={330} r={8} fill="#ff3b4e" opacity={Math.floor(T / 15) % 2 ? 1 : 0.3} />
      {/* agua */}
      <rect x={0} y={1270} width={1080} height={650} fill="#050a22" />
      {Array.from({ length: 10 }).map((_, i) => (
        <rect key={i} x={((i * 130 + T * 2) % 1200) - 100} y={1290 + i * 14} width={80} height={4} fill="#ff2d95" opacity={0.25} />
      ))}
      <text x={540} y={500} textAnchor="middle" fontFamily={HEAD} fontSize={42} fill="#ffd9f0" letterSpacing={6} opacity={0.9}>SHENZHEN · CUMBRE APEC</text>
      {/* fase 1: Xi y Putin */}
      <g opacity={phase2}>
        <g transform={`translate(250 700) scale(${sXi})`}>
          <Card x={0} y={0} w={330} h={260} s={1}>
            <ChinaFlag x={-115} y={-105} w={230} h={150} />
            <text x={0} y={100} textAnchor="middle" fontFamily={HEAD} fontSize={52} fill={OUT}>XI JINPING</text>
          </Card>
        </g>
        <g transform={`translate(830 700) scale(${sPu})`}>
          <Card x={0} y={0} w={330} h={260} s={1}>
            <RussiaFlag x={-115} y={-105} w={230} h={150} />
            <text x={0} y={100} textAnchor="middle" fontFamily={HEAD} fontSize={52} fill={OUT}>PUTIN</text>
          </Card>
        </g>
        {/* apretón de manos */}
        <g transform={`translate(540 ${700 + Math.sin(f * 0.6) * 6 * shake}) scale(${shake})`}>
          <circle r={82} fill="#ffe14d" stroke={OUT} strokeWidth={7} />
          <path d="M-58 8 L-20 -22 L10 -8 L48 -30 L62 0 L22 34 Q 6 44 -8 32 L-40 30 Z" fill="#ffffff" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
          <path d="M-8 6 L12 26 M4 -2 L24 18 M16 -10 L34 8" stroke={OUT} strokeWidth={5} strokeLinecap="round" />
        </g>
        <Pill x={540} y={900} text="«ESTABLE Y FIABLE»" s={est} bg="#ff2d55" size={52} rot={-2} />
      </g>
      {/* fase 2: reunión a tres */}
      <Card x={540} y={700} w={900} h={360} s={ju} bg="#ffffff">
        <g transform="translate(-390 -140)"><ChinaFlag x={0} y={0} w={220} h={145} /></g>
        <g transform={`translate(${-110 + us} -140)`}><USFlag x={0} y={0} w={220} h={145} /></g>
        <g transform="translate(170 -140)"><RussiaFlag x={0} y={0} w={220} h={145} /></g>
        <text x={-140} y={-50} textAnchor="middle" fontFamily={HEAD} fontSize={60} fill={OUT}>+</text>
        <text x={140} y={-50} textAnchor="middle" fontFamily={HEAD} fontSize={60} fill={OUT}>+</text>
        <text x={0} y={80} textAnchor="middle" fontFamily={HEAD} fontSize={70} fill={OUT}>JUEVES: REUNIÓN A TRES</text>
        <g opacity={ki}>
          <rect x={-420} y={110} width={840} height={60} rx={14} fill="#0057b7" />
          <text x={0} y={155} textAnchor="middle" fontFamily={HEAD} fontSize={44} fill="#ffd700">PREOCUPACIÓN EN KIEV Y EN EUROPA</text>
        </g>
      </Card>
    </svg>
  );
};

/* ===================== PRÉSTAMO UE A UCRANIA ===================== */
export const PrestamoScene: React.FC<P> = ({ f, T, seg }) => {
  const cT = wordAt(seg, 'cuarenta');
  const vT = wordAt(seg, 'veinticinco');
  const v2T = wordAt(seg, 'veinte');
  const unT = wordAt(seg, 'unanimidad');
  const huT = wordAt(seg, 'hungria');
  const cnt = lerp(f, [cT - 2, cT + 30], [0, 45000]);
  const big = pop(f, cT - 4, 9);
  const bar1 = lerp(f, [vT, vT + 18], [0, 1]);
  const bar2 = lerp(f, [v2T, v2T + 18], [0, 1]);
  const un = pop(f, unT - 3, 9);
  const phase2 = lerp(f, [unT - 6, unT + 2], [1, 0], null);
  const countries = ['HUNGRÍA', 'ESLOVAQUIA', 'CHEQUIA', 'BULGARIA'];
  const keys = ['hungria', 'eslovaquia', 'chequia', 'bulgaria'];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <radialGradient id="pr-bg" cx="50%" cy="35%" r="85%">
          <stop offset="0" stopColor="#1f4fc4" />
          <stop offset="0.55" stopColor="#0b1f63" />
          <stop offset="1" stopColor="#030716" />
        </radialGradient>
        <linearGradient id="pr-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fb4ff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#1b2f7a" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#pr-bg)" />
      {/* círculo de estrellas gigante */}
      <g opacity={0.35}>
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2 + T * 0.004;
          return <polygon key={i} points={star(540 + Math.cos(a) * 470, 760 + Math.sin(a) * 470, 34)} fill="#ffcc00" />;
        })}
      </g>
      {/* edificio Berlaymont estilizado */}
      <g opacity={0.55}>
        <path d="M140 1300 L300 1120 L780 1120 L940 1300 Z" fill="url(#pr-glass)" stroke="#9fc0ff" strokeWidth={3} />
        {Array.from({ length: 12 }).map((_, i) => (
          <path key={i} d={`M${300 + i * 40} 1120 L${300 + i * 40 - (i - 6) * 10} 1300`} stroke="#9fc0ff" strokeWidth={2} opacity={0.6} />
        ))}
      </g>
      <Particles T={T} n={30} color="#ffcc00" seed={21} speed={0.25} size={3} op={0.5} />
      {/* banderas */}
      <g transform={`translate(0 ${lerp(f, [0, 14], [-300, 0])})`}>
        <EUFlag x={110} y={480} w={190} h={126} spin={T * 0.01} />
        <UkraineFlag x={780} y={480} w={190} h={126} />
        <path d="M310 543 L770 543" stroke="#ffcc00" strokeWidth={8} strokeDasharray="22 16" strokeDashoffset={-T * 3} />
        <polygon points="770,523 800,543 770,563" fill="#ffcc00" />
      </g>
      <g opacity={phase2}>
        <g transform={`translate(540 750) scale(${big})`} opacity={Math.min(1, big * 1.5)}>
          <text x={6} y={10} textAnchor="middle" fontFamily={HEAD} fontSize={130} fill={OUT} opacity={0.5}>{fmtCount(cnt)} M€</text>
          <text x={0} y={0} textAnchor="middle" fontFamily={HEAD} fontSize={130} fill="#ffe14d" stroke={OUT} strokeWidth={10} paintOrder="stroke">{fmtCount(cnt)} M€</text>
          <text x={0} y={52} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={36} fill="#ffffff">PRÉSTAMO PARA 2027</text>
        </g>
        {/* barra de reparto */}
        <g transform="translate(90 845)">
          <rect x={0} y={0} width={900} height={100} rx={22} fill="rgba(255,255,255,0.15)" stroke={OUT} strokeWidth={6} />
          <rect x={0} y={0} width={500 * bar1} height={100} rx={22} fill="#ff5a3c" stroke={OUT} strokeWidth={6} />
          <rect x={500} y={0} width={400 * bar2} height={100} rx={22} fill="#2fd8ff" stroke={OUT} strokeWidth={6} />
          <g opacity={bar1}>
            <text x={250} y={62} textAnchor="middle" fontFamily={HEAD} fontSize={46} fill="#fff" stroke={OUT} strokeWidth={4} paintOrder="stroke">25.000 · ARMAS</text>
          </g>
          <g opacity={bar2}>
            <text x={700} y={62} textAnchor="middle" fontFamily={HEAD} fontSize={46} fill={OUT}>20.000 · PAÍS</text>
          </g>
        </g>
      </g>
      {/* fase 2: unanimidad y vetos */}
      <g opacity={1 - phase2}>
        <Pill x={540} y={680} text="HACE FALTA UNANIMIDAD: 27 DE 27" s={un} bg="#ffe14d" color={OUT} size={46} />
        {countries.map((c, i) => {
          const s = pop(f, wordAt(seg, keys[i]) - 2, 8);
          const x = 290 + (i % 2) * 500;
          const y = 800 + Math.floor(i / 2) * 110;
          return (
            <g key={c} transform={`translate(${x} ${y}) scale(${s})`} opacity={Math.min(1, s * 1.5)}>
              <rect x={-220} y={-44} width={440} height={88} rx={18} fill="#ffffff" stroke={OUT} strokeWidth={6} />
              <text x={-30} y={18} textAnchor="middle" fontFamily={HEAD} fontSize={50} fill={OUT}>{c}</text>
              <circle cx={170} cy={0} r={32} fill="#e3122b" stroke={OUT} strokeWidth={5} />
              <path d="M155 -15 L185 15 M185 -15 L155 15" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
            </g>
          );
        })}
      </g>
    </svg>
  );
};

/* ===================== DECRETOS EN EL CONGRESO ===================== */
export const DecretosScene: React.FC<P> = ({ f, T, seg }) => {
  const sT = wordAt(seg, 'siete');
  const cvT = wordAt(seg, 'convalida');
  const sev = pop(f, sT - 3, 9);
  const stamp = pop(f, cvT, 10);
  const items: [string, string, string][] = [
    ['ceuta', 'AYUDAS A CEUTA', '#2fd8ff'],
    ['dana', 'AFECTADOS DANA ADAM', '#7fb2ff'],
    ['urda', 'VÍCTIMAS DE URDA', '#ffb15a'],
    ['seguridad', 'SEGURIDAD FERROVIARIA', '#9cf08a'],
  ];
  const listOn = lerp(f, [wordAt(seg, 'ceuta') - 8, wordAt(seg, 'ceuta')], [0, 1], null);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <radialGradient id="dc-bg" cx="50%" cy="40%" r="85%">
          <stop offset="0" stopColor="#5a1a22" />
          <stop offset="0.6" stopColor="#24090f" />
          <stop offset="1" stopColor="#070205" />
        </radialGradient>
        <linearGradient id="dc-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a5a2b" />
          <stop offset="1" stopColor="#4a2a10" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#dc-bg)" />
      {/* hemiciclo */}
      {Array.from({ length: 6 }).map((_, r) => {
        const R = 300 + r * 85;
        const n = 12 + r * 4;
        return (
          <g key={r}>
            <path d={`M${540 - R} 1260 A ${R} ${R * 0.62} 0 0 1 ${540 + R} 1260`} fill="none" stroke="url(#dc-wood)" strokeWidth={40} opacity={0.75} />
            {Array.from({ length: n }).map((_, i) => {
              const a = Math.PI + (i + 0.5) * (Math.PI / n);
              const x = 540 + Math.cos(a) * R;
              const y = 1260 + Math.sin(a) * R * 0.62;
              const lit = rnd(r * 50 + i) < Math.min(1, f / 40);
              return <rect key={i} x={x - 11} y={y - 30} width={22} height={24} rx={6} fill={lit ? '#c8233a' : '#5a3040'} opacity={0.9} />;
            })}
          </g>
        );
      })}
      {/* tribuna */}
      <rect x={400} y={1150} width={280} height={110} rx={10} fill="url(#dc-wood)" stroke={OUT} strokeWidth={5} />
      <g transform="translate(110 480)"><SpainFlag x={0} y={0} w={140} h={92} /></g>
      <path d="M110 480 L110 650" stroke="#c9cfdb" strokeWidth={6} />
      <text x={640} y={530} textAnchor="middle" fontFamily={HEAD} fontSize={44} fill="#ffd9c8" letterSpacing={4}>DIPUTACIÓN PERMANENTE</text>
      {/* gran 7 */}
      <g transform={`translate(240 ${700 + (1 - listOn) * 60}) scale(${sev * (1 - 0.35 * listOn)})`} opacity={Math.min(1, sev * 1.5)}>
        <circle r={130} fill="#ffe14d" stroke={OUT} strokeWidth={8} />
        <text x={0} y={70} textAnchor="middle" fontFamily={HEAD} fontSize={200} fill={OUT}>7</text>
        <text x={0} y={175} textAnchor="middle" fontFamily={HEAD} fontSize={52} fill="#fff" stroke={OUT} strokeWidth={5} paintOrder="stroke">DECRETOS</text>
      </g>
      <g opacity={1 - listOn}>
        <Stamp x={700} y={760} text="CONVALIDADOS" s={stamp} color="#1f9d55" size={62} />
      </g>
      {/* lista de medidas */}
      {items.map(([k, label, col], i) => {
        const s = pop(f, wordAt(seg, k) - 3, 10);
        return (
          <g key={k} transform={`translate(${650 + (1 - s) * 400} ${615 + i * 98})`} opacity={Math.min(1, s * 1.5)}>
            <rect x={-290} y={-38} width={580} height={78} rx={16} fill="rgba(5,8,15,0.85)" stroke={col} strokeWidth={5} />
            <circle cx={-246} cy={1} r={22} fill={col} stroke={OUT} strokeWidth={4} />
            <path d="M-257 1 L-248 11 L-233 -9" stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />
            <text x={-205} y={16} fontFamily={HEAD} fontSize={42} fill="#fff">{label}</text>
          </g>
        );
      })}
    </svg>
  );
};

/* ===================== HUELGA DE TRENES ===================== */
export const HuelgaScene: React.FC<P> = ({ f, T, seg }) => {
  const dT = wordAt(seg, 'desconvocada');
  const mT = wordAt(seg, 'mes');
  const maT = wordAt(seg, 'maquinistas');
  const hT = wordAt(seg, 'horario');
  const sgT = wordAt(seg, 'sigueme');
  const stamp = pop(f, dT + 4, 10);
  const mes = pop(f, mT - 3, 9);
  const row2 = pop(f, maT - 2, 9);
  const blink = Math.floor(T / 8) % 2 ? 1 : 0.35;
  const clock = pop(f, hT - 3, 8);
  const trainX = lerp(f, [0, 40], [1300, -200]) + (f > sgT ? -lerp(f, [sgT, sgT + 30], [0, 1400]) : 0);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="hg-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0e2a5a" />
          <stop offset="0.6" stopColor="#123a72" />
          <stop offset="1" stopColor="#060d1f" />
        </linearGradient>
        <linearGradient id="hg-train" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4f6fb" />
          <stop offset="1" stopColor="#aab4c8" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#hg-bg)" />
      {/* marquesina de estación */}
      {Array.from({ length: 7 }).map((_, i) => (
        <path key={i} d={`M${i * 180 - 60} 440 Q ${i * 180 + 30} 380 ${i * 180 + 120} 440`} fill="none" stroke="#3d6bb8" strokeWidth={10} />
      ))}
      <rect x={0} y={436} width={1080} height={14} fill="#3d6bb8" />
      {Array.from({ length: 5 }).map((_, i) => (
        <g key={i}><rect x={60 + i * 240} y={450} width={18} height={800} fill="#2a4f8f" /><circle cx={69 + i * 240} cy={470} r={14} fill="#ffe9a8" opacity={0.8} /></g>
      ))}
      {/* tren */}
      <g transform={`translate(${trainX} 1110)`}>
        <path d="M0 0 L1200 0 L1200 150 L0 150 Q -160 150 -200 90 Q -170 10 0 0 Z" fill="url(#hg-train)" stroke={OUT} strokeWidth={6} />
        <rect x={-150} y={20} width={130} height={50} rx={18} fill="#0b1630" />
        {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={40 + i * 125} y={25} width={90} height={55} rx={10} fill="#0b1630" />)}
        <rect x={-180} y={98} width={1380} height={18} fill="#7a2bd6" />
      </g>
      <rect x={0} y={1260} width={1080} height={20} fill="#c9cfdb" />
      <rect x={0} y={1262} width={1080} height={6} fill="#ffe14d" />
      {/* panel de salidas */}
      <g transform="translate(540 700)">
        <rect x={-460} y={-200} width={920} height={400} rx={24} fill="#05080f" stroke="#2a3350" strokeWidth={10} />
        <rect x={-440} y={-180} width={880} height={56} rx={8} fill="#11182c" />
        <text x={-420} y={-138} fontFamily="DejaVu Sans Mono, monospace" fontWeight="bold" fontSize={34} fill="#ffb000">DÍA</text>
        <text x={-160} y={-138} fontFamily="DejaVu Sans Mono, monospace" fontWeight="bold" fontSize={34} fill="#ffb000">ESTADO</text>
        {/* fila 1 */}
        <g transform="translate(0 -50)">
          <text x={-420} y={14} fontFamily="DejaVu Sans Mono, monospace" fontWeight="bold" fontSize={46} fill="#ffe14d">JUE 19</text>
          <text x={-160} y={14} fontFamily="DejaVu Sans Mono, monospace" fontWeight="bold" fontSize={46} fill={stamp > 0.5 ? '#4dff88' : '#ff4d4d'}>{stamp > 0.5 ? 'HAY SERVICIO' : 'HUELGA'}</text>
        </g>
        {/* fila 2 */}
        <g transform="translate(0 50)" opacity={row2}>
          <text x={-420} y={14} fontFamily="DejaVu Sans Mono, monospace" fontWeight="bold" fontSize={46} fill="#ffe14d">LUN 23</text>
          <text x={-160} y={14} fontFamily="DejaVu Sans Mono, monospace" fontWeight="bold" fontSize={46} fill="#ff4d4d" opacity={blink}>HUELGA SEMAF</text>
        </g>
        <g transform="translate(0 140)" opacity={mes * (1 - row2)}>
          <text x={0} y={14} textAnchor="middle" fontFamily="DejaVu Sans Mono, monospace" fontWeight="bold" fontSize={34} fill="#2fd8ff">ADIF REVISA PLANTILLAS EN 1 MES</text>
        </g>
        <g transform="translate(0 140)" opacity={row2}>
          <text x={0} y={14} textAnchor="middle" fontFamily="DejaVu Sans Mono, monospace" fontWeight="bold" fontSize={34} fill="#ff9a9a">MAQUINISTAS MANTIENEN EL PARO</text>
        </g>
      </g>
      <Stamp x={560} y={770} text="DESCONVOCADA" s={stamp * (1 - row2)} color="#1f9d55" size={56} rot={-7} />
      {/* reloj del horario */}
      <g transform={`translate(905 ${560}) scale(${clock})`} opacity={Math.min(1, clock * 1.5)}>
        <circle r={78} fill="#ffffff" stroke={OUT} strokeWidth={8} />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return <path key={i} d={`M${Math.cos(a) * 60} ${Math.sin(a) * 60} L${Math.cos(a) * 70} ${Math.sin(a) * 70}`} stroke={OUT} strokeWidth={5} />;
        })}
        <path d={`M0 0 L${Math.sin((f - hT) * 0.4) * 52} ${-Math.cos((f - hT) * 0.4) * 52}`} stroke="#e3122b" strokeWidth={8} strokeLinecap="round" />
        <path d={`M0 0 L${Math.sin((f - hT) * 0.05) * 34} ${-Math.cos((f - hT) * 0.05) * 34}`} stroke={OUT} strokeWidth={10} strokeLinecap="round" />
        <circle r={9} fill={OUT} />
        <text x={0} y={120} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill="#ffe14d" stroke={OUT} strokeWidth={4} paintOrder="stroke">×2</text>
      </g>
    </svg>
  );
};

/* ======================================================================
   BIBLIOTECA 2026-11-20: cumbre a tres, cara a cara, CIJ-Myanmar, récord en bolsa
   ====================================================================== */
const Lantern: React.FC<{ x: number; y: number; T: number; i: number }> = ({ x, y, T, i }) => {
  const sw = Math.sin(T * 0.05 + i) * 4;
  return (
    <g transform={`translate(${x} ${y}) rotate(${sw})`}>
      <path d="M0 -80 L0 -30" stroke="#d4a84a" strokeWidth={4} />
      <ellipse cx={0} cy={10} rx={46} ry={40} fill="#e0242f" stroke={OUT} strokeWidth={5} />
      <ellipse cx={0} cy={10} rx={20} ry={40} fill="none" stroke="#8a0f17" strokeWidth={3} />
      <rect x={-22} y={-34} width={44} height={10} fill="#ffcf4a" stroke={OUT} strokeWidth={3} />
      <rect x={-22} y={46} width={44} height={10} fill="#ffcf4a" stroke={OUT} strokeWidth={3} />
      <path d="M-8 56 L-8 86 M0 56 L0 92 M8 56 L8 86" stroke="#ffcf4a" strokeWidth={3} />
      <circle cx={0} cy={10} r={60} fill="#ff6a3c" opacity={0.18 + 0.08 * Math.sin(T * 0.2 + i)} />
    </g>
  );
};

/* ===================== CUMBRE TRUMP-XI-PUTIN ===================== */
export const CumbreScene: React.FC<P> = ({ f, T, seg }) => {
  const tT = wordAt(seg, 'trump'), xT = wordAt(seg, 'shi'), pT = wordAt(seg, 'putin');
  const prT = wordAt(seg, 'primera');
  const oT = wordAt(seg, 'ochenta'), ceT = wordAt(seg, 'cerrada');
  const fT = wordAt(seg, 'firman'), nT = wordAt(seg, 'nucleares'), peT = wordAt(seg, 'petroleo'), onT = wordAt(seg, 'onu');
  const uT = wordAt(seg, 'ucrania');
  const phA = lerp(f, [oT - 8, oT], [1, 0], null);
  const phB = lerp(f, [oT - 6, oT + 4], [0, 1], null) * lerp(f, [fT - 8, fT], [1, 0], null);
  const doc = pop(f, fT - 4, 10);
  const mins = lerp(f, [oT, oT + 24], [0, 80]);
  const door = lerp(f, [ceT - 2, ceT + 10], [0, 1]);
  const flags = [
    { k: tT, el: <USFlag x={-110} y={-120} w={220} h={145} />, n: 'TRUMP', x: 190 },
    { k: xT, el: <ChinaFlag x={-110} y={-120} w={220} h={145} />, n: 'XI JINPING', x: 540 },
    { k: pT, el: <RussiaFlag x={-110} y={-120} w={220} h={145} />, n: 'PUTIN', x: 890 },
  ];
  const items = [
    { k: nT, t: 'ARMAS NUCLEARES' },
    { k: peT, t: 'PETRÓLEO' },
    { k: onT, t: 'REFORMA DE LA ONU' },
  ];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <radialGradient id="cu-bg" cx="50%" cy="40%" r="85%">
          <stop offset="0" stopColor="#8a1a22" />
          <stop offset="0.55" stopColor="#3a0a14" />
          <stop offset="1" stopColor="#0a0306" />
        </radialGradient>
        <linearGradient id="cu-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe08a" />
          <stop offset="1" stopColor="#b07a1e" />
        </linearGradient>
        <linearGradient id="cu-table" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a2a14" />
          <stop offset="1" stopColor="#2a1208" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#cu-bg)" />
      {/* columnas doradas y celosía */}
      {[60, 1020].map((x, i) => (
        <g key={i}>
          <rect x={x - 34} y={380} width={68} height={1000} fill="url(#cu-gold)" stroke={OUT} strokeWidth={5} />
          {Array.from({ length: 8 }).map((_, j) => <rect key={j} x={x - 34} y={420 + j * 120} width={68} height={10} fill="#7a4a10" opacity={0.6} />)}
        </g>
      ))}
      <g opacity={0.18} stroke="#ffcf4a" strokeWidth={3} fill="none">
        {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={140 + i * 90} y={1040} width={70} height={70} transform={`rotate(45 ${175 + i * 90} 1075)`} />)}
      </g>
      {[180, 400, 680, 900].map((x, i) => <Lantern key={i} x={x} y={430 + (i % 2) * 30} T={T} i={i} />)}
      <Particles T={T} n={26} color="#ffcf4a" seed={41} speed={0.15} size={3} op={0.45} />
      {/* mesa redonda */}
      <ellipse cx={540} cy={1240} rx={520} ry={90} fill="url(#cu-table)" stroke={OUT} strokeWidth={6} />
      <ellipse cx={540} cy={1226} rx={480} ry={64} fill="#7a3a1a" opacity={0.5} />
      <text x={540} y={1300} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill="#ffd9a0" letterSpacing={6} opacity={0.6}>SHENZHEN · CUMBRE APEC</text>
      {/* fase A: los tres */}
      <g opacity={phA}>
        {flags.map((g, i) => {
          const s = pop(f, g.k - 2, 9);
          return (
            <g key={i} transform={`translate(${g.x} ${700 + Math.sin(T * 0.08 + i) * 6}) scale(${s})`} opacity={Math.min(1, s * 1.5)}>
              <rect x={-140} y={-150} width={280} height={250} rx={24} fill="#fff8ea" stroke={OUT} strokeWidth={6} />
              {g.el}
              <text x={0} y={72} textAnchor="middle" fontFamily={HEAD} fontSize={g.n.length > 6 ? 42 : 50} fill={OUT}>{g.n}</text>
            </g>
          );
        })}
        <Pill x={540} y={890} text="JUNTOS POR PRIMERA VEZ" s={pop(f, prT - 3, 9)} bg="#ffcf4a" color={OUT} size={50} rot={-2} />
      </g>
      {/* fase B: 80 minutos a puerta cerrada */}
      <g opacity={phB}>
        <g transform="translate(320 720)">
          <circle r={170} fill="#fff8ea" stroke={OUT} strokeWidth={8} />
          <path d={`M0 0 L0 -170 A170 170 0 ${mins > 60 ? 1 : 0} 1 ${170 * Math.sin((mins / 60) * Math.PI * 2 * 0.75)} ${-170 * Math.cos((mins / 60) * Math.PI * 2 * 0.75)} Z`} fill="#e0242f" opacity={0.85} />
          <circle r={120} fill="#fff8ea" />
          <text x={0} y={30} textAnchor="middle" fontFamily={HEAD} fontSize={110} fill={OUT}>{Math.round(mins)}</text>
          <text x={0} y={84} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={32} fill={OUT}>MINUTOS</text>
        </g>
        {/* puerta */}
        <g transform="translate(780 720)">
          <rect x={-140} y={-190} width={280} height={360} rx={12} fill="#2a1208" stroke={OUT} strokeWidth={7} />
          <g transform={`translate(-130 0) scale(${0.15 + 0.85 * door} 1) translate(130 0)`}>
            <rect x={-130} y={-180} width={130} height={340} fill="#a8551e" stroke={OUT} strokeWidth={5} />
          </g>
          <g transform={`translate(130 0) scale(${0.15 + 0.85 * door} 1) translate(-130 0)`}>
            <rect x={0} y={-180} width={130} height={340} fill="#a8551e" stroke={OUT} strokeWidth={5} />
          </g>
          <circle cx={-18} cy={0} r={10} fill="#ffcf4a" opacity={door} />
          <circle cx={18} cy={0} r={10} fill="#ffcf4a" opacity={door} />
          <g opacity={door}>
            <rect x={-120} y={-260} width={240} height={56} rx={12} fill="#e0242f" stroke={OUT} strokeWidth={5} />
            <text x={0} y={-218} textAnchor="middle" fontFamily={HEAD} fontSize={36} fill="#fff">PUERTA CERRADA</text>
          </g>
        </g>
      </g>
      {/* fase C: la declaración */}
      <Card x={540} y={720} w={860} h={420} s={doc} bg="#fff8ea">
        <text x={0} y={-150} textAnchor="middle" fontFamily={HEAD} fontSize={56} fill={OUT}>DECLARACIÓN CONJUNTA</text>
        <path d="M-380 -122 H380" stroke="#e0242f" strokeWidth={5} />
        {items.map((it, i) => {
          const s = pop(f, it.k - 3, 10);
          return (
            <g key={i} transform={`translate(-330 ${-70 + i * 68})`} opacity={Math.min(1, s * 1.4)}>
              <rect x={-24} y={-26} width={48} height={48} rx={10} fill="#2fbf71" stroke={OUT} strokeWidth={5} transform={`scale(${s})`} />
              <path d="M-12 0 L-3 10 L14 -12" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`scale(${s})`} />
              <text x={50} y={14} fontFamily={HEAD} fontSize={46} fill={OUT}>{it.t}</text>
            </g>
          );
        })}
        <g opacity={Math.min(1, pop(f, uT - 3, 10) * 1.4)}>
          <path d="M-380 128 H380" stroke={OUT} strokeWidth={3} strokeDasharray="10 10" opacity={0.4} />
          <g transform="translate(-260 160)"><UkraineFlag x={-60} y={-24} w={92} h={60} /></g>
          <text x={-170} y={176} fontFamily={HEAD} fontSize={42} fill="#0057b7">UCRANIA</text>
        </g>
        <Stamp x={170} y={160} text="NI SE MENCIONA" s={pop(f, uT + 4, 8)} color="#e0242f" rot={-6} size={44} />
      </Card>
    </svg>
  );
};

/* ===================== CARA A CARA ===================== */
const TopicTile: React.FC<{ x: number; y: number; s: number; label: string; icon: string; col: string }> = ({ x, y, s, label, icon, col }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={Math.min(1, s * 1.5)}>
    <rect x={-150} y={-46} width={300} height={92} rx={22} fill={OUT} opacity={0.4} transform="translate(6 8)" />
    <rect x={-150} y={-46} width={300} height={92} rx={22} fill={col} stroke={OUT} strokeWidth={6} />
    <g transform="translate(-102 0)">
      <circle r={32} fill="#fff" stroke={OUT} strokeWidth={4} />
      {icon === 'casa' && <path d="M-18 4 L0 -14 L18 4 L18 18 L-18 18 Z M-6 18 L-6 6 L6 6 L6 18" fill="#ff5a3c" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />}
      {icon === 'euro' && <text x={0} y={15} textAnchor="middle" fontFamily={HEAD} fontSize={42} fill="#2a7a3a">€</text>}
      {icon === 'lupa' && <g><circle cx={-4} cy={-4} r={12} fill="none" stroke={OUT} strokeWidth={5} /><path d="M5 5 L16 16" stroke={OUT} strokeWidth={6} strokeLinecap="round" /></g>}
      {icon === 'barco' && <g><path d="M-20 4 L20 4 L12 16 L-12 16 Z" fill="#2f7bff" stroke={OUT} strokeWidth={3} /><path d="M0 4 L0 -18 L14 -2 Z" fill="#ffe14d" stroke={OUT} strokeWidth={3} /></g>}
    </g>
    <text x={30} y={16} textAnchor="middle" fontFamily={HEAD} fontSize={44} fill="#fff" stroke={OUT} strokeWidth={4} paintOrder="stroke">{label}</text>
  </g>
);

const Bubble: React.FC<{ x: number; y: number; s: number; lines: string[]; col: string; tail: number }> = ({ x, y, s, lines, col, tail }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={Math.min(1, s * 1.5)}>
    <rect x={-190} y={-70} width={380} height={140} rx={30} fill={col} stroke={OUT} strokeWidth={6} />
    <path d={`M${tail * 60} 66 L${tail * 120} 130 L${tail * 120 - tail * 70} 66 Z`} fill={col} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-184} y={60} width={368} height={10} fill={col} />
    {lines.map((l, i) => (
      <text key={i} x={0} y={-12 + i * 54 - (lines.length - 2) * 26} textAnchor="middle" fontFamily={HEAD} fontSize={44} fill="#fff" stroke={OUT} strokeWidth={4} paintOrder="stroke">{l}</text>
    ))}
  </g>
);

export const CaraACaraScene: React.FC<P> = ({ f, T, seg }) => {
  const cT = wordAt(seg, 'cara');
  const sT = wordAt(seg, 'sanchez'), feT = wordAt(seg, 'feijoo');
  const viT = wordAt(seg, 'vivienda'), imT = wordAt(seg, 'impuestos'), coT = wordAt(seg, 'corrupcion'), miT = wordAt(seg, 'migracion');
  const s2T = wordAt(seg, 'sanchez', 1), f2T = wordAt(seg, 'feijoo', 1);
  const elT = wordAt(seg, 'elecciones');
  const vs = pop(f, cT, 7);
  const flash = lerp(f, [cT, cT + 8], [0.6, 0], null);
  const topics = lerp(f, [viT - 6, viT], [0, 1], null) * lerp(f, [s2T - 8, s2T], [1, 0], null);
  const vsOp = lerp(f, [viT - 6, viT], [1, 0], null);
  const elec = pop(f, elT - 3, 9);
  const bubOp = lerp(f, [elT - 6, elT + 2], [1, 0], null);
  const tiles = [
    { k: viT, l: 'VIVIENDA', i: 'casa', c: '#ff5a3c', x: 540, y: 520 },
    { k: imT, l: 'IMPUESTOS', i: 'euro', c: '#2fbf71', x: 540, y: 630 },
    { k: coT, l: 'CORRUPCIÓN', i: 'lupa', c: '#7a5cff', x: 540, y: 740 },
    { k: miT, l: 'MIGRACIÓN', i: 'barco', c: '#2f7bff', x: 540, y: 850 },
  ];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <radialGradient id="cc-bg" cx="50%" cy="45%" r="80%">
          <stop offset="0" stopColor="#1a4a9a" />
          <stop offset="0.55" stopColor="#0b1d4a" />
          <stop offset="1" stopColor="#030716" />
        </radialGradient>
        <linearGradient id="cc-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a6aff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#030716" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#cc-bg)" />
      {/* pantallas del plató */}
      {Array.from({ length: 6 }).map((_, i) => (
        <g key={i}>
          <rect x={20 + i * 178} y={420} width={160} height={400} rx={8} fill="#0e2a66" stroke="#4a8aff" strokeWidth={3} opacity={0.6} />
          {Array.from({ length: 6 }).map((_, j) => (
            <rect key={j} x={34 + i * 178} y={440 + j * 62} width={132} height={40} rx={4} fill="#4a8aff" opacity={0.12 + 0.12 * Math.abs(Math.sin(T * 0.06 + i + j))} />
          ))}
        </g>
      ))}
      {/* suelo brillante */}
      <rect x={0} y={900} width={1080} height={500} fill="url(#cc-floor)" />
      <ellipse cx={540} cy={1010} rx={460} ry={60} fill="none" stroke="#7fc0ff" strokeWidth={4} opacity={0.5} />
      <ellipse cx={540} cy={1010} rx={330} ry={40} fill="none" stroke="#7fc0ff" strokeWidth={3} opacity={0.35} />
      {/* focos */}
      {[0, 1, 2].map((i) => {
        const a = Math.sin(T * 0.04 + i * 2) * 14;
        return (
          <g key={i} transform={`rotate(${a} ${200 + i * 340} 380)`}>
            <path d={`M${200 + i * 340} 380 L${110 + i * 340} 1100 L${290 + i * 340} 1100 Z`} fill="#cfe4ff" opacity={0.1} />
          </g>
        );
      })}
      <Particles T={T} n={30} color="#9fd0ff" seed={51} speed={0.12} size={3} op={0.5} />
      <Podium x={170} name="SÁNCHEZ" s={pop(f, sT - 3, 10)} T={T} side={1} />
      <Podium x={910} name="FEIJÓO" s={pop(f, feT - 3, 10)} T={T + 5} side={-1} />
      {/* VS + único */}
      <g opacity={vsOp}>
        <g transform={`translate(540 700) scale(${0.85 * vs}) rotate(${-8 + (1 - vs) * 30})`}>
          <path d="M-120 -40 L40 -140 L10 -30 L130 -60 L-40 140 L-10 20 L-130 50 Z" fill="#ffe14d" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
          <text x={0} y={46} textAnchor="middle" fontFamily={HEAD} fontSize={150} fill="#ff2d55" stroke={OUT} strokeWidth={10} paintOrder="stroke">VS</text>
        </g>
        <Pill x={540} y={520} text="EL ÚNICO DE LA CAMPAÑA" s={pop(f, cT + 6, 10)} bg="#ffffff" color={OUT} size={40} />
      </g>
      {/* temas */}
      <g opacity={topics}>
        {tiles.map((t, i) => <TopicTile key={i} x={t.x} y={t.y} s={pop(f, t.k - 3, 10)} label={t.l} icon={t.i} col={t.c} />)}
      </g>
      {/* cada uno su mensaje */}
      <g opacity={bubOp}>
        <Bubble x={330} y={560} s={pop(f, s2T - 2, 10)} lines={['DEFIENDE', 'SU GESTIÓN']} col="#e0242f" tail={-1} />
        <Bubble x={750} y={760} s={pop(f, f2T - 2, 10)} lines={['1 MILLÓN', 'DE VIVIENDAS']} col="#1d6fd6" tail={1} />
      </g>
      {/* urna 29-N */}
      <Pill x={540} y={510} text="ELECCIONES GENERALES" s={elec} bg="#ffe14d" color={OUT} size={44} />
      <g transform={`translate(540 760) scale(${elec})`} opacity={Math.min(1, elec * 1.5)}>
        <g transform={`translate(0 ${-60 - lerp(f, [elT, elT + 20], [80, 0])})`}>
          <rect x={-60} y={-80} width={120} height={150} rx={6} fill="#fff" stroke={OUT} strokeWidth={6} transform="rotate(-6)" />
          <path d="M-36 -40 H30 M-36 -10 H30 M-36 20 H14" stroke="#9aa4b8" strokeWidth={6} transform="rotate(-6)" />
        </g>
        <rect x={-200} y={-40} width={400} height={260} rx={22} fill="rgba(220,240,255,0.85)" stroke={OUT} strokeWidth={8} />
        <rect x={-90} y={-52} width={180} height={24} rx={8} fill={OUT} />
        <text x={0} y={130} textAnchor="middle" fontFamily={HEAD} fontSize={130} fill="#1d3a8a">29-N</text>
      </g>
      <rect width={1080} height={1920} fill="#ffffff" opacity={flash} />
    </svg>
  );
};

/* ===================== CIJ: MYANMAR ===================== */
const Scales: React.FC<{ x: number; y: number; s: number; tilt: number }> = ({ x, y, s, tilt }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-8} y={-160} width={16} height={260} fill="#d9b25a" stroke={OUT} strokeWidth={4} />
    <path d="M-70 100 H70 L50 80 H-50 Z" fill="#d9b25a" stroke={OUT} strokeWidth={4} />
    <circle cx={0} cy={-168} r={16} fill="#d9b25a" stroke={OUT} strokeWidth={4} />
    <g transform={`rotate(${tilt} 0 -140)`}>
      <rect x={-170} y={-148} width={340} height={14} rx={6} fill="#d9b25a" stroke={OUT} strokeWidth={4} />
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${sd * 160} -140) rotate(${-tilt})`}>
          <path d="M0 0 L-50 110 M0 0 L50 110" stroke="#d9b25a" strokeWidth={4} />
          <path d="M-62 110 H62 Q 0 160 -62 110 Z" fill="#d9b25a" stroke={OUT} strokeWidth={4} />
        </g>
      ))}
    </g>
  </g>
);

const Person: React.FC<{ x: number; y: number; s: number; c: string }> = ({ x, y, s, c }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-46} r={14} fill={c} />
    <path d="M-16 -28 Q 0 -34 16 -28 L20 10 L-20 10 Z" fill={c} />
    <rect x={-14} y={8} width={10} height={28} fill={c} /><rect x={4} y={8} width={10} height={28} fill={c} />
  </g>
);

export const MyanmarScene: React.FC<P> = ({ f, T, seg }) => {
  const hT = wordAt(seg, 'haya'), coT = wordAt(seg, 'corte'), gT = wordAt(seg, 'genocidio');
  const prT = wordAt(seg, 'primera'), seT = wordAt(seg, 'setecientos'), huT = wordAt(seg, 'huyeron');
  const orT = wordAt(seg, 'ordena'), juT = wordAt(seg, 'juzgar'), inT = wordAt(seg, 'indemnizar');
  const ph1 = lerp(f, [seT - 8, seT], [1, 0], null);
  const ph2 = lerp(f, [seT - 6, seT + 2], [0, 1], null) * lerp(f, [orT - 8, orT], [1, 0], null);
  const ph3 = lerp(f, [orT - 6, orT + 2], [0, 1], null);
  const cnt = lerp(f, [seT - 2, seT + 26], [0, 700000]);
  const walk = lerp(f, [seT, huT + 40], [0, 1], (t) => t);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="my-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#141a2e" />
          <stop offset="0.6" stopColor="#262c44" />
          <stop offset="1" stopColor="#07090f" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#my-bg)" />
      {/* Palacio de la Paz estilizado */}
      <g opacity={0.5} fill="#3a4262" stroke="#5a6488" strokeWidth={3}>
        <rect x={140} y={760} width={800} height={340} />
        <path d="M140 760 L200 700 L880 700 L940 760 Z" />
        <rect x={820} y={540} width={90} height={220} />
        <path d="M820 540 L865 470 L910 540 Z" />
        <rect x={170} y={610} width={70} height={150} />
        <path d="M170 610 L205 560 L240 610 Z" />
        {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={180 + i * 76} y={800} width={40} height={90} rx={18} fill="#1a1f33" />)}
        {Array.from({ length: 10 }).map((_, i) => <rect key={`b${i}`} x={180 + i * 76} y={940} width={40} height={90} rx={18} fill="#1a1f33" />)}
      </g>
      <Particles T={T} n={22} color="#c8d0e8" seed={61} speed={0.08} size={2.5} op={0.4} />
      <text x={540} y={500} textAnchor="middle" fontFamily={HEAD} fontSize={42} fill="#c8d0e8" letterSpacing={6} opacity={pop(f, hT - 3, 12)}>LA HAYA · TRIBUNAL DE LA ONU</text>
      {/* fase 1: balanza + sello */}
      <g opacity={ph1}>
        <Scales x={540} y={760} s={pop(f, coT - 4, 12)} tilt={lerp(f, [gT - 4, gT + 14], [0, -12])} />
        <Card x={540} y={590} w={560} h={96} s={pop(f, coT - 2, 12)} bg="#ffffff">
          <text x={0} y={18} textAnchor="middle" fontFamily={HEAD} fontSize={48} fill={OUT}>CORTE INTERNACIONAL</text>
        </Card>
        <Stamp x={540} y={830} text="GENOCIDIO" s={pop(f, gT, 8)} color="#c4001f" rot={-7} size={80} />
        <Pill x={540} y={930} text="1ª VEZ QUE SEÑALA A UN ESTADO" s={pop(f, prT - 3, 10)} bg="#ffffff" color={OUT} size={40} />
      </g>
      {/* fase 2: 700.000 huyen */}
      <g opacity={ph2}>
        <g transform="translate(540 640)">
          <text x={6} y={10} textAnchor="middle" fontFamily={HEAD} fontSize={130} fill={OUT} opacity={0.5}>+{fmtCount(cnt)}</text>
          <text x={0} y={0} textAnchor="middle" fontFamily={HEAD} fontSize={130} fill="#ffffff" stroke={OUT} strokeWidth={9} paintOrder="stroke">+{fmtCount(cnt)}</text>
          <text x={0} y={58} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={36} fill="#ffb26b">ROHINYÁS HUYERON</text>
        </g>
        <g transform="translate(0 870)">
          <rect x={60} y={-60} width={250} height={90} rx={16} fill="#3a4262" stroke={OUT} strokeWidth={5} />
          <text x={185} y={2} textAnchor="middle" fontFamily={HEAD} fontSize={42} fill="#fff">MYANMAR</text>
          <rect x={770} y={-60} width={260} height={90} rx={16} fill="#006a4e" stroke={OUT} strokeWidth={5} />
          <text x={900} y={2} textAnchor="middle" fontFamily={HEAD} fontSize={42} fill="#fff">BANGLADÉS</text>
          <path d="M320 -15 L750 -15" stroke="#ffb26b" strokeWidth={6} strokeDasharray="18 14" strokeDashoffset={-T * 2} />
          <polygon points="750,-32 778,-15 750,2" fill="#ffb26b" />
          {Array.from({ length: 9 }).map((_, i) => {
            const p = (walk * 1.4 + i * 0.11) % 1;
            const x = 330 + p * 410;
            return <Person key={i} x={x} y={46 + (i % 2) * 6} s={0.8} c="#c8d0e8" />;
          })}
        </g>
      </g>
      {/* fase 3: lo que ordena */}
      <g opacity={ph3}>
        <Scales x={540} y={760} s={0.7} tilt={0} />
        <Card x={290} y={700} w={400} h={190} s={pop(f, juT - 3, 10)} bg="#ffffff">
          <text x={0} y={-24} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={30} fill="#5a6488">ORDENA</text>
          <text x={0} y={46} textAnchor="middle" fontFamily={HEAD} fontSize={64} fill={OUT}>JUZGAR</text>
        </Card>
        <Card x={790} y={700} w={400} h={190} s={pop(f, inT - 3, 10)} bg="#ffffff">
          <text x={0} y={-24} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={30} fill="#5a6488">ORDENA</text>
          <text x={0} y={46} textAnchor="middle" fontFamily={HEAD} fontSize={64} fill={OUT}>INDEMNIZAR</text>
        </Card>
      </g>
    </svg>
  );
};

/* ===================== RÉCORD EN BOLSA ===================== */
export const BolsaScene: React.FC<P> = ({ f, T, seg }) => {
  const maT = wordAt(seg, 'mayor'), hiT = wordAt(seg, 'historia');
  const anT = wordAt(seg, 'anthropic'), iaT = wordAt(seg, 'inteligencia');
  const ocT = wordAt(seg, 'ochenta'), saT = wordAt(seg, 'sale'), ciT = wordAt(seg, 'cierra'), diT = wordAt(seg, 'diecisiete');
  const ph1 = lerp(f, [saT - 8, saT], [1, 0], null);
  const ph2 = lerp(f, [saT - 6, saT + 2], [0, 1], null);
  const cnt = lerp(f, [ocT - 2, ocT + 30], [0, 81000]);
  const line = lerp(f, [saT + 6, ciT + 20], [0, 1]);
  const price = 83 + (97 - 83) * line;
  // gráfico de velas
  const pts = Array.from({ length: 11 }).map((_, i) => {
    const t = i / 10;
    const y = 83 + 14 * t + Math.sin(i * 2.3) * 3 * (1 - t) + (i === 3 ? 9 : i === 4 ? 6 : 0);
    return { x: 150 + i * 78, y: 900 - (y - 78) * 16 };
  });
  const tick = 'ANT  ▲17%   NASDAQ   SALIDA A BOLSA RÉCORD   ';
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <radialGradient id="bo-bg" cx="50%" cy="40%" r="85%">
          <stop offset="0" stopColor="#0f5a3a" />
          <stop offset="0.55" stopColor="#06261c" />
          <stop offset="1" stopColor="#020a07" />
        </radialGradient>
        <linearGradient id="bo-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3dff9a" stopOpacity="0.45" />
          <stop offset="1" stopColor="#3dff9a" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#bo-bg)" />
      {/* rejilla */}
      <g stroke="#3dff9a" strokeOpacity={0.1} strokeWidth={2}>
        {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${i * 80} 380 V1400`} />)}
        {Array.from({ length: 14 }).map((_, i) => <path key={`h${i}`} d={`M0 ${380 + i * 80} H1080`} />)}
      </g>
      {/* velas de fondo */}
      <g opacity={0.3 * ph1}>
        {Array.from({ length: 13 }).map((_, i) => {
          const up = rnd(i + 3) > 0.35;
          const h = 60 + rnd(i) * 120;
          const y = 1250 - i * 22 - h;
          return (
            <g key={i}>
              <path d={`M${80 + i * 72} ${y - 20} V${y + h + 20}`} stroke={up ? '#3dff9a' : '#ff4d6a'} strokeWidth={4} />
              <rect x={62 + i * 72} y={y} width={36} height={h} fill={up ? '#3dff9a' : '#ff4d6a'} />
            </g>
          );
        })}
      </g>
      <Particles T={T} n={30} color="#7dffbf" seed={71} speed={0.4} size={3} op={0.45} />
      {/* cinta de cotizaciones */}
      <g>
        <rect x={0} y={1160} width={1080} height={64} fill="#02140d" stroke="#3dff9a" strokeWidth={3} />
        <text x={-((T * 4) % 900)} y={1205} fontFamily={HEAD} fontSize={42} fill="#3dff9a" letterSpacing={3}>{tick + tick + tick}</text>
      </g>
      {/* fase 1 */}
      <g opacity={ph1}>
        <g transform={`translate(540 600) scale(${pop(f, maT - 3, 9)})`}>
          <path d="M-80 -90 H80 V-20 Q80 60 0 70 Q-80 60 -80 -20 Z" fill="#ffcf4a" stroke={OUT} strokeWidth={7} />
          <path d="M-80 -70 Q-140 -70 -130 -20 Q-120 20 -70 20" fill="none" stroke={OUT} strokeWidth={14} />
          <path d="M-80 -70 Q-140 -70 -130 -20 Q-120 20 -70 20" fill="none" stroke="#ffcf4a" strokeWidth={8} />
          <path d="M80 -70 Q140 -70 130 -20 Q120 20 70 20" fill="none" stroke={OUT} strokeWidth={14} />
          <path d="M80 -70 Q140 -70 130 -20 Q120 20 70 20" fill="none" stroke="#ffcf4a" strokeWidth={8} />
          <rect x={-20} y={68} width={40} height={40} fill="#d4a020" stroke={OUT} strokeWidth={6} />
          <rect x={-70} y={104} width={140} height={34} rx={6} fill="#8a5a10" stroke={OUT} strokeWidth={6} />
          <text x={0} y={2} textAnchor="middle" fontFamily={HEAD} fontSize={54} fill={OUT}>Nº1</text>
        </g>
        <Pill x={540} y={480} text="LA MAYOR DE LA HISTORIA" s={pop(f, hiT - 2, 10)} bg="#ffcf4a" color={OUT} size={44} />
        <Card x={540} y={790} w={640} h={100} s={pop(f, anT - 2, 10) * lerp(f, [ocT - 6, ocT], [1, 0], null)} bg="#ffffff">
          <text x={0} y={18} textAnchor="middle" fontFamily={HEAD} fontSize={50} fill={OUT}>ANTHROPIC · EMPRESA DE IA</text>
        </Card>
        <g opacity={pop(f, iaT, 10) * lerp(f, [ocT - 6, ocT], [1, 0], null)}>
          <text x={540} y={900} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={38} fill="#7dffbf">DEBUTA EN EL NASDAQ</text>
        </g>
        <g transform={`translate(540 850) scale(${pop(f, ocT - 4, 9)})`} opacity={Math.min(1, pop(f, ocT - 4, 9) * 1.5)}>
          <text x={6} y={10} textAnchor="middle" fontFamily={HEAD} fontSize={124} fill={OUT} opacity={0.5}>{fmtCount(cnt)} M$</text>
          <text x={0} y={0} textAnchor="middle" fontFamily={HEAD} fontSize={124} fill="#3dff9a" stroke={OUT} strokeWidth={10} paintOrder="stroke">{fmtCount(cnt)} M$</text>
          <text x={0} y={52} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={34} fill="#ffffff">CAPTADOS EN SU SALIDA</text>
        </g>
      </g>
      {/* fase 2: gráfico 83 -> 97 */}
      <g opacity={ph2}>
        <rect x={110} y={470} width={860} height={480} rx={26} fill="rgba(2,20,13,0.75)" stroke="#3dff9a" strokeWidth={4} />
        <path d={`M150 ${900 - (83 - 78) * 16} H930`} stroke="#ffffff" strokeWidth={3} strokeDasharray="12 10" opacity={0.5} />
        <text x={160} y={900 - (83 - 78) * 16 + 40} fontFamily={HEAD} fontSize={36} fill="#ffffff" opacity={0.8}>SALIDA: 83 $</text>
        <g>
          <clipPath id="bo-clip"><rect x={140} y={460} width={800 * line + 10} height={500} /></clipPath>
          <g clipPath="url(#bo-clip)">
            <path d={`M${pts[0].x} 940 ${pts.map((p) => `L${p.x} ${p.y}`).join(' ')} L${pts[pts.length - 1].x} 940 Z`} fill="url(#bo-area)" />
            <path d={`M${pts.map((p) => `${p.x} ${p.y}`).join(' L')}`} fill="none" stroke="#3dff9a" strokeWidth={8} strokeLinejoin="round" />
          </g>
        </g>
        <g transform="translate(330 540)">
          <text x={0} y={20} textAnchor="middle" fontFamily={HEAD} fontSize={76} fill="#ffffff" stroke={OUT} strokeWidth={7} paintOrder="stroke">{price.toFixed(2).replace('.', ',')} $</text>
        </g>
        <Pill x={800} y={560} text="CIERRE: 97 $" s={pop(f, ciT + 4, 10)} bg="#ffffff" color={OUT} size={40} />
        <Pill x={740} y={870} text="▲ +17 %" s={pop(f, diT - 2, 8)} bg="#2fbf71" size={64} rot={-3} />
      </g>
    </svg>
  );
};

/* ======================================================================
   BIBLIOTECA 2026-11-21: ataque ruso, misiles en Polonia, viernes negro, voto ley de nietos
   ====================================================================== */
export const PolandFlag: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g>
    <rect x={x} y={y} width={w} height={h / 2} fill="#ffffff" />
    <rect x={x} y={y + h / 2} width={w} height={h / 2} fill="#dc143c" />
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={OUT} strokeWidth={5} />
  </g>
);

const Missile: React.FC<{ x: number; y: number; r: number; s?: number }> = ({ x, y, r, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-60 0 L-120 -6 L-120 6 Z" fill="#ffb347" opacity={0.85} />
    <path d="M-60 0 L-95 -3 L-95 3 Z" fill="#fff3b0" />
    <rect x={-60} y={-7} width={70} height={14} rx={4} fill="#c9ced8" stroke={OUT} strokeWidth={3} />
    <path d="M10 -7 L30 0 L10 7 Z" fill="#e3122b" stroke={OUT} strokeWidth={3} />
    <path d="M-60 -7 L-72 -18 L-48 -7 Z M-60 7 L-72 18 L-48 7 Z" fill="#8a93a8" stroke={OUT} strokeWidth={2} />
  </g>
);

const Drone: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#9aa3b5' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-26 0 L18 -16 L10 0 L18 16 Z" fill={c} stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
    <circle cx={-26} cy={0} r={4} fill="#ff6a00" />
  </g>
);

/* ===================== ATAQUE MASIVO SOBRE UCRANIA ===================== */
export const AtaqueScene: React.FC<P> = ({ f, T, seg }) => {
  const ciT = wordAt(seg, 'cien'), drT = wordAt(seg, 'cuatrocientos');
  const soT = wordAt(seg, 'solo'), trT = wordAt(seg, 'tres'), veT = wordAt(seg, 'veintisiete');
  const alT = wordAt(seg, 'al'), ocT = wordAt(seg, 'ocho'), seT = wordAt(seg, 'seis'), apT = wordAt(seg, 'apagones');
  const ph1 = lerp(f, [soT - 8, soT], [1, 0], null);
  const ph2 = lerp(f, [soT - 6, soT + 2], [0, 1], null) * lerp(f, [alT - 8, alT], [1, 0], null);
  const ph3 = lerp(f, [alT - 6, alT + 2], [0, 1], null);
  const dark = lerp(f, [apT, apT + 14], [0, 1], null);
  const mCnt = lerp(f, [ciT - 4, ciT + 22], [0, 100]);
  const dCnt = lerp(f, [drT - 2, drT + 26], [0, 400]);
  const dead = Math.round(lerp(f, [ocT - 2, ocT + 14], [0, 8]));
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="at-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#060914" />
          <stop offset="0.55" stopColor="#1a1430" />
          <stop offset="0.8" stopColor="#3a1a1a" />
          <stop offset="1" stopColor="#07050a" />
        </linearGradient>
        <radialGradient id="at-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ff8a2a" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ff3b1a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#at-bg)" />
      <Particles T={T} n={40} color="#dfe6ff" seed={91} speed={0.02} size={2} op={0.5} />
      {/* haces de reflectores antiaéreos */}
      {[0, 1, 2].map((i) => {
        const a = -70 + Math.sin(T * 0.03 + i * 2) * 22 + i * 30;
        return <path key={i} d="M0 0 L-40 -900 L40 -900 Z" fill="#cfe3ff" opacity={0.07 * (1 - dark * 0.5)} transform={`translate(${200 + i * 340} 1160) rotate(${a + 70})`} />;
      })}
      {/* ciudad de Kiev: silueta con cúpulas y ventanas */}
      <g transform="translate(0 1000)">
        <path d="M0 160 L0 80 L60 80 L60 40 L120 40 L120 90 L170 90 L170 20 L230 20 L230 100 L300 100 L300 60 L340 60 L340 160 Z" fill="#0b0d18" />
        <g transform="translate(430 0)">
          <rect x={-60} y={40} width={120} height={120} fill="#0b0d18" />
          <path d="M-40 40 Q -40 -20 0 -30 Q 40 -20 40 40 Z" fill="#0b0d18" />
          <path d="M0 -30 V-70 M-12 -55 H12" stroke="#0b0d18" strokeWidth={6} />
          <path d="M-40 40 Q -40 -20 0 -30 Q 40 -20 40 40" fill="none" stroke="#d9b25a" strokeWidth={3} opacity={0.6 * (1 - dark)} />
        </g>
        <path d="M520 160 L520 70 L600 70 L600 10 L650 10 L650 70 L720 70 L720 30 L790 30 L790 110 L860 110 L860 50 L940 50 L940 90 L1080 90 L1080 160 Z" fill="#0b0d18" />
        {Array.from({ length: 46 }).map((_, i) => {
          const x = 14 + (i * 23.3) % 1050;
          const y = 60 + ((i * 37) % 80);
          const on = rnd(i + 5) > 0.35;
          const off = rnd(i + 11) < dark * 1.05;
          return on ? <rect key={i} x={x} y={y} width={10} height={14} fill="#ffd77a" opacity={off ? 0.05 : 0.85} /> : null;
        })}
      </g>
      {/* explosiones en el horizonte */}
      {[[260, 1080, 20], [700, 1060, 80], [900, 1090, 150], [480, 1070, 230]].map(([x, y, t0], i) => {
        const g = ((f - t0) % 90 + 90) % 90;
        if (f < t0) return null;
        return <circle key={i} cx={x} cy={y} r={30 + g * 2.2} fill="url(#at-glow)" opacity={Math.max(0, 1 - g / 50)} />;
      })}
      {/* misiles cayendo y drones */}
      <g opacity={0.9}>
        {Array.from({ length: 7 }).map((_, i) => {
          const p = ((f * 0.012 + rnd(i + 3)) % 1);
          const x = 1150 - p * 900 - i * 40;
          const y = 380 + p * 640 + rnd(i) * 60;
          return <Missile key={i} x={x} y={y} r={145} s={0.9} />;
        })}
        {Array.from({ length: 14 }).map((_, i) => {
          const p = ((f * 0.008 + rnd(i + 17)) % 1);
          return <Drone key={i} x={1120 - p * 1200} y={420 + rnd(i * 4) * 200 + Math.sin(T * 0.2 + i) * 6} s={0.8} />;
        })}
      </g>
      {/* fase 1: cifras del ataque */}
      <g opacity={ph1}>
        <Card x={300} y={720} w={420} h={210} s={pop(f, ciT - 6, 11)} bg="#ffffff">
          <text x={0} y={-62} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={30} fill="#5a6488">CERCA DE</text>
          <text x={0} y={46} textAnchor="middle" fontFamily={HEAD} fontSize={96} fill="#c4001f">{Math.round(mCnt)}</text>
          <text x={0} y={88} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={30} fill={OUT}>MISILES</text>
        </Card>
        <Card x={780} y={720} w={420} h={210} s={pop(f, drT - 4, 11)} bg="#ffffff">
          <text x={0} y={-62} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={30} fill="#5a6488">MÁS DE</text>
          <text x={0} y={46} textAnchor="middle" fontFamily={HEAD} fontSize={96} fill="#c4001f">{Math.round(dCnt)}</text>
          <text x={0} y={88} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={30} fill={OUT}>DRONES</text>
        </Card>
        <g opacity={pop(f, 4, 12)}>
          <UkraineFlag x={455} y={500} w={170} h={110} />
        </g>
      </g>
      {/* fase 2: balísticos derribados 3 de 27 */}
      <g opacity={ph2}>
        <rect x={90} y={490} width={900} height={440} rx={30} fill="rgba(5,8,15,0.78)" stroke="#5a6488" strokeWidth={4} />
        <text x={540} y={560} textAnchor="middle" fontFamily={HEAD} fontSize={50} fill="#ffffff" letterSpacing={2}>MISILES BALÍSTICOS</text>
        {Array.from({ length: 27 }).map((_, i) => {
          const col = i % 9, row = Math.floor(i / 9);
          const x = 160 + col * 95, y = 640 + row * 90;
          const shown = f >= veT - 6 + i * 0.6;
          const down = i < 3 && f >= trT;
          return (
            <g key={i} opacity={shown ? 1 : 0.15} transform={`translate(${x} ${y})`}>
              <g transform="rotate(-90)">
                <rect x={-30} y={-9} width={52} height={18} rx={5} fill={down ? '#2fbf71' : '#c9ced8'} stroke={OUT} strokeWidth={3} />
                <path d="M22 -9 L40 0 L22 9 Z" fill={down ? '#2fbf71' : '#e3122b'} stroke={OUT} strokeWidth={3} />
              </g>
              {down && <path d="M-26 -26 L26 26 M26 -26 L-26 26" stroke="#2fbf71" strokeWidth={8} strokeLinecap="round" />}
            </g>
          );
        })}
        <Pill x={540} y={900} text="SOLO 3 DE 27 DERRIBADOS" s={pop(f, trT, 10)} bg="#ffffff" color={OUT} size={40} />
      </g>
      {/* fase 3: víctimas y apagones (sobrio) */}
      <g opacity={ph3}>
        <g transform="translate(540 680)">
          <text x={6} y={10} textAnchor="middle" fontFamily={HEAD} fontSize={170} fill={OUT} opacity={0.5}>{dead}</text>
          <text x={0} y={0} textAnchor="middle" fontFamily={HEAD} fontSize={170} fill="#ffffff" stroke={OUT} strokeWidth={10} paintOrder="stroke">{dead}</text>
          <text x={0} y={64} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={40} fill="#ffb3b3">MUERTOS, AL MENOS</text>
        </g>
        <Pill x={300} y={860} text="6 EN KIEV" s={pop(f, seT - 2, 10)} bg="#ffffff" color={OUT} size={44} />
        <Pill x={740} y={860} text="APAGONES" s={pop(f, apT, 10)} bg="#2a2f45" color="#ffd77a" size={44} />
      </g>
      <rect width={1080} height={1920} fill="#000000" opacity={dark * 0.25} />
    </svg>
  );
};

/* ===================== MISILES RUSOS EN POLONIA ===================== */
export const PoloniaScene: React.FC<P> = ({ f, T, seg }) => {
  const doT = wordAt(seg, 'dos'), drT = wordAt(seg, 'dron'), caT = wordAt(seg, 'caen');
  const poT = wordAt(seg, 'polonia'), otT = wordAt(seg, 'otan'), noT = wordAt(seg, 'no');
  const vaT = wordAt(seg, 'varsovia'), prT = wordAt(seg, 'provocacion');
  const map = pop(f, 0, 14);
  const ukr = { x: 860, y: 900 };
  const hits = [{ x: 520, y: 760, t: caT }, { x: 470, y: 860, t: caT + 8 }, { x: 560, y: 680, t: caT + 16 }];
  const fly = (i: number) => lerp(f, [doT + i * 6, caT + i * 8], [0, 1], (t) => t);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <radialGradient id="po-bg" cx="50%" cy="38%" r="85%">
          <stop offset="0" stopColor="#14284a" />
          <stop offset="0.6" stopColor="#081428" />
          <stop offset="1" stopColor="#03060f" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#po-bg)" />
      {/* radar de fondo */}
      <g transform="translate(540 720)" opacity={0.3}>
        {[140, 280, 420].map((r) => <circle key={r} r={r} fill="none" stroke="#5ff0ff" strokeWidth={2} />)}
        <g transform={`rotate(${T * 2.5})`}><path d="M0 0 L430 0 A430 430 0 0 0 372 -215 Z" fill="#5ff0ff" opacity={0.25} /></g>
      </g>
      <g opacity={map}>
        {/* Polonia (izquierda) */}
        <path d="M40 520 L210 490 L380 470 L560 500 L600 560 L590 650 L620 760 L600 880 L520 930 L380 920 L230 940 L90 900 L50 800 L30 660 Z" fill="#2a3556" stroke="#ff8aa0" strokeWidth={5} />
        {/* Ucrania (derecha) */}
        <path d="M600 560 L760 540 L920 560 L1080 600 L1080 960 L900 980 L760 960 L640 930 L600 880 L620 760 L590 650 Z" fill="#2a3a2a" stroke="#ffd700" strokeWidth={4} opacity={0.9} />
        <path d="M600 560 L590 650 L620 760 L600 880" fill="none" stroke="#ffffff" strokeWidth={5} strokeDasharray="16 12" />
        <text x={250} y={600} textAnchor="middle" fontFamily={HEAD} fontSize={64} fill="#ffd0d8" letterSpacing={3}>POLONIA</text>
        <text x={860} y={640} textAnchor="middle" fontFamily={HEAD} fontSize={52} fill="#fff3b0" letterSpacing={3}>UCRANIA</text>
        <PolandFlag x={190} y={630} w={120} h={76} />
        <circle cx={140} cy={540} r={8} fill="#ffffff" /><text x={150} y={572} fontFamily={BODY} fontWeight={900} fontSize={22} fill="#ffffff" opacity={0.8}>VARSOVIA</text>
        {/* trayectorias desde el este */}
        {hits.map((h, i) => {
          const p = fly(i);
          if (p <= 0) return null;
          const sx = 1100, sy = 760 - i * 60;
          const cx = (sx + h.x) / 2, cy = Math.min(sy, h.y) - 150;
          const pt = (t: number) => ({ x: (1 - t) * (1 - t) * sx + 2 * (1 - t) * t * cx + t * t * h.x, y: (1 - t) * (1 - t) * sy + 2 * (1 - t) * t * cy + t * t * h.y });
          let d = '';
          for (let k = 0; k <= 30 * p; k++) { const q = pt(k / 30); d += `${k ? 'L' : 'M'}${q.x} ${q.y} `; }
          const a = pt(Math.min(p, 0.99)), b = pt(Math.min(p + 0.01, 1));
          const ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
          return (
            <g key={i}>
              <path d={d} fill="none" stroke="#ff3b4e" strokeWidth={5} strokeDasharray="14 10" />
              {p < 1 && (i < 2 ? <Missile x={a.x} y={a.y} r={ang} s={0.8} /> : <Drone x={a.x} y={a.y} s={1.4} c="#c9ced8" />)}
            </g>
          );
        })}
        {hits.map((h, i) => {
          const g = f - h.t;
          if (g < 0) return null;
          return (
            <g key={`h${i}`} transform={`translate(${h.x} ${h.y})`}>
              <circle r={14 + (g % 24) * 2.6} fill="none" stroke="#ff3b4e" strokeWidth={4} opacity={1 - (g % 24) / 24} />
              <circle r={14} fill="#ff3b4e" stroke={OUT} strokeWidth={3} />
            </g>
          );
        })}
        <Pill x={330} y={800} text="2 MISILES + 1 DRON" s={pop(f, drT, 10) * lerp(f, [noT - 6, noT], [1, 0], null)} bg="#ffffff" color={OUT} size={38} />
      </g>
      {/* insignia OTAN */}
      <g transform={`translate(860 800) scale(${pop(f, otT - 4, 10)})`}>
        <circle r={86} fill="#0b2a6b" stroke={OUT} strokeWidth={7} />
        <circle r={72} fill="none" stroke="#ffffff" strokeWidth={4} />
        <polygon points="0,-58 12,-12 58,0 12,12 0,58 -12,12 -58,0 -12,-12" fill="#ffffff" />
        <text x={0} y={128} textAnchor="middle" fontFamily={HEAD} fontSize={46} fill="#ffffff" stroke={OUT} strokeWidth={4} paintOrder="stroke">OTAN</text>
      </g>
      <Pill x={330} y={800} text="SIN HERIDOS" s={pop(f, noT, 10)} bg="#2fbf71" size={44} />
      <g opacity={pop(f, vaT - 4, 12)}>
        <Stamp x={400} y={900} text="PROVOCACIÓN" s={pop(f, prT - 2, 8)} color="#c4001f" rot={-6} size={64} />
      </g>
      <rect width={1080} height={1920} fill="#ff0022" opacity={f >= caT ? 0.04 + 0.03 * Math.sin(T * 0.25) : 0} />
    </svg>
  );
};

/* ===================== VIERNES NEGRO EN LA BOLSA ===================== */
export const ViernesNegroScene: React.FC<P> = ({ f, T, seg }) => {
  const viT = wordAt(seg, 'viernes'), waT = wordAt(seg, 'wall'), inT = wordAt(seg, 'inteligencia');
  const naT = wordAt(seg, 'nasdaq'), nvT = wordAt(seg, 'nvidia'), coT = wordAt(seg, 'correccion');
  const ibT = wordAt(seg, 'ibex'), diT = wordAt(seg, 'diecinueve');
  const ph1 = lerp(f, [naT - 8, naT], [1, 0], null);
  const ph2 = lerp(f, [naT - 6, naT + 2], [0, 1], null) * lerp(f, [ibT - 8, ibT], [1, 0], null);
  const ph3 = lerp(f, [ibT - 6, ibT + 2], [0, 1], null);
  const drop = lerp(f, [naT, coT + 30], [0, 1]);
  const pts = Array.from({ length: 12 }).map((_, i) => {
    const t = i / 11;
    const y = 560 + t * t * 300 * drop + Math.sin(i * 1.9) * 18;
    return { x: 140 + i * 72, y };
  });
  const ib = lerp(f, [ibT, diT + 10], [19186, 18873]);
    return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <radialGradient id="vn-bg" cx="50%" cy="40%" r="85%">
          <stop offset="0" stopColor="#5a0d18" />
          <stop offset="0.55" stopColor="#220509" />
          <stop offset="1" stopColor="#080103" />
        </radialGradient>
        <linearGradient id="vn-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff4d6a" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ff4d6a" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#vn-bg)" />
      <g stroke="#ff4d6a" strokeOpacity={0.1} strokeWidth={2}>
        {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${i * 80} 380 V1400`} />)}
        {Array.from({ length: 14 }).map((_, i) => <path key={`h${i}`} d={`M0 ${380 + i * 80} H1080`} />)}
      </g>
      {/* velas rojas cayendo de fondo */}
      <g opacity={0.25}>
        {Array.from({ length: 13 }).map((_, i) => {
          const h = 60 + rnd(i + 40) * 120;
          const y = 820 + i * 26 - h + Math.sin(T * 0.05 + i) * 6;
          return (
            <g key={i}>
              <path d={`M${80 + i * 72} ${y - 20} V${y + h + 20}`} stroke="#ff4d6a" strokeWidth={4} />
              <rect x={62 + i * 72} y={y} width={36} height={h} fill={rnd(i + 2) > 0.8 ? '#3dff9a' : '#ff4d6a'} />
            </g>
          );
        })}
      </g>
      <Particles T={T} n={26} color="#ff9aa8" seed={77} speed={-0.5} size={3} op={0.4} />
      {/* fase 1: viernes negro */}
      <g opacity={ph1}>
        <g transform={`translate(540 660) scale(${pop(f, viT - 2, 9)}) rotate(${-4 + Math.sin(T * 0.1) * 1.5})`}>
          <rect x={-170} y={-150} width={340} height={300} rx={26} fill="#14151c" stroke={OUT} strokeWidth={7} />
          <rect x={-170} y={-150} width={340} height={80} rx={26} fill="#e3122b" stroke={OUT} strokeWidth={7} />
          <circle cx={-90} cy={-150} r={14} fill="#c9ced8" stroke={OUT} strokeWidth={4} />
          <circle cx={90} cy={-150} r={14} fill="#c9ced8" stroke={OUT} strokeWidth={4} />
          <text x={0} y={-94} textAnchor="middle" fontFamily={HEAD} fontSize={46} fill="#ffffff" letterSpacing={3}>VIERNES</text>
          <text x={0} y={90} textAnchor="middle" fontFamily={HEAD} fontSize={170} fill="#ffffff">20</text>
        </g>
        <Pill x={540} y={480} text="WALL STREET" s={pop(f, waT - 2, 10)} bg="#ffffff" color={OUT} size={44} />
        <Pill x={540} y={900} text="DUDAS SOBRE LA IA" s={pop(f, inT - 2, 10)} bg="#ff2d55" size={44} rot={-2} />
      </g>
      {/* fase 2: desplome */}
      <g opacity={ph2}>
        <rect x={100} y={470} width={880} height={480} rx={26} fill="rgba(20,3,6,0.78)" stroke="#ff4d6a" strokeWidth={4} />
        <path d={`M${pts[0].x} 930 ${pts.map((p) => `L${p.x} ${p.y}`).join(' ')} L${pts[pts.length - 1].x} 930 Z`} fill="url(#vn-area)" />
        <path d={`M${pts.map((p) => `${p.x} ${p.y}`).join(' L')}`} fill="none" stroke="#ff4d6a" strokeWidth={9} strokeLinejoin="round" />
        <polygon points={`${pts[11].x - 18},${pts[11].y - 10} ${pts[11].x + 18},${pts[11].y - 10} ${pts[11].x},${pts[11].y + 22}`} fill="#ff4d6a" />
        <g transform={`translate(320 560) scale(${pop(f, naT - 2, 10)})`}>
          <text x={0} y={0} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={32} fill="#ffb3bd">NASDAQ</text>
          <text x={0} y={70} textAnchor="middle" fontFamily={HEAD} fontSize={80} fill="#ffffff" stroke={OUT} strokeWidth={6} paintOrder="stroke" dy={16}>−5,3 %</text>
        </g>
        <g transform={`translate(760 560) scale(${pop(f, nvT - 2, 10)})`}>
          <text x={0} y={0} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={32} fill="#ffb3bd">NVIDIA</text>
          <text x={0} y={70} textAnchor="middle" fontFamily={HEAD} fontSize={80} fill="#ffffff" stroke={OUT} strokeWidth={6} paintOrder="stroke" dy={16}>≈ −14 %</text>
        </g>
        <Stamp x={540} y={850} text="S&P 500: CORRECCIÓN" s={pop(f, coT - 2, 8)} color="#c4001f" rot={-5} size={54} />
      </g>
      {/* fase 3: Ibex */}
      <g opacity={ph3}>
        <g transform={`translate(540 545) scale(${pop(f, ibT - 4, 12)}) translate(-540 -545)`}>
          <SpainFlag x={440} y={480} w={200} h={130} />
        </g>
        <g transform="translate(540 760)">
          <text x={0} y={-60} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={36} fill="#ffb3bd">IBEX 35</text>
          <text x={6} y={70} textAnchor="middle" fontFamily={HEAD} fontSize={124} fill={OUT} opacity={0.5}>{fmtCount(ib)}</text>
          <text x={0} y={60} textAnchor="middle" fontFamily={HEAD} fontSize={124} fill="#ffffff" stroke={OUT} strokeWidth={9} paintOrder="stroke">{fmtCount(ib)}</text>
        </g>
        <Pill x={330} y={900} text="▼ −1,63 %" s={pop(f, wordAt(seg, 'uno') - 2, 9)} bg="#ff2d55" size={50} />
        <Pill x={760} y={900} text="ADIÓS 19.000" s={pop(f, diT, 9)} bg="#ffffff" color={OUT} size={44} rot={3} />
      </g>
    </svg>
  );
};

/* ===================== EL SUPREMO Y EL VOTO DE LA LEY DE NIETOS ===================== */
export const VotoNietosScene: React.FC<P> = ({ f, T, seg }) => {
  const nuT = wordAt(seg, 'nueve'), elT = wordAt(seg, 'elecciones'), suT = wordAt(seg, 'supremo');
  const siT = wordAt(seg, 'sin'), ciT = wordAt(seg, 'ciento'), leT = wordAt(seg, 'ley');
  const soT = wordAt(seg, 'solo'), acT = wordAt(seg, 'acrediten'), exT = wordAt(seg, 'exiliados'), sgT = wordAt(seg, 'sigueme');
  const ph1 = lerp(f, [suT - 8, suT], [1, 0], null);
  const ph2 = lerp(f, [suT - 6, suT + 2], [0, 1], null) * lerp(f, [soT - 8, soT], [1, 0], null);
  const ph3 = lerp(f, [soT - 6, soT + 2], [0, 1], null);
  const cnt = lerp(f, [ciT - 2, ciT + 34], [0, 163355]);
  const lock = pop(f, siT, 8);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="vo-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a1838" />
          <stop offset="0.6" stopColor="#3a2244" />
          <stop offset="1" stopColor="#0c0710" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#vo-bg)" />
      {/* fachada del Supremo estilizada */}
      <g opacity={0.35} fill="#5a4470" stroke="#8a74a0" strokeWidth={3}>
        <path d="M120 700 L540 520 L960 700 Z" />
        <rect x={140} y={700} width={800} height={40} />
        {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={170 + i * 100} y={740} width={44} height={330} />)}
        <rect x={110} y={1070} width={860} height={40} />
      </g>
      <Particles T={T} n={24} color="#f0d8ff" seed={83} speed={0.15} size={2.5} op={0.4} />
      {/* fase 1: cuenta atrás */}
      <g opacity={ph1}>
        <g transform={`translate(540 700) scale(${pop(f, nuT - 4, 10)})`}>
          <rect x={-200} y={-170} width={400} height={340} rx={28} fill="#ffffff" stroke={OUT} strokeWidth={7} />
          <rect x={-200} y={-170} width={400} height={90} rx={28} fill="#c60b1e" stroke={OUT} strokeWidth={7} />
          <text x={0} y={-108} textAnchor="middle" fontFamily={HEAD} fontSize={50} fill="#ffffff" letterSpacing={3}>FALTAN</text>
          <text x={0} y={70} textAnchor="middle" fontFamily={HEAD} fontSize={200} fill={OUT}>9</text>
          <text x={0} y={140} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={36} fill="#5a6488">DÍAS</text>
        </g>
        <Pill x={540} y={930} text="ELECCIONES 29-N" s={pop(f, elT - 2, 10)} bg="#ffc400" color={OUT} size={44} />
      </g>
      {/* fase 2: urna cerrada y contador */}
      <g opacity={ph2}>
        <Card x={540} y={500} w={560} h={90} s={pop(f, suT - 2, 10)} bg="#ffffff">
          <text x={0} y={18} textAnchor="middle" fontFamily={HEAD} fontSize={48} fill={OUT}>TRIBUNAL SUPREMO</text>
        </Card>
        <g transform="translate(270 760)">
          <path d="M-120 -40 L120 -40 L100 150 L-100 150 Z" fill="#dfe8f5" stroke={OUT} strokeWidth={6} opacity={0.9} />
          <rect x={-130} y={-60} width={260} height={30} rx={8} fill="#c9d6ea" stroke={OUT} strokeWidth={6} />
          <rect x={-60} y={-52} width={120} height={12} rx={6} fill={OUT} />
          <g transform={`translate(0 ${-110 + Math.sin(T * 0.15) * 6})`} opacity={1 - lock}>
            <rect x={-46} y={-60} width={92} height={110} rx={6} fill="#ffffff" stroke={OUT} strokeWidth={4} />
            <path d="M-26 -10 L-6 12 L28 -30" stroke="#2fbf71" strokeWidth={9} fill="none" strokeLinecap="round" />
          </g>
          <g transform={`translate(0 40) scale(${lock})`}>
            <path d="M-36 -20 V-46 Q -36 -80 0 -80 Q 36 -80 36 -46 V-20" fill="none" stroke={OUT} strokeWidth={14} />
            <path d="M-36 -20 V-46 Q -36 -80 0 -80 Q 36 -80 36 -46 V-20" fill="none" stroke="#c9ced8" strokeWidth={7} />
            <rect x={-56} y={-24} width={112} height={90} rx={14} fill="#ffcf4a" stroke={OUT} strokeWidth={6} />
            <circle cx={0} cy={14} r={10} fill={OUT} />
          </g>
          <text x={0} y={190} textAnchor="middle" fontFamily={HEAD} fontSize={44} fill="#ff8aa0" opacity={lock}>SIN VOTO</text>
        </g>
        <g transform="translate(720 740)">
          <text x={6} y={10} textAnchor="middle" fontFamily={HEAD} fontSize={104} fill={OUT} opacity={0.5}>{fmtCount(cnt)}</text>
          <text x={0} y={0} textAnchor="middle" fontFamily={HEAD} fontSize={104} fill="#ffffff" stroke={OUT} strokeWidth={8} paintOrder="stroke">{fmtCount(cnt)}</text>
          <text x={0} y={50} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={30} fill="#f0d8ff">NACIONALIZADOS</text>
          <g opacity={pop(f, leT - 2, 10)}>
            <rect x={-170} y={80} width={340} height={64} rx={32} fill="#ffc400" stroke={OUT} strokeWidth={5} />
            <text x={0} y={124} textAnchor="middle" fontFamily={HEAD} fontSize={38} fill={OUT}>LEY DE NIETOS</text>
          </g>
        </g>
      </g>
      {/* fase 3: excepción */}
      <g opacity={ph3}>
        <Card x={540} y={700} w={760} h={330} s={pop(f, soT - 2, 11)} bg="#ffffff">
          <text x={0} y={-100} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={34} fill="#5a6488">SOLO VOTAN SI ACREDITAN</text>
          <g transform="translate(-250 30)" opacity={pop(f, acT - 2, 10)}>
            <rect x={-70} y={-90} width={140} height={180} rx={8} fill="#f4f6fb" stroke={OUT} strokeWidth={5} />
            {[0, 1, 2, 3].map((i) => <path key={i} d={`M-46 ${-56 + i * 30} H46`} stroke="#9aa3b5" strokeWidth={6} strokeLinecap="round" />)}
            <circle cx={30} cy={56} r={24} fill="#c4001f" stroke={OUT} strokeWidth={4} />
          </g>
          <text x={90} y={10} textAnchor="middle" fontFamily={HEAD} fontSize={62} fill={OUT}>DESCENDIENTES</text>
          <text x={90} y={86} textAnchor="middle" fontFamily={HEAD} fontSize={62} fill="#c4001f" opacity={pop(f, exT - 4, 10)}>DE EXILIADOS</text>
        </Card>
        <Pill x={540} y={930} text="SÍGUEME PARA MÁS" s={pop(f, sgT, 9)} bg="#ff2d55" size={44} />
      </g>
    </svg>
  );
};

/* ======================================================================
   BIBLIOTECA 2026-11-22: Irán ataca bases en Baréin, Rutte en Varsovia, campaña (banca y okupas), protestas en Francia
   ====================================================================== */
export const IranFlag: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g>
    <rect x={x} y={y} width={w} height={h / 3} fill="#239f40" />
    <rect x={x} y={y + h / 3} width={w} height={h / 3} fill="#ffffff" />
    <rect x={x} y={y + (2 * h) / 3} width={w} height={h / 3} fill="#da0000" />
    <circle cx={x + w / 2} cy={y + h / 2} r={h * 0.11} fill="none" stroke="#da0000" strokeWidth={h * 0.04} />
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={OUT} strokeWidth={5} />
  </g>
);

export const FranceFlag: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g>
    <rect x={x} y={y} width={w / 3} height={h} fill="#0055a4" />
    <rect x={x + w / 3} y={y} width={w / 3} height={h} fill="#ffffff" />
    <rect x={x + (2 * w) / 3} y={y} width={w / 3} height={h} fill="#ef4135" />
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={OUT} strokeWidth={5} />
  </g>
);

const NatoBadge: React.FC<{ x: number; y: number; s: number; r?: number }> = ({ x, y, s, r = 70 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={r} fill="#0b2a6b" stroke={OUT} strokeWidth={7} />
    <circle r={r * 0.83} fill="none" stroke="#ffffff" strokeWidth={4} />
    <polygon points={`0,${-r * 0.68} ${r * 0.14},${-r * 0.14} ${r * 0.68},0 ${r * 0.14},${r * 0.14} 0,${r * 0.68} ${-r * 0.14},${r * 0.14} ${-r * 0.68},0 ${-r * 0.14},${-r * 0.14}`} fill="#ffffff" />
  </g>
);

const Flame: React.FC<{ x: number; y: number; s: number; T: number }> = ({ x, y, s, T }) => {
  const w = Math.sin(T * 0.5) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M0 0 Q -46 -40 -20 -100 Q ${-6 + w} -60 6 -150 Q 40 -90 30 -60 Q 52 -70 46 -100 Q 76 -40 40 0 Z`} fill="#ff5a1f" stroke={OUT} strokeWidth={4} />
      <path d={`M4 -4 Q -20 -30 -6 -70 Q ${8 - w} -46 14 -90 Q 34 -50 24 -4 Z`} fill="#ffd23f" />
    </g>
  );
};

/* ===================== IRÁN ATACA BASES EN BARÉIN ===================== */
export const BareinScene: React.FC<P> = ({ f, T, seg }) => {
  const irT = wordAt(seg, 'iran'), miT = wordAt(seg, 'misiles'), drT = wordAt(seg, 'drones'), baT = wordAt(seg, 'bases');
  const inT = wordAt(seg, 'incendio'), siT = wordAt(seg, 'sin'), meT = wordAt(seg, 'mientras');
  const orT = wordAt(seg, 'ormuz'), dosT = wordAt(seg, 'dos', 1), coT = wordAt(seg, 'condiciones'), urT = wordAt(seg, 'uranio');
  const ph1 = lerp(f, [meT - 8, meT], [1, 0], null);
  const ph2 = lerp(f, [meT - 6, meT + 4], [0, 1], null);
  const map = pop(f, 0, 14);
  const bases = [{ x: 470, y: 820, n: 'AL RIFA' }, { x: 560, y: 870, n: 'AUALI' }];
  const src = { x: 900, y: 560 };
  const fly = (i: number) => lerp(f, [miT + i * 8, baT + 6 + i * 10], [0, 1], (t) => t);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="br-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a1e3a" />
          <stop offset="0.5" stopColor="#0d2f52" />
          <stop offset="1" stopColor="#050b18" />
        </linearGradient>
        <radialGradient id="br-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ff9a3a" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ff3b1a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#br-sea)" />
      {/* olas */}
      {Array.from({ length: 14 }).map((_, i) => (
        <path key={i} d={`M${-60 + ((i * 97 + T * 1.2) % 1200)} ${500 + (i * 53) % 480} q 20 -10 40 0 q 20 10 40 0`} fill="none" stroke="#5fb8ff" strokeWidth={3} opacity={0.25} />
      ))}
      <Particles T={T} n={30} color="#cfe3ff" seed={41} speed={0.03} size={2} op={0.4} />
      {/* fase 1: mapa del Golfo */}
      <g opacity={ph1 * map}>
        {/* Irán (arriba derecha) */}
        <path d="M300 470 L520 470 L700 490 L860 520 L1080 540 L1080 700 L960 690 L860 650 L760 610 L640 580 L520 560 L420 530 L330 520 Z" fill="#4a3a2a" stroke="#ffcf8a" strokeWidth={4} />
        {/* Península arábiga (abajo izquierda) */}
        <path d="M0 640 L120 660 L260 700 L360 760 L420 820 L440 900 L500 940 L640 930 L720 900 L780 940 L860 960 L0 960 Z" fill="#5a4a30" stroke="#ffcf8a" strokeWidth={4} />
        {/* Qatar */}
        <path d="M600 930 L620 860 L660 850 L670 920 Z" fill="#5a4a30" stroke="#ffcf8a" strokeWidth={3} />
        {/* Baréin: isla */}
        <path d="M500 800 Q 530 790 545 820 Q 560 870 540 900 Q 505 905 495 860 Z" fill="#7a6440" stroke="#ffffff" strokeWidth={5} />
        <text x={810} y={600} textAnchor="middle" fontFamily={HEAD} fontSize={58} fill="#ffe2b8" letterSpacing={3}>IRÁN</text>
        <IranFlag x={740} y={612} w={120} h={70} />
        <text x={230} y={790} textAnchor="middle" fontFamily={HEAD} fontSize={54} fill="#ffffff" letterSpacing={2} opacity={pop(f, baT + 10, 12)}>BARÉIN</text>
        <path d="M300 800 L480 840" stroke="#ffffff" strokeWidth={4} strokeDasharray="8 8" opacity={pop(f, baT + 10, 12)} />
        <circle cx={src.x} cy={src.y} r={14 + Math.sin(T * 0.3) * 4} fill="#ff3b4e" stroke={OUT} strokeWidth={3} opacity={pop(f, irT - 2, 10)} />
        {/* trayectorias de misiles y drones */}
        {[0, 1, 2, 3].map((i) => {
          const p = fly(i);
          if (p <= 0) return null;
          const b = bases[i % 2];
          const cx = (src.x + b.x) / 2, cy = Math.min(src.y, b.y) - 160 + i * 20;
          const pt = (t: number) => ({ x: (1 - t) * (1 - t) * src.x + 2 * (1 - t) * t * cx + t * t * b.x, y: (1 - t) * (1 - t) * src.y + 2 * (1 - t) * t * cy + t * t * b.y });
          let d = '';
          for (let k = 0; k <= 30 * p; k++) { const q = pt(k / 30); d += `${k ? 'L' : 'M'}${q.x} ${q.y} `; }
          const a = pt(Math.min(p, 0.99)), c2 = pt(Math.min(p + 0.01, 1));
          const ang = (Math.atan2(c2.y - a.y, c2.x - a.x) * 180) / Math.PI;
          return (
            <g key={i}>
              <path d={d} fill="none" stroke={i % 2 ? '#ffb347' : '#ff3b4e'} strokeWidth={5} strokeDasharray="14 10" />
              {p < 1 && (i < 2 ? <Missile x={a.x} y={a.y} r={ang} s={0.75} /> : <Drone x={a.x} y={a.y} s={1.3} c="#c9ced8" />)}
            </g>
          );
        })}
        {/* bases de EE. UU. */}
        {bases.map((b, i) => {
          const s = pop(f, baT - 4 + i * 4, 10);
          const hit = f - (baT + 6 + i * 10 + 20);
          return (
            <g key={b.n} transform={`translate(${b.x} ${b.y})`}>
              {hit > 0 && <circle r={30 + (hit % 30) * 3} fill="url(#br-glow)" opacity={1 - (hit % 30) / 30} />}
              <g transform={`scale(${s})`}>
                <circle r={20} fill="#1e5bd8" stroke={OUT} strokeWidth={4} />
                <polygon points={`0,-11 3,-3 11,-3 5,2 7,10 0,5 -7,10 -5,2 -11,-3 -3,-3`} fill="#ffffff" />
              </g>
            </g>
          );
        })}
        <g transform={`translate(250 520) scale(${pop(f, baT - 2, 10)})`}>
          <rect x={-150} y={-46} width={300} height={92} rx={18} fill="#ffffff" stroke={OUT} strokeWidth={6} />
          <USFlag x={-130} y={-28} w={80} h={56} />
          <text x={40} y={-4} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill={OUT}>2 BASES</text>
          <text x={40} y={32} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={24} fill="#5a6488">DE EE. UU.</text>
        </g>
        <Pill x={250} y={640} text="MISILES + DRONES" s={pop(f, drT, 10)} bg="#ff3b4e" size={36} />
        {/* fábrica en llamas */}
        <g transform={`translate(860 820) scale(${pop(f, inT - 4, 10)})`}>
          <rect x={-90} y={-40} width={180} height={90} fill="#3a3f52" stroke={OUT} strokeWidth={5} />
          <path d="M-90 -40 L-60 -70 L-30 -40 L0 -70 L30 -40 L60 -70 L90 -40" fill="#4a5068" stroke={OUT} strokeWidth={5} />
          <rect x={50} y={-120} width={26} height={80} fill="#4a5068" stroke={OUT} strokeWidth={4} />
          {[0, 1, 2].map((i) => <rect key={i} x={-70 + i * 50} y={-10} width={30} height={26} fill="#ffb347" opacity={0.8} />)}
          <Flame x={-30} y={-48} s={0.7} T={T} />
          <Flame x={30} y={-52} s={0.55} T={T + 7} />
          {[0, 1, 2].map((i) => {
            const g = (T * 0.8 + i * 30) % 90;
            return <circle key={i} cx={63 + Math.sin(g * 0.1) * 10} cy={-130 - g * 1.4} r={14 + g * 0.3} fill="#9aa3b5" opacity={0.5 * (1 - g / 90)} />;
          })}
          <text x={0} y={86} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={26} fill="#ffffff" stroke={OUT} strokeWidth={5} paintOrder="stroke">FÁBRICA</text>
        </g>
        <Pill x={860} y={940} text="SIN HERIDOS" s={pop(f, siT, 10)} bg="#2fbf71" size={36} />
      </g>
      {/* fase 2: estrecho de Ormuz */}
      <g opacity={ph2}>
        <path d="M0 470 L380 470 Q 520 520 600 600 Q 680 660 1080 640 L1080 470 Z" fill="#4a3a2a" stroke="#ffcf8a" strokeWidth={4} />
        <path d="M0 960 L0 780 Q 300 760 480 720 Q 560 700 620 760 Q 700 830 1080 860 L1080 960 Z" fill="#5a4a30" stroke="#ffcf8a" strokeWidth={4} />
        <text x={200} y={540} textAnchor="middle" fontFamily={HEAD} fontSize={48} fill="#ffe2b8" letterSpacing={2}>IRÁN</text>
        <text x={880} y={920} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill="#ffe2b8" letterSpacing={2}>OMÁN</text>
        <text x={360} y={605} textAnchor="middle" fontFamily={HEAD} fontSize={52} fill="#ffffff" stroke={OUT} strokeWidth={5} paintOrder="stroke" opacity={pop(f, orT - 6, 12)}>ESTRECHO DE ORMUZ</text>
        {/* barrera que se abre */}
        {(() => {
          const open = lerp(f, [dosT, dosT + 24], [0, 1]) * (f < coT ? 1 : 0.35 + 0.15 * Math.sin(T * 0.2));
          return (
            <g transform="translate(560 700)">
              <rect x={-12} y={-90 - open * 60} width={24} height={90} fill="#ff3b4e" stroke={OUT} strokeWidth={4} />
              <rect x={-12} y={10 + open * 60} width={24} height={90} fill="#ff3b4e" stroke={OUT} strokeWidth={4} />
              <path d={`M-12 ${-40 - open * 60} H12 M-12 ${50 + open * 60} H12`} stroke="#ffffff" strokeWidth={8} />
              {/* petrolero */}
              <g transform={`translate(${-260 + open * 220} 0)`}>
                <path d="M-90 -14 L90 -14 L72 18 L-80 18 Z" fill="#c4001f" stroke={OUT} strokeWidth={4} />
                <rect x={40} y={-40} width={36} height={26} fill="#f4f6fb" stroke={OUT} strokeWidth={3} />
                <rect x={-70} y={-24} width={100} height={10} fill="#3a3f52" />
              </g>
            </g>
          );
        })()}
        <Card x={830} y={560} w={300} h={130} s={pop(f, dosT - 2, 11)} bg="#ffffff">
          <text x={0} y={-14} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={24} fill="#5a6488">REABRIR EN</text>
          <text x={0} y={44} textAnchor="middle" fontFamily={HEAD} fontSize={66} fill="#1e5bd8">2 DÍAS</text>
        </Card>
        <Pill x={300} y={860} text="SI EE. UU. CEDE" s={pop(f, coT - 4, 10)} bg="#ffc400" color={OUT} size={38} />
        {/* bidón de uranio con candado */}
        <g transform={`translate(830 770) scale(${pop(f, urT - 4, 10)})`}>
          <rect x={-56} y={-70} width={112} height={140} rx={14} fill="#ffd23f" stroke={OUT} strokeWidth={6} />
          <path d="M-56 -30 H56 M-56 30 H56" stroke={OUT} strokeWidth={5} />
          <circle r={22} fill={OUT} />
          {[0, 1, 2].map((i) => <path key={i} d="M0 0 L-12 -20 A24 24 0 0 1 12 -20 Z" fill="#ffd23f" transform={`rotate(${i * 120})`} />)}
          <g transform="translate(60 40)">
            <path d="M-18 -10 V-26 Q -18 -46 0 -46 Q 18 -46 18 -26 V-10" fill="none" stroke={OUT} strokeWidth={9} />
            <rect x={-28} y={-12} width={56} height={44} rx={8} fill="#c9ced8" stroke={OUT} strokeWidth={5} />
          </g>
        </g>
        <Pill x={830} y={890} text="URANIO: NO SALE" s={pop(f, urT + 6, 10)} bg="#ffffff" color={OUT} size={34} />
      </g>
    </svg>
  );
};

/* ===================== RUTTE EN VARSOVIA ===================== */
export const RutteScene: React.FC<P> = ({ f, T, seg }) => {
  const caT = wordAt(seg, 'caida'), otT = wordAt(seg, 'otan'), maT = wordAt(seg, 'mark'), vaT = wordAt(seg, 'varsovia');
  const deT = wordAt(seg, 'defendera'), paT = wordAt(seg, 'palmo'), peT = wordAt(seg, 'peligroso'), tuT = wordAt(seg, 'tusk'), prT = wordAt(seg, 'provocacion');
  const ph1 = lerp(f, [peT - 8, peT], [1, 0], null);
  const ph2 = lerp(f, [peT - 6, peT + 4], [0, 1], null);
  const shield = pop(f, deT - 2, 12);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="ru-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a1636" />
          <stop offset="0.6" stopColor="#1a2a5a" />
          <stop offset="1" stopColor="#04070f" />
        </linearGradient>
        <radialGradient id="ru-shield" cx="50%" cy="40%" r="60%">
          <stop offset="0" stopColor="#6fb6ff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#1e5bd8" stopOpacity="0.1" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ru-sky)" />
      <Particles T={T} n={40} color="#ffffff" seed={77} speed={0.01} size={2} op={0.5} />
      {/* skyline de Varsovia: Palacio de la Cultura */}
      <g transform="translate(0 820)" opacity={0.95}>
        <path d="M0 140 L0 70 L90 70 L90 30 L160 30 L160 90 L240 90 L240 50 L300 50 L300 140 Z" fill="#0b1124" />
        <g transform="translate(540 0)">
          <path d="M-110 140 L-110 40 L-70 40 L-70 -20 L-40 -20 L-40 -110 L-20 -110 L-20 -170 L0 -230 L20 -170 L20 -110 L40 -110 L40 -20 L70 -20 L70 40 L110 40 L110 140 Z" fill="#0b1124" />
          {Array.from({ length: 18 }).map((_, i) => <rect key={i} x={-30 + (i % 4) * 16} y={-90 + Math.floor(i / 4) * 24} width={8} height={12} fill="#ffd77a" opacity={rnd(i + 3) > 0.4 ? 0.8 : 0.15} />)}
        </g>
        <path d="M680 140 L680 60 L760 60 L760 20 L830 20 L830 80 L920 80 L920 40 L1080 40 L1080 140 Z" fill="#0b1124" />
      </g>
      {/* fase 1: mapa con escudo */}
      <g opacity={ph1}>
        <g opacity={pop(f, 0, 14)}>
          <path d="M150 520 L330 490 L520 480 L700 510 L760 580 L740 680 L770 780 L720 880 L560 910 L380 900 L230 920 L130 880 L110 760 L100 620 Z" fill="#2a3556" stroke="#ff8aa0" strokeWidth={5} />
          <text x={440} y={620} textAnchor="middle" fontFamily={HEAD} fontSize={70} fill="#ffd0d8" letterSpacing={3}>POLONIA</text>
          <PolandFlag x={370} y={640} w={140} h={88} />
          {[{ x: 640, y: 820 }, { x: 590, y: 860 }, { x: 690, y: 760 }].map((h, i) => (
            <g key={i} transform={`translate(${h.x} ${h.y}) scale(${pop(f, caT + i * 5, 10)})`}>
              <circle r={14 + ((f + i * 8) % 24) * 1.6} fill="none" stroke="#ff3b4e" strokeWidth={4} opacity={1 - ((f + i * 8) % 24) / 24} />
              <circle r={12} fill="#ff3b4e" stroke={OUT} strokeWidth={3} />
            </g>
          ))}
          <Pill x={300} y={800} text="2 MISILES + 1 DRON" s={pop(f, caT + 6, 10) * lerp(f, [otT - 4, otT + 4], [1, 0], null)} bg="#ffffff" color={OUT} size={34} />
          <g transform="translate(190 555)" opacity={pop(f, vaT - 2, 10)}>
            <circle r={10} fill="#ffffff" stroke={OUT} strokeWidth={3} />
            <text x={18} y={-14} fontFamily={BODY} fontWeight={900} fontSize={24} fill="#ffffff">VARSOVIA</text>
          </g>
        </g>
        {/* escudo OTAN que cubre Polonia */}
        <g opacity={shield}>
          <path d="M440 470 Q 640 500 800 560 Q 820 780 440 950 Q 60 780 80 560 Q 240 500 440 470 Z" fill="url(#ru-shield)" stroke="#9fd0ff" strokeWidth={8} transform={`translate(440 700) scale(${0.6 + 0.4 * shield}) translate(-440 -700)`} />
          {Array.from({ length: 6 }).map((_, i) => {
            const a = (i / 6) * Math.PI * 2 + T * 0.02;
            return <circle key={i} cx={440 + Math.cos(a) * 330} cy={700 + Math.sin(a) * 200} r={6} fill="#cfe7ff" opacity={0.8} />;
          })}
        </g>
        <NatoBadge x={880} y={590} s={pop(f, otT - 4, 10)} r={80} />
        <g transform={`translate(880 720) scale(${pop(f, maT - 2, 10)})`}>
          <rect x={-120} y={-34} width={240} height={68} rx={14} fill="#ffffff" stroke={OUT} strokeWidth={5} />
          <text x={0} y={-4} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={20} fill="#5a6488">SECRETARIO GENERAL</text>
          <text x={0} y={26} textAnchor="middle" fontFamily={HEAD} fontSize={32} fill={OUT}>MARK RUTTE</text>
        </g>
        <BigText x={540} y={920} text="«CADA PALMO»" s={pop(f, paT - 2, 9)} size={84} fill="#9fd0ff" />
      </g>
      {/* fase 2: dos atriles con citas */}
      <g opacity={ph2}>
        {[{ x: 300, n: 'RUTTE', q: '«PELIGROSO»', t: peT, flag: 'nato' }, { x: 780, n: 'TUSK', q: '«PROVOCACIÓN»', t: prT, flag: 'pl' }].map((a, i) => {
          const s = pop(f, (i ? tuT : peT) - 6, 11);
          return (
            <g key={a.n} transform={`translate(${a.x} 760) scale(${s})`}>
              <path d="M-110 0 L110 0 L84 190 L-84 190 Z" fill="#1d2440" stroke={OUT} strokeWidth={6} />
              <rect x={-130} y={-30} width={260} height={40} rx={10} fill="#2b3560" stroke={OUT} strokeWidth={6} />
              <rect x={-90} y={40} width={180} height={56} rx={10} fill="#ffffff" stroke={OUT} strokeWidth={4} />
              <text x={0} y={82} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill={OUT}>{a.n}</text>
              {a.flag === 'nato' ? <NatoBadge x={0} y={140} s={1} r={30} /> : <PolandFlag x={-36} y={118} w={72} h={44} />}
              <path d="M-10 -30 L-24 -110" stroke="#9aa3b5" strokeWidth={6} />
              <circle cx={-26} cy={-116} r={12} fill="#3a3f52" stroke={OUT} strokeWidth={3} />
            </g>
          );
        })}
        <Stamp x={300} y={560} text="«PELIGROSO»" s={pop(f, peT, 8)} color="#c4001f" rot={-6} size={44} />
        <Stamp x={780} y={560} text="«PROVOCACIÓN»" s={pop(f, prT, 8)} color="#c4001f" rot={5} size={44} />
      </g>
    </svg>
  );
};

/* ===================== CAMPAÑA: BANCA Y OKUPAS ===================== */
const fmtNum = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
export const CampanaScene: React.FC<P> = ({ f, T, seg }) => {
  const ocT = wordAt(seg, 'ocho'), elT = wordAt(seg, 'elecciones'), saT = wordAt(seg, 'sanchez'), imT = wordAt(seg, 'impuesto');
  const baT = wordAt(seg, 'banca'), veT = wordAt(seg, 'veintisiete'), cuT = wordAt(seg, 'cuatrocientos'), viT = wordAt(seg, 'vivienda');
  const feT = wordAt(seg, 'feijoo'), doT = wordAt(seg, 'doce'), vaT = wordAt(seg, 'valencia'), deT = wordAt(seg, 'desalojar'), okT = wordAt(seg, 'okupas'), cuaT = wordAt(seg, 'cuarenta');
  const ph0 = lerp(f, [saT - 6, saT + 2], [1, 0], null);
  const ph1 = lerp(f, [saT - 4, saT + 4], [0, 1], null) * lerp(f, [feT - 8, feT], [1, 0], null);
  const ph2 = lerp(f, [feT - 6, feT + 2], [0, 1], null);
  const money = lerp(f, [cuT - 6, cuT + 20], [0, 1400]);
  const crowd = lerp(f, [doT - 4, doT + 22], [0, 12000]);
  const Atril: React.FC<{ x: number; y: number; name: string; s: number; c: string }> = ({ x, y, name, s, c }) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-100 0 L100 0 L80 170 L-80 170 Z" fill="#1d2440" stroke={OUT} strokeWidth={6} />
      <rect x={-120} y={-28} width={240} height={36} rx={10} fill={c} stroke={OUT} strokeWidth={6} />
      <rect x={-84} y={36} width={168} height={54} rx={10} fill="#ffffff" stroke={OUT} strokeWidth={4} />
      <text x={0} y={76} textAnchor="middle" fontFamily={HEAD} fontSize={36} fill={OUT}>{name}</text>
      <path d="M-8 -28 L-20 -100" stroke="#9aa3b5" strokeWidth={6} />
      <circle cx={-22} cy={-106} r={12} fill="#3a3f52" stroke={OUT} strokeWidth={3} />
    </g>
  );
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="ca-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a0f3a" />
          <stop offset="0.55" stopColor="#1a1f4a" />
          <stop offset="1" stopColor="#060814" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ca-bg)" />
      {/* focos de mitin */}
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d="M0 0 L-70 900 L70 900 Z" fill="#ffffff" opacity={0.05 + 0.03 * Math.sin(T * 0.08 + i)} transform={`translate(${140 + i * 270} 380) rotate(${Math.sin(T * 0.04 + i * 1.7) * 16})`} />
      ))}
      {/* confeti suave */}
      <Particles T={T} n={50} color="#ffe14d" seed={13} speed={-0.8} size={3} op={0.35} />
      {/* fase 0: cuenta atrás */}
      <g opacity={ph0}>
        <g transform={`translate(540 700) scale(${pop(f, ocT - 4, 10)})`}>
          <rect x={-160} y={-150} width={320} height={300} rx={28} fill="#ffffff" stroke={OUT} strokeWidth={8} />
          <rect x={-160} y={-150} width={320} height={70} rx={28} fill="#ff2d55" stroke={OUT} strokeWidth={8} />
          <text x={0} y={70} textAnchor="middle" fontFamily={HEAD} fontSize={200} fill={OUT}>8</text>
          <text x={0} y={128} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={36} fill="#5a6488">DÍAS</text>
        </g>
        <Pill x={540} y={930} text="ELECCIONES 29-N" s={pop(f, elT - 2, 10)} bg="#ffc400" color={OUT} size={44} />
      </g>
      {/* fase 1: Sánchez y el impuesto a la banca */}
      <g opacity={ph1}>
        <Atril x={200} y={760} name="SÁNCHEZ" s={pop(f, saT - 2, 11)} c="#6a74a8" />
        {/* banco */}
        <g transform={`translate(560 640) scale(${pop(f, baT - 4, 11)})`}>
          <path d="M-130 -40 L0 -110 L130 -40 Z" fill="#dfe6f1" stroke={OUT} strokeWidth={6} />
          <rect x={-130} y={-40} width={260} height={22} fill="#c9d3e6" stroke={OUT} strokeWidth={5} />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={-110 + i * 62} y={-14} width={34} height={110} fill="#f4f6fb" stroke={OUT} strokeWidth={4} />)}
          <rect x={-140} y={96} width={280} height={24} fill="#c9d3e6" stroke={OUT} strokeWidth={5} />
          <text x={0} y={-56} textAnchor="middle" fontFamily={HEAD} fontSize={28} fill={OUT}>BANCO</text>
        </g>
        <Pill x={560} y={520} text="IMPUESTO HASTA 2027" s={pop(f, veT - 4, 10)} bg="#ffc400" color={OUT} size={34} />
        {/* monedas viajando a las casas */}
        {f > cuT - 6 && Array.from({ length: 8 }).map((_, i) => {
          const p = ((f - cuT + i * 6) % 40) / 40;
          const x = 640 + p * 260, y = 700 + Math.sin(p * Math.PI) * -120 + p * 120;
          return <g key={i} transform={`translate(${x} ${y})`} opacity={Math.sin(p * Math.PI)}><circle r={16} fill="#ffd23f" stroke={OUT} strokeWidth={3} /><text y={7} textAnchor="middle" fontFamily={HEAD} fontSize={20} fill={OUT}>€</text></g>;
        })}
        <g transform={`translate(910 840) scale(${pop(f, viT - 4, 10)})`}>
          {[-50, 40].map((dx, i) => (
            <g key={i} transform={`translate(${dx} ${i * 10})`}>
              <path d="M-50 -10 L0 -60 L50 -10 Z" fill="#ff5a3c" stroke={OUT} strokeWidth={5} />
              <rect x={-40} y={-10} width={80} height={70} fill="#fff3d6" stroke={OUT} strokeWidth={5} />
              <rect x={-12} y={22} width={24} height={38} fill="#8a5a2b" stroke={OUT} strokeWidth={3} />
            </g>
          ))}
        </g>
        <g transform={`translate(560 870) scale(${pop(f, cuT - 4, 10)})`}>
          <rect x={-150} y={-50} width={300} height={100} rx={20} fill="#ffffff" stroke={OUT} strokeWidth={6} />
          <text x={0} y={18} textAnchor="middle" fontFamily={HEAD} fontSize={60} fill="#1a8a4a">{fmtNum(money)} M€</text>
        </g>
        <Pill x={910} y={950} text="VIVIENDA" s={pop(f, viT, 10)} bg="#2fbf71" size={34} />
      </g>
      {/* fase 2: Feijóo en Valencia */}
      <g opacity={ph2}>
        <Atril x={880} y={760} name="FEIJÓO" s={pop(f, feT - 2, 11)} c="#6a74a8" />
        {/* público */}
        <g opacity={pop(f, doT - 6, 14)}>
          {Array.from({ length: 60 }).map((_, i) => {
            const row = Math.floor(i / 15), col = i % 15;
            const x = 70 + col * 44 + (row % 2) * 20, y = 880 + row * 30;
            const jump = Math.max(0, Math.sin(T * 0.25 + i * 1.3)) * 8;
            return (
              <g key={i} transform={`translate(${x} ${y - jump})`}>
                <circle cy={-30} r={14} fill={['#ffb48a', '#d9926a', '#f2c6a0', '#a8714a'][i % 4]} stroke={OUT} strokeWidth={2} />
                <path d="M-18 0 Q -18 -18 0 -18 Q 18 -18 18 0 L18 20 L-18 20 Z" fill={['#2b3560', '#4a5568', '#3a6a8a', '#6a4a8a'][i % 4]} stroke={OUT} strokeWidth={2} />
              </g>
            );
          })}
        </g>
        <g transform={`translate(330 560) scale(${pop(f, doT - 4, 10)})`}>
          <rect x={-200} y={-60} width={400} height={120} rx={20} fill="#ffffff" stroke={OUT} strokeWidth={6} />
          <text x={0} y={10} textAnchor="middle" fontFamily={HEAD} fontSize={70} fill={OUT}>{fmtNum(crowd)}</text>
          <text x={0} y={46} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={26} fill="#5a6488">PERSONAS EN VALENCIA</text>
        </g>
        {/* llave / casa recuperada */}
        <g transform={`translate(330 740) scale(${pop(f, deT - 4, 10)})`}>
          <path d="M-70 -10 L0 -70 L70 -10 Z" fill="#ff5a3c" stroke={OUT} strokeWidth={5} />
          <rect x={-56} y={-10} width={112} height={90} fill="#fff3d6" stroke={OUT} strokeWidth={5} />
          <rect x={-16} y={30} width={32} height={50} fill="#8a5a2b" stroke={OUT} strokeWidth={3} />
          <g transform={`translate(110 10) rotate(${Math.sin(T * 0.2) * 10})`}>
            <circle r={20} fill="none" stroke="#ffd23f" strokeWidth={10} />
            <path d="M20 0 H70 M56 0 V16 M44 0 V12" stroke="#ffd23f" strokeWidth={10} strokeLinecap="round" />
          </g>
        </g>
        <Pill x={330} y={860} text={`OKUPAS: DESALOJO EN 48 H`} s={pop(f, cuaT - 2, 10)} bg="#ffc400" color={OUT} size={34} />
        <Pill x={330} y={860} text="OKUPAS" s={pop(f, okT - 2, 10) * lerp(f, [cuaT - 4, cuaT - 2], [1, 0], null)} bg="#ff2d55" size={34} />
      </g>
    </svg>
  );
};

/* ===================== FRANCIA: SEXTO SÁBADO DE PROTESTAS ===================== */
export const FranciaScene: React.FC<P> = ({ f, T, seg }) => {
  const frT = wordAt(seg, 'francia'), sxT = wordAt(seg, 'sexto'), prT = wordAt(seg, 'protestas'), coT = wordAt(seg, 'coste');
  const seT = wordAt(seg, 'setenta'), poT = wordAt(seg, 'policias'), meT = wordAt(seg, 'menos'), inT = wordAt(seg, 'incidentes'), siT = wordAt(seg, 'sigueme');
  const ph1 = lerp(f, [meT - 8, meT], [1, 0], null);
  const ph2 = lerp(f, [meT - 6, meT + 2], [0, 1], null);
  const cops = lerp(f, [seT - 4, seT + 20], [0, 70000]);
  const siren = Math.floor(T / 6) % 2;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="fr-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#141a3a" />
          <stop offset="0.5" stopColor="#3a2a4a" />
          <stop offset="0.75" stopColor="#5a3a3a" />
          <stop offset="1" stopColor="#0a0a14" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#fr-sky)" />
      {/* luces de sirena en el cielo */}
      <rect width={1080} height={1000} fill={siren ? '#1e5bd8' : '#ff2d55'} opacity={f > seT ? 0.07 : 0.02} />
      {/* torre Eiffel */}
      <g transform="translate(860 540)" opacity={0.9}>
        <path d="M0 -60 L-10 0 L-40 200 L-90 420 L-50 420 L-20 300 L20 300 L50 420 L90 420 L40 200 L10 0 Z" fill="#0b0d18" />
        <path d="M-44 190 H44 M-70 320 H70" stroke="#0b0d18" strokeWidth={14} />
        <circle cx={0} cy={-64} r={6} fill="#ffd77a" opacity={0.5 + 0.5 * Math.sin(T * 0.3)} />
      </g>
      {/* edificios haussmannianos */}
      <g transform="translate(0 760)">
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${i * 190} 0)`}>
            <rect x={0} y={0} width={180} height={220} fill="#1a1c2e" stroke={OUT} strokeWidth={3} />
            <path d="M0 0 L20 -40 L160 -40 L180 0 Z" fill="#2a2e48" stroke={OUT} strokeWidth={3} />
            {Array.from({ length: 6 }).map((_, k) => <rect key={k} x={20 + (k % 3) * 52} y={30 + Math.floor(k / 3) * 80} width={34} height={50} fill="#ffd77a" opacity={rnd(i * 7 + k) > 0.4 ? 0.7 : 0.1} />)}
          </g>
        ))}
      </g>
      {/* fase 1: manifestación y despliegue */}
      <g opacity={ph1}>
        <g opacity={pop(f, frT - 2, 12)}>
          <FranceFlag x={60} y={490} w={150} h={96} />
        </g>
        <g transform={`translate(560 560) scale(${pop(f, sxT - 2, 10)})`}>
          <rect x={-150} y={-70} width={300} height={140} rx={22} fill="#ffffff" stroke={OUT} strokeWidth={6} />
          <text x={-60} y={40} textAnchor="middle" fontFamily={HEAD} fontSize={120} fill="#0055a4">6º</text>
          <text x={60} y={-4} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill={OUT}>SÁBADO</text>
          <text x={60} y={40} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill="#ef4135">SEGUIDO</text>
        </g>
        {/* manifestantes con pancartas */}
        <g opacity={pop(f, prT - 4, 14)}>
          {Array.from({ length: 12 }).map((_, i) => {
            const x = 60 + i * 52 + Math.sin(T * 0.05) * 6;
            const y = 930 + (i % 2) * 14;
            const bob = Math.abs(Math.sin(T * 0.22 + i)) * 10;
            return (
              <g key={i} transform={`translate(${x} ${y - bob})`}>
                <circle cy={-34} r={14} fill={['#ffb48a', '#d9926a', '#f2c6a0', '#a8714a'][i % 4]} stroke={OUT} strokeWidth={2} />
                <path d="M-18 0 Q -18 -18 0 -18 Q 18 -18 18 0 L18 24 L-18 24 Z" fill={i % 3 === 0 ? '#ffe14d' : ['#2b3560', '#6a4a8a', '#3a6a8a'][i % 3]} stroke={OUT} strokeWidth={2} />
                {i % 3 === 1 && (
                  <g transform="translate(14 -70)">
                    <path d="M0 0 V50" stroke="#8a5a2b" strokeWidth={5} />
                    <rect x={-34} y={-36} width={68} height={40} fill="#ffffff" stroke={OUT} strokeWidth={3} />
                    <text x={0} y={-8} textAnchor="middle" fontFamily={HEAD} fontSize={20} fill="#ef4135">€€€</text>
                  </g>
                )}
              </g>
            );
          })}
        </g>
        <Pill x={300} y={700} text="COSTE DE LA VIDA" s={pop(f, coT - 2, 10)} bg="#ef4135" size={38} />
        {/* muro de escudos policiales */}
        <g opacity={pop(f, seT - 4, 12)}>
          {Array.from({ length: 5 }).map((_, i) => (
            <g key={i} transform={`translate(${720 + i * 66} 900)`}>
              <rect x={-28} y={-80} width={56} height={110} rx={8} fill="#bfe6ff" fillOpacity={0.35} stroke="#dff3ff" strokeWidth={4} />
              <text x={0} y={-20} textAnchor="middle" fontFamily={HEAD} fontSize={14} fill="#ffffff">POLICE</text>
              <circle cy={-100} r={20} fill="#1b2a4a" stroke={OUT} strokeWidth={3} />
            </g>
          ))}
        </g>
        <g transform={`translate(800 720) scale(${pop(f, seT - 2, 10)})`}>
          <rect x={-170} y={-60} width={340} height={120} rx={20} fill="#1b2a4a" stroke={OUT} strokeWidth={6} />
          <rect x={-150} y={-74} width={60} height={20} rx={6} fill={siren ? '#2fd8ff' : '#ff3b4e'} stroke={OUT} strokeWidth={3} />
          <rect x={90} y={-74} width={60} height={20} rx={6} fill={siren ? '#ff3b4e' : '#2fd8ff'} stroke={OUT} strokeWidth={3} />
          <text x={0} y={14} textAnchor="middle" fontFamily={HEAD} fontSize={66} fill="#ffffff">{fmtNum(cops)}</text>
          <text x={0} y={48} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={24} fill="#bfe6ff" opacity={pop(f, poT - 2, 10)}>POLICÍAS Y GENDARMES</text>
        </g>
      </g>
      {/* fase 2: menos gente pero incidentes */}
      <g opacity={ph2}>
        <Card x={300} y={680} w={420} h={300} s={pop(f, meT - 2, 11)} bg="#ffffff">
          <text x={0} y={-100} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={28} fill="#5a6488">MANIFESTANTES</text>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const h = [180, 150, 120, 95, 80, 64][i] * lerp(f, [meT + i * 2, meT + 10 + i * 2], [0, 1]);
            return <rect key={i} x={-170 + i * 58} y={110 - h} width={42} height={h} rx={6} fill={i === 5 ? '#ef4135' : '#9aa3b5'} stroke={OUT} strokeWidth={3} />;
          })}
          <path d="M-150 -50 L150 80" stroke="#ef4135" strokeWidth={8} strokeLinecap="round" opacity={pop(f, meT + 14, 10)} />
          <path d="M150 80 L122 52 M150 80 L112 86" stroke="#ef4135" strokeWidth={8} strokeLinecap="round" opacity={pop(f, meT + 14, 10)} />
        </Card>
        {/* contenedor ardiendo con humo y gas */}
        <g transform={`translate(790 820) scale(${pop(f, inT - 4, 10)})`}>
          {[0, 1, 2, 3].map((i) => {
            const g = (T * 0.9 + i * 22) % 88;
            return <circle key={i} cx={Math.sin(g * 0.08 + i) * 30} cy={-80 - g * 1.6} r={24 + g * 0.5} fill="#9aa3b5" opacity={0.5 * (1 - g / 88)} />;
          })}
          <rect x={-80} y={-40} width={160} height={90} rx={8} fill="#2e6b3a" stroke={OUT} strokeWidth={5} />
          <rect x={-86} y={-50} width={172} height={18} rx={6} fill="#24552e" stroke={OUT} strokeWidth={5} />
          <circle cx={-56} cy={58} r={12} fill={OUT} /><circle cx={56} cy={58} r={12} fill={OUT} />
          <Flame x={-30} y={-48} s={0.8} T={T} />
          <Flame x={30} y={-48} s={0.65} T={T + 9} />
        </g>
        <Pill x={790} y={560} text="INCIDENTES" s={pop(f, inT, 10)} bg="#ff8a00" color={OUT} size={44} />
        <Pill x={540} y={940} text="SÍGUEME PARA MÁS" s={pop(f, siT, 9)} bg="#ff2d55" size={44} />
      </g>
    </svg>
  );
};

/* =====================================================================
   RESUMEN SEMANAL 2026-11-22
   ===================================================================== */

/* ---------- 1. TRUMP, XI Y PUTIN, JUNTOS (Shenzhen) ---------- */
const Tower: React.FC<{ x: number; w: number; h: number; c: string; T: number; i: number }> = ({ x, w, h, c, T, i }) => (
  <g>
    <rect x={x} y={960 - h} width={w} height={h} fill="#0b1230" stroke={OUT} strokeWidth={3} />
    <rect x={x} y={960 - h} width={w} height={6} fill={c} opacity={0.9} />
    {Array.from({ length: Math.floor(h / 34) }).map((_, r) =>
      Array.from({ length: Math.max(1, Math.floor(w / 26)) }).map((__, k) => (
        <rect key={`${r}-${k}`} x={x + 6 + k * 26} y={960 - h + 18 + r * 34} width={12} height={16}
          fill={c} opacity={rnd(i * 31 + r * 7 + k) > 0.55 ? 0.25 + 0.5 * Math.abs(Math.sin(T * 0.03 + r + k + i)) : 0.06} />
      ))
    )}
  </g>
);
const Atom: React.FC<{ x: number; y: number; s: number; T: number }> = ({ x, y, s, T }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 60, 120].map((a) => (
      <ellipse key={a} rx={46} ry={16} fill="none" stroke="#2fd8ff" strokeWidth={5} transform={`rotate(${a + T * 0.8})`} />
    ))}
    <circle r={11} fill="#ffd23f" stroke={OUT} strokeWidth={3} />
  </g>
);
const Barrel: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-30} y={-42} width={60} height={84} rx={10} fill="#1d1f2b" stroke={OUT} strokeWidth={4} />
    <path d="M-30 -16 H30 M-30 16 H30" stroke="#5a5f78" strokeWidth={5} />
    <path d="M0 -14 Q -12 2 0 12 Q 12 2 0 -14 Z" fill="#ffd23f" />
  </g>
);
export const TrioScene: React.FC<P> = ({ f, T, seg }) => {
  const cuT = wordAt(seg, 'cumbre'), shT = wordAt(seg, 'shenzhen'), trT = wordAt(seg, 'trump'), xiT = wordAt(seg, 'shi'), puT = wordAt(seg, 'putin');
  const prT = wordAt(seg, 'primera'), hoT = wordAt(seg, 'hora'), veT = wordAt(seg, 'veinte');
  const deT = wordAt(seg, 'declaracion'), nuT = wordAt(seg, 'nucleares'), peT = wordAt(seg, 'petroleo'), niT = wordAt(seg, 'ningun'), ucT = wordAt(seg, 'ucrania');
  const ph1 = lerp(f, [deT - 8, deT], [1, 0], null);
  const ph2 = lerp(f, [deT - 6, deT + 4], [0, 1], null);
  const seats = [
    { x: 540, y: 600, flag: 'cn', name: 'XI', t: xiT },
    { x: 330, y: 800, flag: 'us', name: 'TRUMP', t: trT },
    { x: 750, y: 800, flag: 'ru', name: 'PUTIN', t: puT },
  ];
  const clock = lerp(f, [hoT - 4, veT + 12], [0, 80]);
  const towers = [[0, 110, 300, '#ff4d9d'], [120, 80, 420, '#2fd8ff'], [210, 120, 260, '#ffd23f'], [345, 70, 470, '#7a6cff'],
    [425, 130, 340, '#ff4d9d'], [570, 90, 500, '#2fd8ff'], [670, 110, 310, '#ffd23f'], [790, 80, 440, '#7a6cff'], [880, 120, 360, '#ff4d9d'], [1010, 70, 280, '#2fd8ff']] as const;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="tr-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#120a2e" /><stop offset="0.5" stopColor="#2a1456" /><stop offset="1" stopColor="#060818" />
        </linearGradient>
        <radialGradient id="tr-spot" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fff2c4" stopOpacity="0.55" /><stop offset="1" stopColor="#fff2c4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tr-paper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff8e6" /><stop offset="1" stopColor="#f1e2bd" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#tr-sky)" />
      <Particles T={T} n={40} color="#ffffff" seed={77} speed={0.02} size={2} op={0.5} />
      {/* skyline de Shenzhen */}
      <g opacity={0.9}>
        {towers.map(([x, w, h, c], i) => <Tower key={i} x={x} w={w} h={h * lerp(f, [i * 2, i * 2 + 14], [0.2, 1])} c={c} T={T} i={i} />)}
        {/* torre Ping An con aguja */}
        <path d={`M560 ${960 - 500} L600 ${960 - 560} L640 ${960 - 500} Z`} fill="#0b1230" stroke="#2fd8ff" strokeWidth={3} />
        <rect x={597} y={960 - 640} width={6} height={80} fill="#2fd8ff" opacity={0.5 + 0.5 * Math.sin(T * 0.2)} />
      </g>
      <rect x={0} y={480} width={1080} height={480} fill="#060818" opacity={0.25 + 0.45 * ph1} />
      <Pill x={230} y={930} text="SHENZHEN · CHINA" s={pop(f, shT - 2, 11) * ph1} bg="#e3122b" size={34} />
      {/* fase 1: mesa a tres */}
      <g opacity={ph1}>
        <circle cx={540} cy={740} r={260} fill="url(#tr-spot)" opacity={pop(f, cuT, 14)} />
        <g transform={`translate(540 740) scale(${pop(f, cuT + 2, 12)})`}>
          <ellipse cx={0} cy={14} rx={170} ry={70} fill="#000" opacity={0.4} />
          <ellipse cx={0} cy={0} rx={170} ry={70} fill="#7a3b1f" stroke={OUT} strokeWidth={6} />
          <ellipse cx={0} cy={-6} rx={150} ry={56} fill="#9a522a" />
          <path d="M-60 -10 Q 0 -30 60 -10" stroke="#e3c08a" strokeWidth={4} fill="none" opacity={0.6} />
          {/* reloj sobre la mesa */}
          <g transform="translate(0 -6)" opacity={f > hoT - 6 ? 1 : 0}>
            <circle r={44} fill="#ffffff" stroke={OUT} strokeWidth={5} />
            <path d={`M0 0 L0 -36 A36 36 0 ${clock > 30 ? 1 : 0} 1 ${36 * Math.sin((clock / 60) * Math.PI * 2)} ${-36 * Math.cos((clock / 60) * Math.PI * 2)} Z`} fill="#ff4d9d" opacity={0.7} />
            <path d={`M0 0 L${30 * Math.sin((clock / 60) * Math.PI * 2)} ${-30 * Math.cos((clock / 60) * Math.PI * 2)}`} stroke={OUT} strokeWidth={5} strokeLinecap="round" />
            <circle r={5} fill={OUT} />
          </g>
        </g>
        {seats.map((st) => {
          const s = pop(f, st.t - 3, 10);
          return (
            <g key={st.name} transform={`translate(${st.x} ${st.y}) scale(${s})`}>
              <rect x={-80} y={-20} width={160} height={110} rx={16} fill="#1c1640" stroke={OUT} strokeWidth={6} />
              <rect x={-80} y={-20} width={160} height={14} rx={6} fill="#ffd23f" />
              {st.flag === 'us' && <USFlag x={-55} y={-110} w={110} h={72} />}
              {st.flag === 'cn' && <ChinaFlag x={-55} y={-110} w={110} h={72} />}
              {st.flag === 'ru' && <RussiaFlag x={-55} y={-110} w={110} h={72} />}
              <path d="M-55 -110 L-55 -20" stroke={OUT} strokeWidth={6} />
              <rect x={-70} y={20} width={140} height={50} rx={10} fill="#ffffff" stroke={OUT} strokeWidth={4} />
              <text x={0} y={58} textAnchor="middle" fontFamily={HEAD} fontSize={38} fill={OUT}>{st.name}</text>
            </g>
          );
        })}
        <Stamp x={820} y={600} text="1ª VEZ" s={pop(f, prT, 9)} color="#e3122b" rot={10} size={56} />
        <Pill x={250} y={600} text="1 H 20 MIN" s={pop(f, veT, 10)} bg="#ffffff" color={OUT} size={40} />
      </g>
      {/* fase 2: declaración */}
      <g opacity={ph2}>
        <g transform={`translate(440 700) scale(${pop(f, deT, 12) * 0.92}) rotate(${-2 + Math.sin(T * 0.05)})`}>
          <rect x={-250} y={-200} width={500} height={420} rx={18} fill={OUT} opacity={0.4} transform="translate(10 12)" />
          <rect x={-250} y={-200} width={500} height={420} rx={18} fill="url(#tr-paper)" stroke={OUT} strokeWidth={6} />
          <rect x={-270} y={-215} width={540} height={34} rx={17} fill="#d9c08a" stroke={OUT} strokeWidth={5} />
          <rect x={-270} y={200} width={540} height={34} rx={17} fill="#d9c08a" stroke={OUT} strokeWidth={5} />
          <text x={0} y={-130} textAnchor="middle" fontFamily={HEAD} fontSize={48} fill="#2a1456" letterSpacing={2}>DECLARACIÓN</text>
          <text x={0} y={-82} textAnchor="middle" fontFamily={HEAD} fontSize={48} fill="#e3122b" letterSpacing={2}>DE PAZ</text>
          {/* palomas */}
          <path d="M-200 -110 q 20 -24 40 -6 q 16 -18 30 -2 q -20 10 -40 10 Z" fill="#ffffff" stroke={OUT} strokeWidth={3} />
          <path d="M200 -110 q -20 -24 -40 -6 q -16 -18 -30 -2 q 20 10 40 10 Z" fill="#ffffff" stroke={OUT} strokeWidth={3} />
          {/* puntos */}
          <g opacity={pop(f, nuT - 4, 10)}>
            <Atom x={-150} y={-10} s={0.9} T={T} />
            <text x={-90} y={2} fontFamily={BODY} fontWeight={900} fontSize={29} fill="#2a1456">ARMAS NUCLEARES</text>
          </g>
          <g opacity={pop(f, peT - 4, 10)}>
            <Barrel x={-150} y={80} s={0.9} />
            <text x={-90} y={92} fontFamily={BODY} fontWeight={900} fontSize={34} fill="#2a1456">PETRÓLEO</text>
          </g>
          {/* sellos de firma */}
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={-80 + i * 80} cy={160} r={22} fill={['#1e5bd8', '#e3122b', '#ffffff'][i]} stroke={OUT} strokeWidth={4} opacity={pop(f, deT + 10 + i * 4, 10)} />
          ))}
        </g>
        <g transform={`translate(900 620) scale(${pop(f, ucT - 2, 10)})`}>
          <UkraineFlag x={-80} y={-50} w={160} h={100} />
          <path d="M-90 -60 L90 60 M90 -60 L-90 60" stroke="#e3122b" strokeWidth={12} strokeLinecap="round" opacity={0.9} />
        </g>
        <Pill x={900} y={730} text="SIN PLAN" s={pop(f, niT, 10)} bg="#e3122b" size={38} />
      </g>
    </svg>
  );
};

/* ---------- 2. RUSIA ATACA Y TOCA POLONIA (serio) ---------- */
export const OleadaScene: React.FC<P> = ({ f, T, seg }) => {
  const ruT = wordAt(seg, 'rusia'), ucT = wordAt(seg, 'ucrania'), ciT = wordAt(seg, 'cien'), drT = wordAt(seg, 'drones');
  const ocT = wordAt(seg, 'ocho'), poT = wordAt(seg, 'polonia'), vaT = wordAt(seg, 'varsovia'), prT = wordAt(seg, 'provocacion');
  const mis = lerp(f, [ciT - 6, ciT + 24], [0, 100]);
  const drn = lerp(f, [drT - 20, drT + 14], [0, 400]);
  const zoom = lerp(f, [poT - 10, poT + 14], [0, 1]);
  // Ucrania (derecha) y Polonia (izquierda) muy simplificadas
  const UKR = 'M420 640 L520 600 L640 590 L760 560 L900 580 L1040 620 L1080 700 L1040 790 L940 820 L860 880 L760 900 L700 860 L600 880 L520 840 L440 800 L410 720 Z';
  const POL = 'M60 560 L200 520 L330 540 L420 600 L420 640 L410 720 L440 800 L380 850 L260 860 L150 830 L70 760 L40 660 Z';
  const cities = [{ x: 720, y: 680, n: 'KIEV' }, { x: 470, y: 760, n: 'LEÓPOLIS' }];
  const impacts = [{ x: 720, y: 680 }, { x: 470, y: 760 }, { x: 850, y: 760 }, { x: 600, y: 820 }, { x: 960, y: 680 }, { x: 650, y: 620 }];
  const falls = [{ x: 330, y: 740, k: 'm' }, { x: 360, y: 820, k: 'm' }, { x: 300, y: 660, k: 'd' }];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="ol-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#05070f" /><stop offset="0.55" stopColor="#141a2b" /><stop offset="1" stopColor="#04060c" />
        </linearGradient>
        <radialGradient id="ol-hit" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffb347" stopOpacity="0.95" /><stop offset="1" stopColor="#ff3b1a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ol-sky)" />
      <Particles T={T} n={24} color="#ffb38a" seed={9} speed={0.4} size={2.5} op={0.35} />
      <g transform={`translate(${zoom * 160} 0)`}>
        <path d={POL} fill={zoom > 0.1 ? '#4a1f2a' : '#2a2f40'} stroke={zoom > 0.1 ? '#ff6a7a' : '#6a7392'} strokeWidth={4} opacity={0.95} />
        <path d={UKR} fill="#22324f" stroke="#ffd700" strokeWidth={4} opacity={pop(f, ucT - 4, 14)} />
        <text x={820} y={640} textAnchor="middle" fontFamily={HEAD} fontSize={44} fill="#ffd700" letterSpacing={3} opacity={pop(f, ucT, 12) * (1 - zoom)}>UCRANIA</text>
        <text x={210} y={630} textAnchor="middle" fontFamily={HEAD} fontSize={44} fill="#ffffff" letterSpacing={3} opacity={0.5 + zoom * 0.5}>POLONIA</text>
        {cities.map((c) => (
          <g key={c.n} transform={`translate(${c.x} ${c.y})`}>
            <circle r={9} fill="#ffffff" stroke={OUT} strokeWidth={3} />
            <text y={-18} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={22} fill="#ffffff" stroke={OUT} strokeWidth={4} paintOrder="stroke">{c.n}</text>
          </g>
        ))}
        {/* oleadas desde el este */}
        {Array.from({ length: 10 }).map((_, i) => {
          const st = ruT + i * 9;
          const p = lerp(f, [st, st + 36], [0, 1], (t) => t);
          if (p <= 0 || p >= 1) return null;
          const tg = impacts[i % impacts.length];
          const x = 1120 + (tg.x - 1120) * p, y = 500 + i * 6 + (tg.y - 500 - i * 6) * p - Math.sin(p * Math.PI) * 60;
          const ang = (Math.atan2(tg.y - 500, tg.x - 1120) * 180) / Math.PI;
          return i % 3 === 2 ? <Drone key={i} x={x} y={y} s={1.2} c="#c9ced8" /> : <Missile key={i} x={x} y={y} r={ang} s={0.6} />;
        })}
        {impacts.map((im, i) => {
          const h = f - (ruT + i * 9 + 36);
          if (h < 0) return null;
          return (
            <g key={i} transform={`translate(${im.x} ${im.y})`}>
              <circle r={26 + (h % 40) * 1.5} fill="url(#ol-hit)" opacity={0.85 - (h % 40) / 60} />
              <circle r={6} fill="#ff3b1a" />
            </g>
          );
        })}
        {/* caídas en Polonia */}
        {falls.map((fl, i) => {
          const st = poT - 6 + i * 6;
          const p = lerp(f, [st, st + 18], [0, 1], (t) => t * t);
          if (p <= 0) return null;
          const x = fl.x + 300 * (1 - p), y = fl.y - 220 * (1 - p);
          return (
            <g key={i}>
              {p < 1 ? (fl.k === 'm' ? <Missile x={x} y={y} r={150} s={0.7} /> : <Drone x={x} y={y} s={1.5} c="#ffffff" />) : (
                <g transform={`translate(${fl.x} ${fl.y})`}>
                  <circle r={18 + Math.sin(T * 0.3 + i) * 5} fill="none" stroke="#ff3b4e" strokeWidth={5} />
                  <circle r={7} fill="#ff3b4e" />
                </g>
              )}
            </g>
          );
        })}
      </g>
      {/* contadores */}
      <g transform={`translate(230 520) scale(${pop(f, ciT - 6, 11) * (1 - zoom)})`}>
        <rect x={-180} y={-50} width={360} height={100} rx={20} fill="#0b0f1c" stroke="#ff3b4e" strokeWidth={5} />
        <text x={-20} y={22} textAnchor="middle" fontFamily={HEAD} fontSize={64} fill="#ffffff">{fmtCount(mis)}</text>
        <text x={100} y={18} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={24} fill="#ff9aa6">MISILES</text>
        <text x={-130} y={20} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={26} fill="#ff9aa6">≈</text>
      </g>
      <g transform={`translate(850 520) scale(${pop(f, drT - 18, 11) * (1 - zoom)})`}>
        <rect x={-180} y={-50} width={360} height={100} rx={20} fill="#0b0f1c" stroke="#ffb347" strokeWidth={5} />
        <text x={-30} y={22} textAnchor="middle" fontFamily={HEAD} fontSize={64} fill="#ffffff">+{fmtCount(drn)}</text>
        <text x={100} y={18} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={24} fill="#ffd2a0">DRONES</text>
      </g>
      <g transform={`translate(780 905) scale(${pop(f, ocT - 2, 12) * (1 - zoom)})`}>
        <rect x={-200} y={-42} width={400} height={84} rx={14} fill="#1a1d26" stroke="#c9ced8" strokeWidth={4} />
        <text x={0} y={16} textAnchor="middle" fontFamily={HEAD} fontSize={44} fill="#ffffff" letterSpacing={2}>AL MENOS 8 MUERTOS</text>
      </g>
      {/* fase Polonia */}
      <g opacity={zoom}>
        <g transform={`translate(860 560) scale(${pop(f, poT, 11)})`}>
          <rect x={-160} y={-60} width={320} height={120} rx={18} fill="#ffffff" stroke={OUT} strokeWidth={6} />
          <PolandFlag x={-140} y={-38} w={100} h={64} />
          <text x={50} y={-6} textAnchor="middle" fontFamily={HEAD} fontSize={42} fill={OUT}>2 MISILES</text>
          <text x={50} y={38} textAnchor="middle" fontFamily={HEAD} fontSize={42} fill="#dc143c">+ 1 DRON</text>
        </g>
        <Pill x={780} y={900} text="«PROVOCACIÓN»" s={pop(f, prT - 2, 10)} bg="#dc143c" size={44} />
        <text x={780} y={800} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={30} fill="#ffffff" opacity={pop(f, vaT, 12)}>VARSOVIA:</text>
      </g>
    </svg>
  );
};

/* ---------- 3. VIERNES NEGRO EN WALL STREET ---------- */
export const DesplomeScene: React.FC<P> = ({ f, T, seg }) => {
  const viT = wordAt(seg, 'viernes'), inT = wordAt(seg, 'inteligencia'), naT = wordAt(seg, 'nasdaq'), nvT = wordAt(seg, 'nvidia');
  const caT = wordAt(seg, 'catorce'), spT = wordAt(seg, 'and') - 4, coT = wordAt(seg, 'correccion'), baT = wordAt(seg, 'bateria');
  const fall = lerp(f, [viT, coT + 10], [0, 1], (t) => t);
  const candles = Array.from({ length: 16 }).map((_, i) => {
    const base = 560 + i * 22 + Math.sin(i * 1.7) * 18;
    return { x: 90 + i * 56, o: base - 10, c: base + 26 + rnd(i) * 20 };
  });
  const shown = Math.floor(fall * 16);
  const batt = lerp(f, [baT - 2, baT + 26], [1, 0.12]);
  const shake = f > viT && f < viT + 10 ? Math.sin(f * 3) * 6 : 0;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="ds-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a0508" /><stop offset="0.5" stopColor="#2a0a10" /><stop offset="1" stopColor="#080204" />
        </linearGradient>
        <linearGradient id="ds-scr" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b0f1c" /><stop offset="1" stopColor="#140a12" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ds-bg)" />
      {/* columnas de Wall Street al fondo */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i} opacity={0.18}>
          <rect x={60 + i * 175} y={470} width={70} height={500} fill="#ffffff" />
          <rect x={45 + i * 175} y={460} width={100} height={20} fill="#ffffff" />
        </g>
      ))}
      <Particles T={T} n={20} color="#ff3b4e" seed={5} speed={-0.6} size={3} op={0.4} />
      {/* pantalla con velas */}
      <g transform={`translate(${shake} 0)`}>
        <rect x={50} y={480} width={980} height={360} rx={22} fill="url(#ds-scr)" stroke={OUT} strokeWidth={7} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M70 ${540 + i * 80} H1010`} stroke="#2a3150" strokeWidth={2} />)}
        {candles.slice(0, shown).map((c, i) => (
          <g key={i}>
            <path d={`M${c.x} ${c.o - 18} V${c.c + 16}`} stroke="#ff6a7a" strokeWidth={3} />
            <rect x={c.x - 16} y={c.o} width={32} height={c.c - c.o} fill="#ff2d55" stroke={OUT} strokeWidth={2} />
          </g>
        ))}
        {shown > 1 && (
          <path d={`M${candles[0].x} ${candles[0].o} ${candles.slice(1, shown).map((c) => `L${c.x} ${c.c}`).join(' ')}`} fill="none" stroke="#ffd23f" strokeWidth={4} strokeDasharray="10 6" />
        )}
        <text x={80} y={525} fontFamily={BODY} fontWeight={900} fontSize={24} fill="#8a93b8">20 NOV · CIERRE</text>
        <g transform={`translate(860 525) scale(${pop(f, inT - 2, 10)})`}>
          <rect x={-120} y={-24} width={240} height={44} rx={22} fill="#7a6cff" stroke={OUT} strokeWidth={4} />
          <text x={0} y={10} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={24} fill="#ffffff">DUDAS SOBRE LA IA</text>
        </g>
      </g>
      {/* tickers */}
      {[
        { n: 'NASDAQ', v: '-5,3 %', t: naT, x: 200 },
        { n: 'NVIDIA', v: '-14 %', t: caT - 4, x: 540 },
        { n: 'S&P 500', v: '-3,7 %', t: spT, x: 880 },
      ].map((k) => {
        const s = pop(f, k.t - 2, 10);
        return (
          <g key={k.n} transform={`translate(${k.x} ${905}) scale(${s})`}>
            <rect x={-150} y={-52} width={300} height={104} rx={18} fill="#ffffff" stroke={OUT} strokeWidth={6} />
            <text x={0} y={-14} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={26} fill="#5a6488">{k.n}</text>
            <text x={-10} y={38} textAnchor="middle" fontFamily={HEAD} fontSize={52} fill="#e3122b">{k.v}</text>
            <path d="M100 14 L126 14 L113 36 Z" fill="#e3122b" />
          </g>
        );
      })}
      <Stamp x={540} y={680} text="CORRECCIÓN" s={pop(f, coT, 9)} color="#e3122b" rot={-7} size={70} />
      {/* batería del robot */}
      <g transform={`translate(900 620) scale(${pop(f, baT - 2, 10)})`} opacity={f > baT - 2 ? 1 : 0}>
        <rect x={-70} y={-36} width={140} height={72} rx={12} fill="#0b0f1c" stroke="#ffffff" strokeWidth={6} />
        <rect x={70} y={-14} width={14} height={28} rx={4} fill="#ffffff" />
        <rect x={-60} y={-26} width={120 * batt} height={52} rx={6} fill={batt > 0.4 ? '#2fbf71' : '#ff3b4e'} />
        <text x={0} y={70} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={24} fill="#ffffff">{Math.round(batt * 100)} %</text>
      </g>
    </svg>
  );
};

/* ---------- 4. ELECCIONES EL 29 DE NOVIEMBRE ---------- */
export const UrnasScene: React.FC<P> = ({ f, T, seg }) => {
  const ulT = wordAt(seg, 'ultima'), doT = wordAt(seg, 'domingo'), veT = wordAt(seg, 'veintinueve'), elT = wordAt(seg, 'elecciones');
  const caT = wordAt(seg, 'cara'), saT = wordAt(seg, 'sanchez'), feT = wordAt(seg, 'feijoo'), soT = wordAt(seg, 'sondeos'), ppT = wordAt(seg, 'pp');
  const ph1 = lerp(f, [caT - 8, caT], [1, 0], null);
  const ph2 = lerp(f, [caT - 6, caT + 4], [0, 1], null);
  const ph3 = lerp(f, [soT - 6, soT + 4], [0, 1], null);
  // cuenta atrás de días en el calendario
  const day = Math.round(lerp(f, [ulT, veT], [22, 29]));
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="ur-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d1b4a" /><stop offset="0.6" stopColor="#1c2f78" /><stop offset="1" stopColor="#070d26" />
        </linearGradient>
        <linearGradient id="ur-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#dff3ff" stopOpacity="0.55" /><stop offset="1" stopColor="#9fd4ff" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ur-bg)" />
      {/* rayos de foco */}
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M540 440 L${120 + i * 210 + Math.sin(T * 0.03 + i) * 30} 980 L${200 + i * 210 + Math.sin(T * 0.03 + i) * 30} 980 Z`} fill="#ffffff" opacity={0.04} />
      ))}
      <Particles T={T} n={30} color="#ffd23f" seed={123} speed={0.15} size={2.5} op={0.45} />
      {/* fase 1: urna + calendario */}
      <g opacity={ph1}>
        {/* calendario */}
        <g transform={`translate(290 720) scale(${pop(f, ulT, 12)}) rotate(-5)`}>
          <rect x={-150} y={-170} width={300} height={330} rx={22} fill="#ffffff" stroke={OUT} strokeWidth={7} />
          <rect x={-150} y={-170} width={300} height={86} rx={22} fill="#e3122b" stroke={OUT} strokeWidth={7} />
          <text x={0} y={-112} textAnchor="middle" fontFamily={HEAD} fontSize={52} fill="#ffffff" letterSpacing={4}>NOVIEMBRE</text>
          {[-80, 80].map((x) => <rect key={x} x={x - 10} y={-196} width={20} height={50} rx={8} fill="#c9ced8" stroke={OUT} strokeWidth={4} />)}
          <text x={0} y={70} textAnchor="middle" fontFamily={HEAD} fontSize={180} fill={day === 29 ? '#e3122b' : OUT}>{day}</text>
          <text x={0} y={128} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={30} fill="#5a6488">{day === 29 ? 'DOMINGO' : ''}</text>
          {day === 29 && <circle cx={0} cy={10} r={120} fill="none" stroke="#e3122b" strokeWidth={8} strokeDasharray="20 10" transform={`rotate(${T})`} />}
        </g>
        {/* urna transparente */}
        <g transform={`translate(780 760) scale(${pop(f, doT - 4, 12)})`}>
          <ellipse cx={0} cy={180} rx={190} ry={26} fill="#000" opacity={0.35} />
          <rect x={-170} y={-120} width={340} height={300} rx={20} fill="url(#ur-glass)" stroke="#ffffff" strokeWidth={7} />
          <rect x={-180} y={-150} width={360} height={46} rx={14} fill="#1e5bd8" stroke={OUT} strokeWidth={6} />
          <rect x={-70} y={-136} width={140} height={14} rx={7} fill={OUT} />
          {/* sobres dentro */}
          {Array.from({ length: Math.floor(lerp(f, [doT, elT + 20], [0, 9])) }).map((_, i) => (
            <rect key={i} x={-140 + (i % 3) * 95 + rnd(i) * 10} y={130 - Math.floor(i / 3) * 52} width={90} height={56} rx={6} fill={['#ffffff', '#f4e2b0', '#d9e6ff'][i % 3]} stroke={OUT} strokeWidth={3} transform={`rotate(${(rnd(i + 4) - 0.5) * 20} 0 0)`} />
          ))}
          {/* sobre cayendo */}
          {(() => {
            const k = (f - doT) % 22;
            if (f < doT || f > elT + 30) return null;
            return (
              <g transform={`translate(0 ${-260 + k * 8})`} opacity={k < 16 ? 1 : 0}>
                <rect x={-50} y={-32} width={100} height={64} rx={6} fill="#ffffff" stroke={OUT} strokeWidth={4} />
                <path d="M-50 -32 L0 6 L50 -32" fill="none" stroke={OUT} strokeWidth={4} />
              </g>
            );
          })()}
          <SpainFlag x={-60} y={10} w={120} h={76} />
        </g>
        <Pill x={780} y={530} text="GENERALES" s={pop(f, elT, 10)} bg="#ffd23f" color={OUT} size={44} />
      </g>
      {/* fase 2: cara a cara */}
      <g opacity={ph2 * (1 - ph3)}>
        <Podium x={300} name="SÁNCHEZ" s={pop(f, saT - 3, 10)} T={T} side={1} />
        <Podium x={780} name="FEIJÓO" s={pop(f, feT - 3, 10)} T={T} side={-1} />
        <g transform={`translate(540 660) scale(${pop(f, caT, 8)}) rotate(${Math.sin(T * 0.2) * 4})`}>
          <circle r={70} fill="#ffd23f" stroke={OUT} strokeWidth={7} />
          <text y={24} textAnchor="middle" fontFamily={HEAD} fontSize={70} fill={OUT}>VS</text>
        </g>
        <Pill x={540} y={530} text="ÚNICO CARA A CARA" s={pop(f, caT + 4, 10)} bg="#ff2d55" size={40} />
      </g>
      {/* fase 3: sondeos */}
      <g opacity={ph3}>
        {/* hemiciclo de 350 escaños, neutral */}
        <g transform="translate(540 945) scale(0.85)">
          {Array.from({ length: 350 }).map((_, i) => {
            const row = i % 7, k = Math.floor(i / 7);
            const a = Math.PI - (k / 49) * Math.PI;
            const r = 190 + row * 34;
            const on = f - (soT + k * 0.5) > 0;
            return <circle key={i} cx={Math.cos(a) * r} cy={-Math.sin(a) * r} r={on ? 11 : 0} fill="#c9d3ef" stroke={OUT} strokeWidth={2} />;
          })}
          <text y={-40} textAnchor="middle" fontFamily={HEAD} fontSize={64} fill="#ffffff">350</text>
          <text y={6} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={26} fill="#c9d3ef">ESCAÑOS</text>
        </g>
        <g transform={`translate(540 560) scale(${pop(f, Math.min(ppT - 6, soT + 4), 10)})`}>
          <rect x={-300} y={-54} width={600} height={108} rx={20} fill="#ffffff" stroke={OUT} strokeWidth={6} />
          <text x={-60} y={-8} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={26} fill="#5a6488">CASI TODOS LOS SONDEOS</text>
          <text x={-60} y={38} textAnchor="middle" fontFamily={HEAD} fontSize={46} fill="#1e5bd8">DAN GANADOR AL PP</text>
          <g transform="translate(230 0)">
            <rect x={-46} y={-40} width={92} height={80} rx={10} fill="#f4f6fb" stroke={OUT} strokeWidth={4} />
            {[0, 1, 2].map((i) => <rect key={i} x={-34 + i * 26} y={30 - (20 + i * 14)} width={18} height={20 + i * 14} fill="#7a86a8" />)}
          </g>
        </g>
      </g>
    </svg>
  );
};

/* ---------- 5. IRÁN ATACA BASES EN BARÉIN (serio, radar) ---------- */
export const GolfoScene: React.FC<P> = ({ f, T, seg }) => {
  const goT = wordAt(seg, 'golfo'), irT = wordAt(seg, 'iran'), miT = wordAt(seg, 'misiles'), drT = wordAt(seg, 'drones');
  const baT = wordAt(seg, 'bases'), esT = wordAt(seg, 'estados'), inT = wordAt(seg, 'incendio'), zoT = wordAt(seg, 'zona');
  const cx = 540, cy = 745, R = 205;
  const sweep = (T * 4) % 360;
  const radar = pop(f, 0, 14);
  const bases = [{ x: cx - 40, y: cy + 50, n: 'BASE 1' }, { x: cx + 50, y: cy + 90, n: 'BASE 2' }];
  const tracks = [0, 1, 2, 3, 4];
  const ph2 = lerp(f, [inT - 8, inT + 2], [0, 1], null);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="gf-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#02100c" /><stop offset="0.55" stopColor="#062019" /><stop offset="1" stopColor="#010604" />
        </linearGradient>
        <radialGradient id="gf-scope" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#0c3a2a" /><stop offset="1" stopColor="#03140e" />
        </radialGradient>
        <linearGradient id="gf-beam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3dffa0" stopOpacity="0" /><stop offset="1" stopColor="#3dffa0" stopOpacity="0.45" />
        </linearGradient>
        <clipPath id="gf-clip"><circle cx={cx} cy={cy} r={R} /></clipPath>
      </defs>
      <rect width={1080} height={1920} fill="url(#gf-bg)" />
      {/* rejilla de fondo */}
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${i * 100} 460 V980`} stroke="#0f3a2b" strokeWidth={2} />)}
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M0 ${480 + i * 100} H1080`} stroke="#0f3a2b" strokeWidth={2} />)}
      <g opacity={1 - ph2 * 0.75} transform={`translate(${cx} ${cy}) scale(${radar * (1 - ph2 * 0.25)}) translate(${-cx} ${-cy})`}>
        <circle cx={cx} cy={cy} r={R + 16} fill="#0a1a14" stroke="#1d5c44" strokeWidth={8} />
        <circle cx={cx} cy={cy} r={R} fill="url(#gf-scope)" stroke="#3dffa0" strokeWidth={4} />
        <g clipPath="url(#gf-clip)">
          {/* costa: Irán arriba, península abajo, Baréin al centro */}
          <path d={`M${cx - R} ${cy - 150} Q ${cx - 60} ${cy - 120} ${cx + 40} ${cy - 160} T ${cx + R} ${cy - 110} L${cx + R} ${cy - R} L${cx - R} ${cy - R} Z`} fill="#1b5a40" opacity={0.7} />
          <path d={`M${cx - R} ${cy + 60} Q ${cx - 120} ${cy + 70} ${cx - 100} ${cy + 150} Q ${cx} ${cy + 200} ${cx + R} ${cy + 170} L${cx + R} ${cy + R} L${cx - R} ${cy + R} Z`} fill="#1b5a40" opacity={0.7} />
          <path d={`M${cx - 30} ${cy + 20} Q ${cx + 20} ${cy + 10} ${cx + 40} ${cy + 60} Q ${cx + 60} ${cy + 120} ${cx + 30} ${cy + 130} Q ${cx - 50} ${cy + 120} ${cx - 50} ${cy + 60} Z`} fill="#2f8a62" stroke="#3dffa0" strokeWidth={3} />
          {[60, 120, 180].map((r) => <circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke="#3dffa0" strokeOpacity={0.25} strokeWidth={2} />)}
          <path d={`M${cx - R} ${cy} H${cx + R} M${cx} ${cy - R} V${cy + R}`} stroke="#3dffa0" strokeOpacity={0.25} strokeWidth={2} />
          {/* barrido */}
          <g transform={`rotate(${sweep} ${cx} ${cy})`}>
            <path d={`M${cx} ${cy} L${cx + R} ${cy} A${R} ${R} 0 0 0 ${cx + R * Math.cos(-0.6)} ${cy + R * Math.sin(-0.6)} Z`} fill="url(#gf-beam)" />
            <path d={`M${cx} ${cy} L${cx + R} ${cy}`} stroke="#3dffa0" strokeWidth={3} />
          </g>
          {/* trazas entrantes desde el norte (Irán) */}
          {tracks.map((i) => {
            const st = miT - 6 + i * 7;
            const p = lerp(f, [st, baT + 14 + i * 4], [0, 1], (t) => t);
            if (p <= 0) return null;
            const b = bases[i % 2];
            const sx = cx - 160 + i * 80, sy = cy - R + 10;
            const x = sx + (b.x - sx) * p, y = sy + (b.y - sy) * p;
            return (
              <g key={i}>
                <path d={`M${sx} ${sy} L${x} ${y}`} stroke={i % 2 ? '#ffb347' : '#ff3b4e'} strokeWidth={3} strokeDasharray="8 6" />
                {p < 1 && (i % 2 ? <path d={`M${x} ${y - 9} L${x + 9} ${y + 7} L${x - 9} ${y + 7} Z`} fill="#ffb347" /> : <circle cx={x} cy={y} r={8} fill="#ff3b4e" />)}
              </g>
            );
          })}
          {bases.map((b, i) => {
            const s = pop(f, baT - 2 + i * 5, 10);
            const h = f - (baT + 14 + i * 4);
            return (
              <g key={b.n} transform={`translate(${b.x} ${b.y})`}>
                {h > 0 && <circle r={10 + (h % 30) * 1.4} fill="none" stroke="#ff3b4e" strokeWidth={4} opacity={1 - (h % 30) / 30} />}
                <rect x={-12} y={-12} width={24} height={24} fill="#1e5bd8" stroke="#ffffff" strokeWidth={3} transform={`scale(${s}) rotate(45)`} />
              </g>
            );
          })}
        </g>
        <text x={cx} y={cy - R - 30} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill="#3dffa0" letterSpacing={6} opacity={pop(f, irT - 2, 12)}>▲ IRÁN</text>
        <text x={cx + R + 10} y={cy + 200} fontFamily={BODY} fontWeight={900} fontSize={24} fill="#3dffa0" opacity={pop(f, goT, 12)}>GOLFO PÉRSICO</text>
      </g>
      {/* etiquetas */}
      <g opacity={1 - ph2}>
        <Pill x={200} y={540} text="MISILES" s={pop(f, miT, 10)} bg="#ff3b4e" size={36} />
        <Pill x={880} y={540} text="DRONES" s={pop(f, drT, 10)} bg="#ffb347" color={OUT} size={36} />
        <g transform={`translate(860 900) scale(${pop(f, esT - 2, 10)})`}>
          <rect x={-170} y={-50} width={340} height={100} rx={18} fill="#ffffff" stroke={OUT} strokeWidth={6} />
          <USFlag x={-152} y={-30} w={86} h={60} />
          <text x={40} y={-4} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill={OUT}>2 BASES</text>
          <text x={40} y={30} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={22} fill="#5a6488">DE EE. UU.</text>
        </g>
        <text x={200} y={900} textAnchor="middle" fontFamily={HEAD} fontSize={56} fill="#ffffff" stroke={OUT} strokeWidth={6} paintOrder="stroke" opacity={pop(f, baT + 6, 12)}>BARÉIN</text>
      </g>
      {/* incendio en zona industrial */}
      <g opacity={ph2}>
        <g transform={`translate(540 790) scale(${pop(f, inT - 6, 11)})`}>
          <rect x={-260} y={100} width={520} height={20} fill="#0b1a14" />
          {/* depósitos y chimeneas */}
          {[-180, -60].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy={20} rx={52} ry={14} fill="#5a6478" stroke={OUT} strokeWidth={4} />
              <rect x={x - 52} y={20} width={104} height={80} fill="#4a5266" stroke={OUT} strokeWidth={4} />
              <ellipse cx={x} cy={100} rx={52} ry={14} fill="#4a5266" stroke={OUT} strokeWidth={4} />
            </g>
          ))}
          <rect x={40} y={-20} width={200} height={120} fill="#3a4152" stroke={OUT} strokeWidth={5} />
          <path d="M40 -20 L80 -60 L120 -20 L160 -60 L200 -20 L240 -60 L240 -20" fill="#4a5266" stroke={OUT} strokeWidth={5} />
          <rect x={200} y={-150} width={26} height={90} fill="#4a5266" stroke={OUT} strokeWidth={4} />
          <Flame x={100} y={-26} s={0.9} T={T} />
          <Flame x={160} y={-30} s={0.7} T={T + 9} />
          <Flame x={-60} y={10} s={0.6} T={T + 4} />
          {[0, 1, 2, 3].map((i) => {
            const g = (T * 0.8 + i * 24) % 96;
            return <circle key={i} cx={120 + Math.sin(g * 0.08 + i) * 30} cy={-80 - g * 2} r={20 + g * 0.5} fill="#5a6070" opacity={0.55 * (1 - g / 96)} />;
          })}
        </g>
        <Pill x={540} y={540} text="INCENDIO" s={pop(f, inT, 10)} bg="#ff5a1f" size={44} />
        <Pill x={540} y={940} text="ZONA INDUSTRIAL · BARÉIN" s={pop(f, zoT - 2, 10)} bg="#ffffff" color={OUT} size={34} />
      </g>
    </svg>
  );
};

/* ===================== 23-11: RUSIA GOLPEA DÍMER Y VISHNEVE ===================== */
export const DymerScene: React.FC<P> = ({ f, T, seg }) => {
  const kiT = wordAt(seg, 'kiev'), drT = wordAt(seg, 'dron'), deT = wordAt(seg, 'destroza'), ciT = wordAt(seg, 'cinco');
  const dmT = wordAt(seg, 'dimer'), otT = wordAt(seg, 'otro'), suT = wordAt(seg, 'supermercado'), viT = wordAt(seg, 'vishneve');
  const alT = wordAt(seg, 'menos') - 6, seT = wordAt(seg, 'seis'), dsT = wordAt(seg, 'desaparecidos'), reT = wordAt(seg, 'rescatistas'), niT = wordAt(seg, 'nino');
  const ph1 = lerp(f, [otT - 8, otT], [1, 0], null);
  const ph2 = lerp(f, [otT - 6, otT + 4], [0, 1], null) * lerp(f, [alT - 8, alT], [1, 0], null);
  const ph3 = lerp(f, [alT - 6, alT + 4], [0, 1], null);
  const hit = f >= deT;
  const dronP = lerp(f, [drT - 6, deT], [0, 1], (t) => t * t);
  const flash = hit ? Math.max(0, 1 - (f - deT) / 14) : 0;
  const shake = hit && f < deT + 12 ? Math.sin(f * 4) * 7 : 0;
  const win = (r: number, c: number) => rnd(r * 13 + c * 7 + 5) > 0.45;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="dy-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#060a1c" />
          <stop offset="0.45" stopColor="#1a1430" />
          <stop offset="0.62" stopColor="#4a1e1a" />
          <stop offset="1" stopColor="#05070f" />
        </linearGradient>
        <radialGradient id="dy-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ff9a3a" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ff3b1a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="dy-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff7c2" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff7c2" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#dy-sky)" />
      <Particles T={T} n={40} color="#ffffff" seed={77} speed={0.02} size={2} op={0.5} />
      {/* ceniza que sube */}
      <Particles T={T} n={26} color="#ffb070" seed={91} speed={0.9} size={3} op={0.35} />
      {/* fase 1: el bloque de cinco plantas */}
      <g opacity={ph1} transform={`translate(${shake} 0)`}>
        {/* silueta de ciudad */}
        <path d="M0 960 L0 820 L70 820 L70 780 L150 780 L150 840 L220 840 L220 800 L860 800 L860 760 L940 760 L940 830 L1080 830 L1080 960 Z" fill="#0b0f20" />
        <circle cx={540} cy={760} r={260} fill="url(#dy-glow)" opacity={hit ? 0.55 + 0.15 * Math.sin(T * 0.4) : 0} />
        {/* edificio */}
        <g transform="translate(0 0)">
          <rect x={290} y={570} width={500} height={390} fill="#5a5f74" stroke={OUT} strokeWidth={7} />
          <rect x={280} y={556} width={520} height={20} fill="#3e4256" stroke={OUT} strokeWidth={5} />
          {Array.from({ length: 5 }).map((_, r) => Array.from({ length: 7 }).map((__, c) => {
            const x = 312 + c * 68, y = 592 + r * 74;
            const broken = hit && c >= 3 && c <= 4;
            if (broken) return null;
            return <rect key={`${r}-${c}`} x={x} y={y} width={44} height={46} rx={4} fill={win(r, c) ? '#ffcf6a' : '#1d2236'} stroke={OUT} strokeWidth={3} opacity={win(r, c) ? 0.9 : 1} />;
          }))}
          {/* entrada destruida */}
          {hit && (
            <g>
              <path d="M500 560 L520 600 L505 640 L530 700 L510 760 L528 830 L512 960 L650 960 L640 860 L660 780 L640 700 L662 640 L645 590 L660 560 Z" fill="#120d14" stroke={OUT} strokeWidth={6} />
              {/* forjados colgando */}
              {[0, 1, 2, 3].map((i) => (
                <path key={i} d={`M505 ${640 + i * 74} L${560 + i * 6} ${660 + i * 74} L${548 + i * 6} ${668 + i * 74} L500 ${652 + i * 74}`} fill="#7a7f94" stroke={OUT} strokeWidth={3} />
              ))}
              {/* escombros */}
              <path d="M440 960 L470 920 L520 930 L560 890 L610 910 L650 880 L700 925 L740 960 Z" fill="#6a6f84" stroke={OUT} strokeWidth={5} />
              {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={460 + i * 45} y={925 + (i % 2) * 10} width={28} height={16} fill="#8a8fa4" stroke={OUT} strokeWidth={2} transform={`rotate(${i * 23 - 40} ${474 + i * 45} 933)`} />)}
              <Flame x={575} y={800} s={0.8} T={T} />
              <Flame x={540} y={700} s={0.55} T={T + 9} />
              {[0, 1, 2, 3].map((i) => {
                const g = (T * 0.7 + i * 25) % 100;
                return <circle key={i} cx={580 + Math.sin(g * 0.08 + i) * 30} cy={640 - g * 1.6} r={22 + g * 0.5} fill="#3a3a48" opacity={0.55 * (1 - g / 100)} />;
              })}
            </g>
          )}
        </g>
        {/* dron entrando */}
        {!hit && dronP > 0 && (
          <g>
            <path d={`M1100 480 L${1100 - dronP * 520} ${480 + dronP * 220}`} stroke="#ff9a3a" strokeWidth={4} strokeDasharray="12 10" opacity={0.7} />
            <Drone x={1100 - dronP * 520} y={480 + dronP * 220} s={1.8} c="#c9ced8" />
          </g>
        )}
        <rect width={1080} height={1920} fill="#fff2d0" opacity={flash * 0.6} />
        <g transform={`translate(190 520) scale(${pop(f, kiT - 4, 10)})`}>
          <rect x={-130} y={-40} width={260} height={80} rx={18} fill="#ffffff" stroke={OUT} strokeWidth={6} />
          <UkraineFlag x={-114} y={-24} w={64} h={48} />
          <text x={36} y={16} textAnchor="middle" fontFamily={HEAD} fontSize={42} fill={OUT}>KIEV</text>
        </g>
        <Pill x={860} y={520} text="DRON" s={pop(f, drT, 10)} bg="#ff3b4e" size={40} />
        <Pill x={200} y={880} text="5 PLANTAS" s={pop(f, ciT - 2, 10)} bg="#ffffff" color={OUT} size={38} />
        <Pill x={880} y={890} text="DÍMER" s={pop(f, dmT - 2, 10)} bg="#ffc400" color={OUT} size={42} />
      </g>
      {/* fase 2: mapa de la región */}
      <g opacity={ph2}>
        <g transform={`translate(540 715) scale(${0.9 + 0.1 * pop(f, otT - 4, 14)})`}>
          <path d="M-380 -200 Q -200 -250 0 -230 Q 220 -250 380 -190 Q 420 0 370 200 Q 160 250 -40 230 Q -260 250 -390 190 Q -430 0 -380 -200 Z" fill="#1e2a44" stroke="#7fa2d8" strokeWidth={5} />
          {/* río Dniéper */}
          <path d="M60 -240 Q 30 -120 70 -40 Q 110 40 60 120 Q 20 190 60 240" fill="none" stroke="#3b8cff" strokeWidth={18} opacity={0.8} />
          <text x={-300} y={-160} fontFamily={BODY} fontWeight={900} fontSize={24} fill="#7fa2d8">REGIÓN DE KIEV</text>
          {/* Kiev */}
          <circle cx={20} cy={20} r={34} fill="#ffd23f" stroke={OUT} strokeWidth={5} />
          <text x={20} y={86} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill="#ffffff">KIEV</text>
          {/* Dímer al norte */}
          {[{ x: -10, y: -150, n: 'DÍMER', t: otT - 4 }, { x: -170, y: 60, n: 'VISHNEVE', t: viT - 6 }].map((m) => {
            const s = pop(f, m.t, 10);
            const pulse = (T % 30) / 30;
            return (
              <g key={m.n} transform={`translate(${m.x} ${m.y})`}>
                <circle r={20 + pulse * 46} fill="none" stroke="#ff3b4e" strokeWidth={5} opacity={(1 - pulse) * s} />
                <g transform={`scale(${s})`}>
                  <circle r={20} fill="#ff3b4e" stroke={OUT} strokeWidth={5} />
                  <text x={0} y={-34} textAnchor="middle" fontFamily={HEAD} fontSize={38} fill="#ffffff" stroke={OUT} strokeWidth={5} paintOrder="stroke">{m.n}</text>
                </g>
              </g>
            );
          })}
        </g>
        {/* supermercado */}
        <g transform={`translate(240 900) scale(${pop(f, suT - 4, 10)})`}>
          <rect x={-120} y={-50} width={240} height={100} rx={10} fill="#f4f6fb" stroke={OUT} strokeWidth={6} />
          <path d="M-130 -50 L130 -50 L115 -80 L-115 -80 Z" fill="#ff3b4e" stroke={OUT} strokeWidth={5} />
          <g transform="translate(-60 10)" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round">
            <path d="M-26 -22 L-16 -22 L-6 14 L26 14 L32 -12 L-10 -12" />
            <circle cx={-2} cy={26} r={5} fill={OUT} /><circle cx={22} cy={26} r={5} fill={OUT} />
          </g>
          <text x={40} y={16} textAnchor="middle" fontFamily={HEAD} fontSize={38} fill={OUT}>SÚPER</text>
          <Flame x={90} y={-80} s={0.45} T={T} />
        </g>
      </g>
      {/* fase 3: balance y rescate */}
      <g opacity={ph3}>
        {/* montaña de escombros con linternas */}
        <path d="M120 960 L230 860 L330 880 L420 800 L520 830 L620 780 L720 840 L820 820 L960 960 Z" fill="#4a4e60" stroke={OUT} strokeWidth={6} />
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x={200 + i * 58} y={870 + (i % 3) * 18} width={40} height={18} fill="#6a6f84" stroke={OUT} strokeWidth={2} transform={`rotate(${i * 31 - 50} ${220 + i * 58} ${880 + (i % 3) * 18})`} />
        ))}
        {[0, 1, 2].map((i) => {
          const s = pop(f, reT - 4 + i * 4, 10);
          const a = Math.sin(T * 0.06 + i * 2) * 14;
          const x = 300 + i * 240, y = 810 - (i === 1 ? 30 : 0);
          return (
            <g key={i} opacity={s}>
              <path d={`M${x} ${y} L${x - 70} ${y + 160} L${x + 70} ${y + 160} Z`} fill="url(#dy-beam)" transform={`rotate(${a + 180} ${x} ${y})`} />
              <g transform={`translate(${x} ${y})`}>
                <path d="M-18 -6 Q -18 -26 0 -26 Q 18 -26 18 -6 Z" fill="#ffffff" stroke={OUT} strokeWidth={3} />
                <rect x={-16} y={-6} width={32} height={34} rx={6} fill="#ff8a1f" stroke={OUT} strokeWidth={3} />
                <rect x={-16} y={8} width={32} height={6} fill="#f4f6fb" />
              </g>
            </g>
          );
        })}
        <Card x={300} y={600} w={380} h={190} s={pop(f, seT - 4, 11)} bg="#ffffff">
          <text x={0} y={-46} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={28} fill="#5a6488">AL MENOS</text>
          <text x={0} y={46} textAnchor="middle" fontFamily={HEAD} fontSize={110} fill="#c4001f">6</text>
          <text x={0} y={80} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={26} fill={OUT}>MUERTOS</text>
        </Card>
        <Pill x={780} y={560} text="DESAPARECIDOS" s={pop(f, dsT - 2, 10)} bg="#3a3f52" size={36} />
        <Pill x={780} y={660} text="BAJO LOS ESCOMBROS" s={pop(f, dsT + 10, 10)} bg="#ffffff" color={OUT} size={28} />
        <g transform={`translate(540 790) scale(${pop(f, niT - 4, 10)})`}>
          <rect x={-250} y={-44} width={500} height={88} rx={44} fill="#2fbf71" stroke={OUT} strokeWidth={6} />
          <path d="M-205 0 L-190 16 L-160 -18" fill="none" stroke="#ffffff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
          <text x={20} y={14} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill="#ffffff">NIÑO RESCATADO CON VIDA</text>
        </g>
      </g>
    </svg>
  );
};

/* ===================== 23-11: TRUMP AMENAZA A IRÁN PARA 2027 ===================== */
export const UltimatumScene: React.FC<P> = ({ f, T, seg }) => {
  const trT = wordAt(seg, 'trump'), irT = wordAt(seg, 'iran'), acT = wordAt(seg, 'acuerdo'), orT = wordAt(seg, 'ormuz');
  const atT = wordAt(seg, 'atacar'), coT = wordAt(seg, 'comienzos'), veT = wordAt(seg, 'veintisiete'), inT = wordAt(seg, 'inutiles');
  const neT = wordAt(seg, 'negociaciones'), toT = wordAt(seg, 'todo'), miT = wordAt(seg, 'misiles'), baT = wordAt(seg, 'bases'), bhT = wordAt(seg, 'barein');
  const ph1 = lerp(f, [toT - 8, toT], [1, 0], null);
  const ph2 = lerp(f, [toT - 6, toT + 4], [0, 1], null);
  const flip = lerp(f, [coT, veT + 4], [0, 1]);
  const year = flip < 0.5 ? '2026' : '2027';
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="ul-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1430" />
          <stop offset="0.5" stopColor="#1a1f3e" />
          <stop offset="1" stopColor="#05070f" />
        </linearGradient>
        <radialGradient id="ul-spot" cx="50%" cy="0%" r="90%">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ul-bg)" />
      <Particles T={T} n={30} color="#9fc0ff" seed={57} speed={0.05} size={2} op={0.4} />
      {/* fase 1: el aviso */}
      <g opacity={ph1}>
        {/* rejilla de sala de situación */}
        <g stroke="#2fd8ff" strokeOpacity={0.08} strokeWidth={2}>
          {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${i * 100} 470 V960`} />)}
          {Array.from({ length: 6 }).map((_, i) => <path key={`h${i}`} d={`M0 ${480 + i * 96} H1080`} />)}
        </g>
        <path d="M60 470 L240 470 L300 960 L0 960 Z" fill="url(#ul-spot)" />
        {/* atril de Trump */}
        <g transform={`translate(190 760) scale(${pop(f, trT - 2, 11)})`}>
          <rect x={-150} y={-230} width={300} height={170} rx={10} fill="#ffffff" stroke={OUT} strokeWidth={5} opacity={0.0} />
          <USFlag x={-110} y={-250} w={150} h={100} />
          <path d="M40 -250 L40 -100" stroke="#c9a74a" strokeWidth={6} />
          <path d="M-100 0 L100 0 L80 190 L-80 190 Z" fill="#6b4a2b" stroke={OUT} strokeWidth={6} />
          <rect x={-120} y={-28} width={240} height={36} rx={10} fill="#8a6038" stroke={OUT} strokeWidth={6} />
          <circle cx={0} cy={90} r={46} fill="#1e3a8a" stroke="#e9c249" strokeWidth={6} />
          <polygon points={`0,62 8,82 30,82 12,96 18,118 0,104 -18,118 -12,96 -30,82 -8,82`} fill="#e9c249" />
          <path d="M-8 -28 L-20 -100" stroke="#9aa3b5" strokeWidth={6} />
          <circle cx={-22} cy={-106} r={12} fill="#3a3f52" stroke={OUT} strokeWidth={3} />
          <rect x={-90} y={150} width={180} height={50} rx={10} fill="#ffffff" stroke={OUT} strokeWidth={4} />
          <text x={0} y={188} textAnchor="middle" fontFamily={HEAD} fontSize={36} fill={OUT}>TRUMP</text>
        </g>
        {/* bocadillo */}
        <g transform={`translate(640 560) scale(${pop(f, acT - 4, 10)})`}>
          <path d="M-280 -70 Q -280 -100 -250 -100 L250 -100 Q 280 -100 280 -70 L280 50 Q 280 80 250 80 L-150 80 L-220 130 L-200 80 L-250 80 Q -280 80 -280 50 Z" fill="#ffffff" stroke={OUT} strokeWidth={6} />
          <text x={0} y={-20} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={34} fill="#5a6488">¿ACUERDO SOBRE</text>
          <text x={0} y={46} textAnchor="middle" fontFamily={HEAD} fontSize={66} fill="#1e5bd8" opacity={pop(f, orT - 4, 8)}>ORMUZ?</text>
        </g>
        {/* calendario que pasa a 2027 */}
        <g transform={`translate(560 830) scale(${pop(f, coT - 6, 10)})`}>
          <rect x={-120} y={-110} width={240} height={220} rx={20} fill="#ffffff" stroke={OUT} strokeWidth={7} />
          <rect x={-120} y={-110} width={240} height={64} rx={20} fill="#c4001f" stroke={OUT} strokeWidth={7} />
          <text x={0} y={-62} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill="#ffffff">{flip < 0.5 ? 'DICIEMBRE' : 'ENERO'}</text>
          <g transform={`scale(1 ${Math.abs(Math.cos(flip * Math.PI))})`}>
            <text x={0} y={60} textAnchor="middle" fontFamily={HEAD} fontSize={96} fill={flip < 0.5 ? '#5a6488' : '#c4001f'}>{year}</text>
          </g>
          {[-70, 0, 70].map((x) => <rect key={x} x={x - 8} y={-128} width={16} height={34} rx={6} fill="#9aa3b5" stroke={OUT} strokeWidth={3} />)}
        </g>
        {/* diana sobre Irán */}
        <g transform={`translate(880 790) scale(${pop(f, irT - 4, 10)})`}>
          {[90, 64, 38].map((r, i) => <circle key={r} r={r} fill="none" stroke="#ff3b4e" strokeWidth={8} opacity={(0.6 + i * 0.15) * (f >= atT ? 1 : 0.35)} />)}
          <path d="M-110 0 H-40 M40 0 H110 M0 -110 V-40 M0 40 V110" stroke="#ff3b4e" strokeWidth={6} />
          <g transform={`rotate(${Math.sin(T * 0.1) * 3})`}><IranFlag x={-36} y={-24} w={72} h={48} /></g>
        </g>
        <Pill x={880} y={915} text="IRÁN" s={pop(f, irT - 2, 10)} bg="#ffffff" color={OUT} size={34} />
        <Stamp x={640} y={560} text="INÚTILES" s={pop(f, inT - 2, 8)} color="#c4001f" size={70} rot={-10} />
        <Pill x={640} y={680} text="DICE DE LAS NEGOCIACIONES" s={pop(f, neT, 10)} bg="#ffc400" color={OUT} size={28} />
      </g>
      {/* fase 2: el contexto del Golfo */}
      <g opacity={ph2}>
        <path d="M300 470 L520 470 L700 490 L860 520 L1080 540 L1080 700 L960 690 L860 650 L760 610 L640 580 L520 560 L420 530 L330 520 Z" fill="#4a3a2a" stroke="#ffcf8a" strokeWidth={4} />
        <path d="M0 640 L120 660 L260 700 L360 760 L420 820 L440 900 L500 940 L640 930 L720 900 L780 940 L860 960 L0 960 Z" fill="#5a4a30" stroke="#ffcf8a" strokeWidth={4} />
        <path d="M500 800 Q 530 790 545 820 Q 560 870 540 900 Q 505 905 495 860 Z" fill="#7a6440" stroke="#ffffff" strokeWidth={5} />
        <text x={820} y={610} textAnchor="middle" fontFamily={HEAD} fontSize={56} fill="#ffe2b8" letterSpacing={3}>IRÁN</text>
        <text x={330} y={840} textAnchor="middle" fontFamily={HEAD} fontSize={50} fill="#ffffff" opacity={pop(f, bhT - 6, 10)}>BARÉIN</text>
        {[0, 1, 2, 3].map((i) => {
          const p = lerp(f, [miT + i * 6, miT + 30 + i * 6], [0, 1]);
          if (p <= 0) return null;
          const sx = 900, sy = 580, ex = 515 + (i % 2) * 20, ey = 840 + (i % 2) * 20;
          const cx = (sx + ex) / 2, cy = 470 + i * 10;
          const pt = (t: number) => ({ x: (1 - t) * (1 - t) * sx + 2 * (1 - t) * t * cx + t * t * ex, y: (1 - t) * (1 - t) * sy + 2 * (1 - t) * t * cy + t * t * ey });
          let d = '';
          for (let k = 0; k <= 24 * p; k++) { const q = pt(k / 24); d += `${k ? 'L' : 'M'}${q.x} ${q.y} `; }
          const a = pt(Math.min(p, 0.99)), b = pt(Math.min(p + 0.01, 1));
          return (
            <g key={i}>
              <path d={d} fill="none" stroke={i % 2 ? '#ffb347' : '#ff3b4e'} strokeWidth={5} strokeDasharray="14 10" />
              {p < 1 ? (i < 2 ? <Missile x={a.x} y={a.y} r={(Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI} s={0.7} /> : <Drone x={a.x} y={a.y} s={1.2} />) :
                <circle cx={ex} cy={ey} r={20 + ((T + i * 7) % 20) * 2} fill="#ff9a3a" opacity={0.5 - ((T + i * 7) % 20) / 40} />}
            </g>
          );
        })}
        <g transform={`translate(760 860) scale(${pop(f, baT - 4, 10)})`}>
          <rect x={-170} y={-50} width={340} height={100} rx={18} fill="#ffffff" stroke={OUT} strokeWidth={6} />
          <USFlag x={-150} y={-30} w={86} h={60} />
          <text x={50} y={-4} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill={OUT}>BASES</text>
          <text x={50} y={32} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={24} fill="#5a6488">DE EE. UU.</text>
        </g>
        <Pill x={250} y={560} text="MISILES + DRONES" s={pop(f, miT, 10)} bg="#ff3b4e" size={36} />
      </g>
    </svg>
  );
};

/* ===================== 23-11: ÚLTIMO DOMINGO DE CAMPAÑA ===================== */
export const DomingoScene: React.FC<P> = ({ f, T, seg }) => {
  const doT = wordAt(seg, 'domingo'), caT = wordAt(seg, 'campana'), veT = wordAt(seg, 'veintinueve'), saT = wordAt(seg, 'sanchez');
  const feT = wordAt(seg, 'feijoo'), muT = wordAt(seg, 'murcia'), kmT = wordAt(seg, 'kilometros'), vcT = wordAt(seg, 'vecinos');
  const reT = wordAt(seg, 'remontada'), voT = wordAt(seg, 'voto'), esT = wordAt(seg, 'este'), luT = wordAt(seg, 'lunes'), ocT = wordAt(seg, 'ocho'), rtT = wordAt(seg, 'radiotelevision');
  const ph0 = lerp(f, [saT - 6, saT + 2], [1, 0], null);
  const ph1 = lerp(f, [saT - 4, saT + 4], [0, 1], null) * lerp(f, [esT - 8, esT], [1, 0], null);
  const ph2 = lerp(f, [esT - 6, esT + 4], [0, 1], null);
  const Atril: React.FC<{ x: number; y: number; name: string; s: number }> = ({ x, y, name, s }) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-90 0 L90 0 L72 150 L-72 150 Z" fill="#1d2440" stroke={OUT} strokeWidth={6} />
      <rect x={-108} y={-26} width={216} height={34} rx={10} fill="#6a74a8" stroke={OUT} strokeWidth={6} />
      <rect x={-80} y={34} width={160} height={50} rx={10} fill="#ffffff" stroke={OUT} strokeWidth={4} />
      <text x={0} y={72} textAnchor="middle" fontFamily={HEAD} fontSize={32} fill={OUT}>{name}</text>
      <path d="M-8 -26 L-20 -90" stroke="#9aa3b5" strokeWidth={6} />
      <circle cx={-22} cy={-96} r={12} fill="#3a3f52" stroke={OUT} strokeWidth={3} />
    </g>
  );
  const dash = lerp(f, [muT + 6, kmT + 4], [0, 1]);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="do-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d0f3a" />
          <stop offset="0.55" stopColor="#142050" />
          <stop offset="1" stopColor="#050816" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#do-bg)" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d="M0 0 L-70 900 L70 900 Z" fill="#ffffff" opacity={0.05 + 0.03 * Math.sin(T * 0.08 + i)} transform={`translate(${140 + i * 270} 380) rotate(${Math.sin(T * 0.04 + i * 1.7) * 16})`} />
      ))}
      <Particles T={T} n={44} color="#ffe14d" seed={23} speed={-0.7} size={3} op={0.35} />
      {/* fase 0: calendario */}
      <g opacity={ph0}>
        <g transform={`translate(540 690) scale(${pop(f, doT - 4, 10)})`}>
          <rect x={-200} y={-170} width={400} height={330} rx={30} fill="#ffffff" stroke={OUT} strokeWidth={8} />
          <rect x={-200} y={-170} width={400} height={80} rx={30} fill="#ff2d55" stroke={OUT} strokeWidth={8} />
          <text x={0} y={-112} textAnchor="middle" fontFamily={HEAD} fontSize={48} fill="#ffffff">NOVIEMBRE</text>
          <text x={0} y={70} textAnchor="middle" fontFamily={HEAD} fontSize={190} fill={OUT}>{f < veT ? '22' : '29'}</text>
          <text x={0} y={130} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={32} fill="#5a6488">{f < veT ? 'ÚLTIMO DOMINGO' : 'ELECCIONES'}</text>
          {f >= veT && (
            <g transform={`translate(0 0) scale(${pop(f, veT, 8)})`}>
              <rect x={60} y={-80} width={110} height={90} rx={10} fill="#f4f6fb" stroke={OUT} strokeWidth={5} transform="rotate(10 115 -35)" />
              <path d="M80 -40 L105 -15 L150 -70" fill="none" stroke="#2fbf71" strokeWidth={10} strokeLinecap="round" transform="rotate(10 115 -35)" />
            </g>
          )}
        </g>
        <Pill x={540} y={930} text="DE CAMPAÑA" s={pop(f, caT - 2, 10)} bg="#ffc400" color={OUT} size={42} />
        <SpainFlag x={110} y={500} w={130} h={86} />
      </g>
      {/* fase 1: Murcia, dos mítines a dos kilómetros */}
      <g opacity={ph1}>
        {/* plano de calles */}
        <g opacity={pop(f, muT - 6, 14)}>
          <rect x={40} y={480} width={1000} height={480} rx={30} fill="#1a2a4a" stroke="#5a7ab8" strokeWidth={4} />
          <g stroke="#2d4470" strokeWidth={14}>
            {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${120 + i * 200} 490 L${90 + i * 210} 950`} />)}
            {[0, 1, 2].map((i) => <path key={`h${i}`} d={`M50 ${580 + i * 130} L1030 ${560 + i * 140}`} />)}
          </g>
          {/* río Segura */}
          <path d="M40 900 Q 300 820 540 880 Q 780 940 1040 860" fill="none" stroke="#3b8cff" strokeWidth={22} opacity={0.6} />
          <text x={540} y={540} textAnchor="middle" fontFamily={HEAD} fontSize={52} fill="#ffffff" letterSpacing={4}>MURCIA</text>
        </g>
        <Atril x={230} y={700} name="SÁNCHEZ" s={pop(f, saT - 2, 11)} />
        <Atril x={850} y={700} name="FEIJÓO" s={pop(f, feT - 2, 11)} />
        {/* línea de distancia */}
        <path d={`M340 640 L${340 + dash * 400} 640`} stroke="#ffe14d" strokeWidth={7} strokeDasharray="18 12" />
        <path d="M340 620 V660 M740 620 V660" stroke="#ffe14d" strokeWidth={7} opacity={dash > 0.98 ? 1 : 0} />
        <g transform={`translate(540 600) scale(${pop(f, kmT - 4, 10)})`}>
          <rect x={-90} y={-40} width={180} height={80} rx={40} fill="#ffe14d" stroke={OUT} strokeWidth={6} />
          <text x={0} y={18} textAnchor="middle" fontFamily={HEAD} fontSize={52} fill={OUT}>2 KM</text>
        </g>
        {/* casitas de vecinos con felpudo */}
        <g transform={`translate(540 760) scale(${pop(f, vcT - 2, 10)}) rotate(${Math.sin(T * 0.2) * 3})`}>
          {[-60, 60].map((dx) => (
            <g key={dx} transform={`translate(${dx} 0)`}>
              <path d="M-50 -10 L0 -56 L50 -10 Z" fill="#ff5a3c" stroke={OUT} strokeWidth={5} />
              <rect x={-40} y={-10} width={80} height={64} fill="#fff3d6" stroke={OUT} strokeWidth={5} />
              <rect x={-12} y={18} width={24} height={36} fill="#8a5a2b" stroke={OUT} strokeWidth={3} />
            </g>
          ))}
          <text x={0} y={92} textAnchor="middle" fontFamily={HEAD} fontSize={36} fill="#ffffff" stroke={OUT} strokeWidth={5} paintOrder="stroke">¿VECINOS?</text>
        </g>
        {/* remontada: flecha que sube */}
        <g transform={`translate(230 900) scale(${pop(f, reT - 4, 10)})`}>
          <path d="M-110 30 L-40 -10 L10 10 L90 -50" fill="none" stroke="#2fbf71" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M70 -62 L104 -60 L96 -28" fill="none" stroke="#2fbf71" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
          <rect x={-120} y={36} width={240} height={50} rx={25} fill="#ffffff" stroke={OUT} strokeWidth={5} />
          <text x={0} y={72} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill={OUT}>REMONTADA</text>
        </g>
        {/* voto a voto: papeletas */}
        <g transform={`translate(850 900) scale(${pop(f, voT - 4, 10)})`}>
          {[0, 1, 2].map((i) => {
            const k = Math.max(0, f - voT - i * 5);
            return <rect key={i} x={-90 + i * 60} y={-60 + (k < 10 ? 0 : 0)} width={50} height={64} rx={6} fill="#f4f6fb" stroke={OUT} strokeWidth={4} opacity={k > 0 ? 1 : 0.3} transform={`rotate(${-10 + i * 10} ${-65 + i * 60} -28)`} />;
          })}
          <rect x={-120} y={36} width={240} height={50} rx={25} fill="#ffffff" stroke={OUT} strokeWidth={5} />
          <text x={0} y={72} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill={OUT}>VOTO A VOTO</text>
        </g>
      </g>
      {/* fase 2: debate a ocho */}
      <g opacity={ph2}>
        <g transform={`translate(540 745) scale(${0.9 * pop(f, luT - 4, 12)})`}>
          <rect x={-440} y={-230} width={880} height={440} rx={30} fill="#0a0f22" stroke={OUT} strokeWidth={10} />
          <rect x={-420} y={-210} width={840} height={400} rx={20} fill="#1b2f6e" />
          <path d="M-420 120 L420 120 L420 190 L-420 190 Z" fill="#0d1a44" />
          {Array.from({ length: 8 }).map((_, i) => {
            const s = pop(f, ocT - 6 + i * 2, 8);
            const x = -360 + i * 103;
            return (
              <g key={i} transform={`translate(${x} 40) scale(${s})`}>
                <rect x={-34} y={-10} width={68} height={90} rx={6} fill="#26305a" stroke={OUT} strokeWidth={4} />
                <rect x={-40} y={-24} width={80} height={18} rx={6} fill={['#e3122b', '#1e5bd8', '#2fbf71', '#7a3ab8', '#ffb000', '#00a8a8', '#ff6a00', '#8a93b8'][i]} stroke={OUT} strokeWidth={3} />
                <circle cx={0} cy={-50} r={9} fill="#3a3f52" />
              </g>
            );
          })}
          <text x={0} y={-120} textAnchor="middle" fontFamily={HEAD} fontSize={88} fill="#ffffff">DEBATE A 8</text>
          <g opacity={pop(f, rtT - 4, 10)}>
            <rect x={-130} y={140} width={260} height={56} rx={12} fill="#ffffff" />
            <text x={0} y={182} textAnchor="middle" fontFamily={HEAD} fontSize={42} fill="#1b2f6e">RTVE</text>
          </g>
          <circle cx={380} cy={-170} r={12} fill="#ff2d55" opacity={0.5 + 0.5 * Math.sin(T * 0.3)} />
        </g>
        <Pill x={540} y={492} text="ESTE LUNES" s={pop(f, luT - 2, 10)} bg="#ffc400" color={OUT} size={34} />
      </g>
    </svg>
  );
};

/* ===================== 23-11: FRACASA LA COP31 ===================== */
export const TurkeyFlag: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill="#e30a17" stroke={OUT} strokeWidth={5} />
    <circle cx={x + w * 0.38} cy={y + h / 2} r={h * 0.25} fill="#ffffff" />
    <circle cx={x + w * 0.43} cy={y + h / 2} r={h * 0.2} fill="#e30a17" />
    <polygon points={star(x + w * 0.6, y + h / 2, h * 0.12)} fill="#ffffff" />
  </g>
);

export const Cop31Scene: React.FC<P> = ({ f, T, seg }) => {
  const frT = wordAt(seg, 'fracasa'), cuT = wordAt(seg, 'cumbre'), onT = wordAt(seg, 'onu'), tuT = wordAt(seg, 'turquia');
  const coT = wordAt(seg, 'conferencia'), laT = wordAt(seg, 'larga'), hiT = wordAt(seg, 'historia'), ciT = wordAt(seg, 'cierra'), siT = wordAt(seg, 'sin');
  const unT = wordAt(seg, 'union'), reT = wordAt(seg, 'rechaza'), teT = wordAt(seg, 'texto'), peT = wordAt(seg, 'petroleo'), gaT = wordAt(seg, 'gas'), caT = wordAt(seg, 'carbon'), sgT = wordAt(seg, 'sigueme');
  const ph1 = lerp(f, [unT - 8, unT], [1, 0], null);
  const ph2 = lerp(f, [unT - 6, unT + 4], [0, 1], null);
  const hours = lerp(f, [laT - 4, hiT + 10], [0, 1]);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="cp-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#06233a" />
          <stop offset="0.55" stopColor="#0b3a4a" />
          <stop offset="1" stopColor="#04101a" />
        </linearGradient>
        <radialGradient id="cp-earth" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#5fc8ff" />
          <stop offset="0.7" stopColor="#1e6bd8" />
          <stop offset="1" stopColor="#0b2a6a" />
        </radialGradient>
        <radialGradient id="cp-heat" cx="50%" cy="50%" r="50%">
          <stop offset="0.6" stopColor="#ff6a3a" stopOpacity="0" />
          <stop offset="1" stopColor="#ff6a3a" stopOpacity="0.6" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#cp-bg)" />
      <Particles T={T} n={36} color="#9ff0d0" seed={31} speed={0.25} size={3} op={0.35} />
      {/* fase 1: la cumbre de Antalya */}
      <g opacity={ph1}>
        {/* Tierra con calor */}
        <g transform={`translate(260 640) scale(${pop(f, cuT - 6, 12)})`}>
          <circle r={150} fill="url(#cp-earth)" stroke={OUT} strokeWidth={7} />
          <g fill="#3fbf6a" stroke={OUT} strokeWidth={4} transform={`translate(${((T * 0.8) % 80) - 40} 0)`}>
            <path d="M-90 -60 Q -40 -100 10 -70 Q 30 -30 -20 -10 Q -60 10 -90 -20 Z" />
            <path d="M30 20 Q 80 0 110 40 Q 90 90 40 80 Q 10 60 30 20 Z" />
          </g>
          <circle r={150} fill="url(#cp-heat)" opacity={0.6 + 0.3 * Math.sin(T * 0.15)} />
          {/* termómetro */}
          <g transform="translate(170 -20)">
            <rect x={-16} y={-110} width={32} height={180} rx={16} fill="#ffffff" stroke={OUT} strokeWidth={5} />
            <rect x={-8} y={-90 + 20 * Math.sin(T * 0.1)} width={16} height={160 - 20 * Math.sin(T * 0.1)} rx={8} fill="#ff3b4e" />
            <circle cx={0} cy={86} r={28} fill="#ff3b4e" stroke={OUT} strokeWidth={5} />
          </g>
        </g>
        <g transform={`translate(760 560) scale(${pop(f, onT - 4, 10)})`}>
          <rect x={-200} y={-70} width={400} height={140} rx={22} fill="#ffffff" stroke={OUT} strokeWidth={6} />
          <text x={40} y={-6} textAnchor="middle" fontFamily={HEAD} fontSize={64} fill="#1e6bd8">COP31</text>
          <text x={40} y={44} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={26} fill="#5a6488">ANTALYA · ONU</text>
          <g transform="translate(-130 0)">
            <TurkeyFlag x={-50} y={-34} w={100} h={68} />
          </g>
        </g>
        <Pill x={760} y={680} text="TURQUÍA" s={pop(f, tuT - 2, 10)} bg="#e30a17" size={32} />
        {/* reloj de horas extra */}
        <g transform={`translate(760 840) scale(${pop(f, coT - 4, 10)})`}>
          <circle r={90} fill="#ffffff" stroke={OUT} strokeWidth={7} />
          {Array.from({ length: 12 }).map((_, i) => <path key={i} d="M0 -78 V-66" stroke={OUT} strokeWidth={5} transform={`rotate(${i * 30})`} />)}
          <path d={`M0 0 L0 -60`} stroke={OUT} strokeWidth={8} strokeLinecap="round" transform={`rotate(${hours * 360 * 6})`} />
          <path d={`M0 0 L0 -40`} stroke="#ff3b4e" strokeWidth={10} strokeLinecap="round" transform={`rotate(${hours * 360})`} />
          <circle r={8} fill={OUT} />
          <g transform={`translate(150 -10) scale(${pop(f, laT, 10)})`}>
            <rect x={-60} y={-34} width={120} height={68} rx={16} fill="#ffc400" stroke={OUT} strokeWidth={5} />
            <text x={0} y={14} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill={OUT}>+40 H</text>
          </g>
        </g>
        <Pill x={300} y={880} text="LA MÁS LARGA DE LA HISTORIA" s={pop(f, hiT - 4, 10)} bg="#ffffff" color={OUT} size={28} />
        <Stamp x={300} y={640} text="SIN ACUERDO" s={pop(f, siT - 2, 8)} color="#c4001f" size={60} rot={-12} />
      </g>
      {/* fase 2: la UE rechaza el texto */}
      <g opacity={ph2}>
        <g transform={`translate(230 620) scale(${pop(f, unT - 2, 11)})`}>
          <EUFlag x={-120} y={-80} w={240} h={160} spin={T * 0.5} />
        </g>
        <Pill x={230} y={760} text="LA UE RECHAZA" s={pop(f, reT - 2, 10)} bg="#1e5bd8" size={36} />
        {/* documento */}
        <g transform={`translate(720 700) rotate(4) scale(${pop(f, teT - 4, 10)})`}>
          <rect x={-200} y={-220} width={400} height={440} rx={16} fill="#fbfbf5" stroke={OUT} strokeWidth={7} />
          <text x={0} y={-160} textAnchor="middle" fontFamily={HEAD} fontSize={44} fill={OUT}>TEXTO FINAL</text>
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M-150 ${-110 + i * 30} H${150 - (i % 2) * 60}`} stroke="#c9ced8" strokeWidth={10} strokeLinecap="round" />)}
          {[
            { y: 40, t: peT, n: 'PETRÓLEO', icon: 'barrel' },
            { y: 110, t: gaT, n: 'GAS', icon: 'flame' },
            { y: 180, t: caT, n: 'CARBÓN', icon: 'coal' },
          ].map((it) => {
            const s = pop(f, it.t - 4, 9);
            return (
              <g key={it.n} transform={`translate(0 ${it.y})`} opacity={s}>
                <g transform="translate(-130 -10)">
                  {it.icon === 'barrel' && <g><rect x={-22} y={-28} width={44} height={56} rx={8} fill="#2a2f40" stroke={OUT} strokeWidth={4} /><path d="M-22 -8 H22 M-22 10 H22" stroke="#ffc400" strokeWidth={4} /></g>}
                  {it.icon === 'flame' && <g transform="translate(-14 26) scale(0.4)"><path d="M0 0 Q -46 -40 -20 -100 Q -6 -60 6 -150 Q 40 -90 30 -60 Q 52 -70 46 -100 Q 76 -40 40 0 Z" fill="#3b8cff" stroke={OUT} strokeWidth={8} /></g>}
                  {it.icon === 'coal' && <g fill="#1a1a1a" stroke={OUT} strokeWidth={3}><path d="M-26 20 L-14 -8 L6 -14 L24 4 L18 22 Z" /><path d="M-6 -14 L8 -28 L22 -16 L12 -4 Z" fill="#3a3a3a" /></g>}
                </g>
                <text x={-80} y={6} fontFamily={HEAD} fontSize={44} fill="#5a6488">{it.n}</text>
                <path d="M-90 -6 L170 -6" stroke="#c4001f" strokeWidth={8} opacity={s} />
                <text x={150} y={10} textAnchor="middle" fontFamily={HEAD} fontSize={44} fill="#c4001f">?</text>
              </g>
            );
          })}
        </g>
        <Pill x={230} y={870} text="NI LOS MENCIONA" s={pop(f, caT + 8, 10)} bg="#ffc400" color={OUT} size={34} />
        {f >= sgT && <Pill x={300} y={900} text="SÍGUEME" s={pop(f, sgT, 8)} bg="#ff2d55" size={40} />}
      </g>
    </svg>
  );
};

/* ======================================================================
   BIBLIOTECA 2026-11-24 (noticias del 23-11): amnistía a Puigdemont, debate a ocho y encuestas,
   vuelta de Huang a Nvidia y rebote en bolsa, 815 migrantes en Canarias
   ====================================================================== */
const Column: React.FC<{ x: number; y: number; h: number }> = ({ x, y, h }) => (
  <g>
    <rect x={x - 30} y={y} width={60} height={h} fill="#d8cfb8" stroke={OUT} strokeWidth={4} />
    {[-14, 0, 14].map((d) => <path key={d} d={`M${x + d} ${y + 10} V${y + h - 10}`} stroke="#b3a88c" strokeWidth={4} />)}
    <rect x={x - 40} y={y - 16} width={80} height={18} fill="#e8e0c8" stroke={OUT} strokeWidth={4} />
    <rect x={x - 40} y={y + h} width={80} height={16} fill="#e8e0c8" stroke={OUT} strokeWidth={4} />
  </g>
);

/* ===================== 23-11: AMNISTÍA A PUIGDEMONT ===================== */
export const AmnistiaScene: React.FC<P> = ({ f, T, seg }) => {
  const trT = wordAt(seg, 'tribunal'), amT = wordAt(seg, 'amnistia'), puT = wordAt(seg, 'puigdemont'), arT = wordAt(seg, 'archiva');
  const prT = wordAt(seg, 'proces'), maT = wordAt(seg, 'malversacion'), nuT = wordAt(seg, 'nueve'), voT = wordAt(seg, 'volver');
  const caT = wordAt(seg, 'campana'), diT = wordAt(seg, 'diciembre');
  const ph1 = lerp(f, [nuT - 8, nuT], [1, 0], null);
  const ph2 = lerp(f, [nuT - 6, nuT + 2], [0, 1], null);
  // la carpeta vuela al archivador
  const fly = lerp(f, [arT + 4, arT + 26], [0, 1]);
  const drawer = lerp(f, [arT - 4, arT + 6], [0, 1]) * (1 - lerp(f, [arT + 26, arT + 36], [0, 1]));
  const years = Math.round(lerp(f, [nuT, nuT + 30], [2017, 2026]));
  const trip = lerp(f, [voT - 4, voT + 26], [0, 1]);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="am-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b1a12" />
          <stop offset="0.55" stopColor="#4a2a1a" />
          <stop offset="1" stopColor="#0d0806" />
        </linearGradient>
        <radialGradient id="am-glow" cx="50%" cy="40%" r="60%">
          <stop offset="0" stopColor="#ffd98a" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#am-bg)" />
      <rect width={1080} height={1200} fill="url(#am-glow)" />
      {/* fachada del Supremo */}
      <g opacity={0.5}>
        <path d="M90 560 L540 420 L990 560 Z" fill="#cfc4a8" stroke={OUT} strokeWidth={5} />
        <circle cx={540} cy={510} r={30} fill="#b89b5a" stroke={OUT} strokeWidth={4} />
        <rect x={110} y={560} width={860} height={34} fill="#e8e0c8" stroke={OUT} strokeWidth={4} />
        {Array.from({ length: 7 }).map((_, i) => <Column key={i} x={170 + i * 123} y={610} h={380} />)}
      </g>
      <Particles T={T} n={30} color="#ffe2a8" seed={41} speed={0.12} size={2.5} op={0.45} />
      {/* fase 1: Supremo, ley y carpeta archivada */}
      <g opacity={ph1}>
        <Card x={540} y={505} w={600} h={90} s={pop(f, trT - 2, 10)} bg="#ffffff">
          <text x={0} y={18} textAnchor="middle" fontFamily={HEAD} fontSize={50} fill={OUT}>TRIBUNAL SUPREMO</text>
        </Card>
        {/* ley de amnistía */}
        <g transform={`translate(260 740) rotate(-6) scale(${pop(f, amT - 2, 10)})`}>
          <rect x={-130} y={-160} width={260} height={320} rx={10} fill="#fbf7ec" stroke={OUT} strokeWidth={6} />
          <rect x={-130} y={-160} width={260} height={70} rx={10} fill="#c60b1e" stroke={OUT} strokeWidth={6} />
          <text x={0} y={-112} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill="#ffffff">LEY DE</text>
          <text x={0} y={-30} textAnchor="middle" fontFamily={HEAD} fontSize={50} fill={OUT}>AMNISTÍA</text>
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M-96 ${10 + i * 30} H96`} stroke="#b8ae96" strokeWidth={7} strokeLinecap="round" />)}
          <circle cx={70} cy={120} r={26} fill="#c9a227" stroke={OUT} strokeWidth={4} />
        </g>
        {/* archivador */}
        <g transform="translate(790 790)">
          <rect x={-150} y={-180} width={300} height={360} rx={14} fill="#5a6276" stroke={OUT} strokeWidth={6} />
          {[0, 1].map((i) => (
            <g key={i}>
              <rect x={-130} y={-160 + i * 175} width={260} height={150} rx={10} fill="#7a8398" stroke={OUT} strokeWidth={5}
                transform={i === 0 ? `translate(0 ${-drawer * 0}) translate(${drawer * 0} 0)` : ''} />
              <rect x={-40} y={-100 + i * 175} width={80} height={20} rx={10} fill="#c9ced8" stroke={OUT} strokeWidth={4} />
            </g>
          ))}
          {/* cajón abierto */}
          <g transform={`translate(0 ${-drawer * 40}) scale(${1 + drawer * 0.06})`} opacity={drawer}>
            <path d="M-140 -170 L140 -170 L130 -110 L-130 -110 Z" fill="#9aa3b8" stroke={OUT} strokeWidth={5} />
          </g>
        </g>
        {/* carpeta de la causa */}
        {f < arT + 28 && (
          <g transform={`translate(${lerp(fly, [0, 1], [540, 790], null)} ${lerp(fly, [0, 0.5, 1], [760, 560, 640], null)}) rotate(${fly * 20}) scale(${pop(f, puT - 4, 10) * (1 - fly * 0.5)})`}>
            <path d="M-120 -80 L-40 -80 L-20 -100 L120 -100 L120 90 L-120 90 Z" fill="#f2c14e" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
            <rect x={-96} y={-56} width={192} height={60} rx={8} fill="#ffffff" stroke={OUT} strokeWidth={4} />
            <text x={0} y={-14} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill={OUT}>PUIGDEMONT</text>
            <text x={0} y={50} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill="#7a4a00" opacity={f >= prT - 4 ? 1 : 0}>CAUSA DEL PROCÉS</text>
          </g>
        )}
        <Stamp x={790} y={600} text="ARCHIVADA" s={pop(f, arT + 30, 10)} color="#c4001f" size={52} />
        <g transform={`translate(540 925) scale(${pop(f, maT - 2, 10)})`} opacity={pop(f, maT - 2, 10)}>
          <rect x={-250} y={-40} width={500} height={80} rx={40} fill="#ffffff" stroke={OUT} strokeWidth={6} />
          <text x={0} y={18} textAnchor="middle" fontFamily={HEAD} fontSize={46} fill={OUT}>+ MALVERSACIÓN</text>
          <path d={`M-200 0 L${-200 + lerp(f, [maT + 10, maT + 22], [0, 400])} 0`} stroke="#c4001f" strokeWidth={10} strokeLinecap="round" />
        </g>
      </g>
      {/* fase 2: nueve años y vuelta */}
      <g opacity={ph2}>
        <g transform={`translate(270 640) scale(${pop(f, nuT - 2, 10)})`}>
          <rect x={-190} y={-140} width={380} height={280} rx={28} fill="#ffffff" stroke={OUT} strokeWidth={7} />
          <rect x={-190} y={-140} width={380} height={76} rx={28} fill="#c60b1e" stroke={OUT} strokeWidth={7} />
          <text x={0} y={-86} textAnchor="middle" fontFamily={HEAD} fontSize={44} fill="#ffffff">{years}</text>
          <text x={0} y={60} textAnchor="middle" fontFamily={HEAD} fontSize={140} fill={OUT}>9</text>
          <text x={0} y={116} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={32} fill="#5a6488">AÑOS</text>
        </g>
        {/* mapa: de Bélgica a España */}
        <g transform="translate(760 650)" opacity={pop(f, voT - 8, 12)}>
          <rect x={-250} y={-170} width={500} height={340} rx={24} fill="#16324f" stroke="#7fb4e8" strokeWidth={4} />
          <g transform="translate(-150 40) scale(0.62)">
            <path d={SPAIN} fill="#e9dcb8" stroke={OUT} strokeWidth={6} transform="translate(-190 -150)" />
          </g>
          <path d="M150 -110 Q 190 -120 205 -90 Q 200 -60 160 -60 Q 135 -80 150 -110 Z" fill="#e9dcb8" stroke={OUT} strokeWidth={5} />
          <text x={175} y={-28} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={22} fill="#cfe6ff">BÉLGICA</text>
          <path d={`M170 -85 Q 40 -150 ${lerp(trip, [0, 1], [170, -60])} ${lerp(trip, [0, 1], [-85, -10])}`} fill="none" stroke="#ffd23f" strokeWidth={7} strokeDasharray="16 10" />
          <circle cx={170} cy={-85} r={10} fill="#ffd23f" stroke={OUT} strokeWidth={3} />
          <g transform={`translate(${-60} ${-10})`} opacity={trip > 0.95 ? 1 : 0}>
            <circle r={12 + ((f % 30) / 30) * 26} fill="none" stroke="#ffd23f" strokeWidth={5} opacity={1 - (f % 30) / 30} />
            <circle r={12} fill="#ffd23f" stroke={OUT} strokeWidth={3} />
          </g>
          {/* maleta */}
          <g transform={`translate(${lerp(trip, [0, 1], [150, -40])} ${lerp(trip, [0, 0.5, 1], [60, 20, 90])}) scale(0.9)`}>
            <rect x={-46} y={-34} width={92} height={70} rx={10} fill="#8a4b2a" stroke={OUT} strokeWidth={5} />
            <path d="M-18 -34 V-50 H18 V-34" fill="none" stroke={OUT} strokeWidth={6} />
            <path d="M-46 -6 H46" stroke="#c9a227" strokeWidth={5} />
          </g>
        </g>
        <Pill x={540} y={860} text={f < diT - 2 ? 'NO EN CAMPAÑA' : '¿EN DICIEMBRE?'} s={pop(f, caT - 4, 10)} bg={f < diT - 2 ? '#ffffff' : '#ffc400'} color={OUT} size={44} />
      </g>
    </svg>
  );
};

/* ===================== 23-11: DEBATE A OCHO Y ENCUESTAS ===================== */
const PARTIES: { n: string; c: string }[] = [
  { n: 'PP', c: '#1e5bd8' }, { n: 'PSOE', c: '#e3122b' }, { n: 'VOX', c: '#5fbf3a' }, { n: 'F. AMPLIO', c: '#8a3ab8' },
  { n: 'ERC', c: '#ffb000' }, { n: 'JUNTS', c: '#00b3a4' }, { n: 'BILDU', c: '#2f9a5a' }, { n: 'PNV', c: '#2a8a3a' },
];
export const DebateOchoScene: React.FC<P> = ({ f, T, seg }) => {
  const deT = wordAt(seg, 'debate'), ocT = wordAt(seg, 'ocho'), rtT = wordAt(seg, 'radiotelevision'), brT = wordAt(seg, 'bronco');
  const viT = wordAt(seg, 'vivienda'), paT = wordAt(seg, 'pactos'), etT = wordAt(seg, 'eta'), enT = wordAt(seg, 'encuestas');
  const caT = wordAt(seg, 'casi'), maT = wordAt(seg, 'mayoria'), ciT = wordAt(seg, 'cis'), gaT = wordAt(seg, 'ganador');
  const voT = wordAt(seg, 'votamos'), doT = wordAt(seg, 'domingo');
  const ph1 = lerp(f, [enT - 8, enT], [1, 0], null);
  const ph2 = lerp(f, [enT - 6, enT + 2], [0, 1], null) * lerp(f, [voT - 8, voT], [1, 0], null);
  const ph3 = lerp(f, [voT - 6, voT + 2], [0, 1], null);
  const shake = f >= brT && f < etT + 30 ? Math.sin(f * 1.7) * 3 : 0;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="d8-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1440" />
          <stop offset="0.6" stopColor="#1a2a78" />
          <stop offset="1" stopColor="#05081a" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#d8-bg)" />
      {/* pantalla de plató */}
      <g opacity={0.25}>
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x={(i % 6) * 180} y={420 + Math.floor(i / 6) * 260} width={170} height={250} fill="#3a6bff" opacity={0.3 + 0.3 * Math.sin(T * 0.07 + i)} />
        ))}
      </g>
      {[0, 1, 2].map((i) => (
        <path key={i} d="M0 0 L-80 900 L80 900 Z" fill="#9fc0ff" opacity={0.06} transform={`translate(${200 + i * 340} 380) rotate(${Math.sin(T * 0.05 + i * 2) * 14})`} />
      ))}
      <Particles T={T} n={30} color="#9fc0ff" seed={57} speed={0.2} size={2.5} op={0.4} />
      {/* fase 1: plató con ocho atriles */}
      <g opacity={ph1} transform={`translate(${shake} 0)`}>
        <g transform={`translate(540 520) scale(${pop(f, deT - 2, 10)})`}>
          <rect x={-250} y={-50} width={500} height={100} rx={20} fill="#ffffff" stroke={OUT} strokeWidth={6} />
          <text x={0} y={24} textAnchor="middle" fontFamily={HEAD} fontSize={66} fill="#1b2f6e">DEBATE A 8</text>
          <g opacity={pop(f, rtT - 2, 10)}>
            <rect x={150} y={-74} width={130} height={46} rx={10} fill="#e3122b" stroke={OUT} strokeWidth={4} />
            <text x={215} y={-40} textAnchor="middle" fontFamily={HEAD} fontSize={32} fill="#ffffff">RTVE</text>
          </g>
        </g>
        {PARTIES.map((p, i) => {
          const row = Math.floor(i / 4), col = i % 4;
          const x = 150 + col * 260, y = 650 + row * 140;
          const s = pop(f, ocT - 4 + i * 2, 9);
          return (
            <g key={p.n} transform={`translate(${x} ${y}) scale(${0.85 * s})`}>
              <path d="M-80 0 L80 0 L66 110 L-66 110 Z" fill="#1d2440" stroke={OUT} strokeWidth={5} />
              <rect x={-92} y={-20} width={184} height={28} rx={8} fill={p.c} stroke={OUT} strokeWidth={5} />
              <rect x={-70} y={30} width={140} height={46} rx={8} fill="#ffffff" stroke={OUT} strokeWidth={4} />
              <text x={0} y={64} textAnchor="middle" fontFamily={HEAD} fontSize={p.n.length > 6 ? 26 : 34} fill={OUT}>{p.n}</text>
              <path d="M-6 -20 L-16 -70" stroke="#9aa3b5" strokeWidth={5} />
              <circle cx={-18} cy={-76} r={10} fill="#3a3f52" stroke={OUT} strokeWidth={3} />
            </g>
          );
        })}
        {/* rayos de choque */}
        {f >= brT && [0, 1, 2].map((i) => {
          const k = ((f - brT + i * 9) % 26) / 26;
          return (
            <path key={i} d="M0 -40 L-14 0 L8 0 L-8 44 L22 -8 L0 -8 L12 -40 Z" fill="#ffe14d" stroke={OUT} strokeWidth={4}
              transform={`translate(${280 + i * 260} ${720}) scale(${1.2 * Math.sin(k * Math.PI)})`} opacity={Math.sin(k * Math.PI)} />
          );
        })}
        <Pill x={540} y={600} text="BRONCO" s={pop(f, brT - 2, 8) * (1 - lerp(f, [viT - 4, viT], [0, 1]))} bg="#ff2d55" size={44} rot={-4} />
        {[['VIVIENDA', viT, '#ffc400'], ['PACTOS', paT, '#2fd8ff'], ['ETA', etT, '#ffffff']].map(([t, w, c], i) => (
          <Pill key={t as string} x={200 + i * 340} y={940} text={t as string} s={pop(f, (w as number) - 2, 9)} bg={c as string} color={OUT} size={40} />
        ))}
      </g>
      {/* fase 2: encuestas */}
      <g opacity={ph2}>
        <Pill x={540} y={500} text="ÚLTIMO DÍA DE ENCUESTAS" s={pop(f, enT - 2, 10)} bg="#ffc400" color={OUT} size={40} />
        <Card x={300} y={740} w={440} h={340} s={pop(f, caT - 2, 10)} bg="#ffffff">
          <text x={0} y={-110} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={28} fill="#5a6488">CASI TODAS</text>
          {['40dB', 'SIGMA DOS', 'NC REPORT', 'SOCIOMÉTRICA'].map((n, i) => (
            <text key={n} x={0} y={-62 + i * 34} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={24} fill="#8a93b8">{n}</text>
          ))}
          <g opacity={pop(f, maT - 2, 10)}>
            <rect x={-180} y={86} width={360} height={60} rx={14} fill="#1e5bd8" />
            <rect x={-180 + 360 * 0.62} y={86} width={360 * 0.38} height={60} fill="#5fbf3a" />
            <rect x={-180} y={86} width={360} height={60} rx={14} fill="none" stroke={OUT} strokeWidth={4} />
            <text x={0} y={128} textAnchor="middle" fontFamily={HEAD} fontSize={36} fill="#ffffff" stroke={OUT} strokeWidth={5} paintOrder="stroke">PP + VOX: MAYORÍA</text>
          </g>
        </Card>
        <Card x={790} y={740} w={420} h={340} s={pop(f, ciT - 2, 10)} bg="#ffffff">
          <text x={0} y={-90} textAnchor="middle" fontFamily={HEAD} fontSize={86} fill={OUT}>CIS</text>
          <text x={0} y={-40} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={26} fill="#5a6488">EN CAMBIO</text>
          <g opacity={pop(f, gaT - 2, 10)}>
            <rect x={-170} y={20} width={340} height={60} rx={14} fill="#e3122b" stroke={OUT} strokeWidth={4} />
            <text x={0} y={63} textAnchor="middle" fontFamily={HEAD} fontSize={38} fill="#ffffff">GANA EL PSOE</text>
            <text x={0} y={130} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={24} fill="#8a93b8">MAYORÍA ABSOLUTA: 176</text>
          </g>
        </Card>
        <text x={540} y={752} textAnchor="middle" fontFamily={HEAD} fontSize={60} fill="#ffe14d" stroke={OUT} strokeWidth={6} paintOrder="stroke" opacity={pop(f, ciT - 2, 10)}>VS</text>
      </g>
      {/* fase 3: urna del domingo */}
      <g opacity={ph3}>
        <g transform={`translate(540 760) scale(${pop(f, voT - 2, 10)})`}>
          <path d="M-170 -60 L170 -60 L150 170 L-150 170 Z" fill="#dfe8f5" fillOpacity={0.85} stroke={OUT} strokeWidth={7} />
          <rect x={-185} y={-90} width={370} height={40} rx={10} fill="#c9d6ea" stroke={OUT} strokeWidth={6} />
          <rect x={-80} y={-80} width={160} height={14} rx={7} fill={OUT} />
          {[0, 1, 2].map((i) => {
            const k = lerp(f, [voT + i * 8, voT + i * 8 + 16], [0, 1]);
            return (
              <g key={i} transform={`translate(${-40 + i * 40} ${-200 + k * 120})`} opacity={1 - lerp(k, [0.85, 1], [0, 1], null)}>
                <rect x={-34} y={-44} width={68} height={88} rx={5} fill="#ffffff" stroke={OUT} strokeWidth={4} />
                <path d="M-18 -10 L-4 6 L20 -22" stroke="#2fbf71" strokeWidth={7} fill="none" strokeLinecap="round" />
              </g>
            );
          })}
          <text x={0} y={90} textAnchor="middle" fontFamily={HEAD} fontSize={80} fill="#1b2f6e">29-N</text>
        </g>
        <Pill x={540} y={520} text="VOTAMOS EL DOMINGO" s={pop(f, doT - 4, 10)} bg="#ffc400" color={OUT} size={44} />
      </g>
    </svg>
  );
};

/* ===================== 23-11: HUANG VUELVE A NVIDIA Y REBOTE ===================== */
export const HuangScene: React.FC<P> = ({ f, T, seg }) => {
  const nvT = wordAt(seg, 'nvidia'), reT = wordAt(seg, 'readmite'), jeT = wordAt(seg, 'jefe'), seT = wordAt(seg, 'semanas');
  const diT = wordAt(seg, 'dimision'), acT = wordAt(seg, 'acciones'), dsT = wordAt(seg, 'disparan'), trT = wordAt(seg, 'treinta');
  const maT = wordAt(seg, 'mayor'), veT = wordAt(seg, 'veintitres'), naT = wordAt(seg, 'nasdaq'), ibT = wordAt(seg, 'ibex');
  const ph1 = lerp(f, [acT - 8, acT], [1, 0], null);
  const ph2 = lerp(f, [acT - 6, acT + 2], [0, 1], null) * lerp(f, [naT - 8, naT], [1, 0], null);
  const ph3 = lerp(f, [naT - 6, naT + 2], [0, 1], null);
  const chair = lerp(f, [reT, reT + 18], [0, 1]);
  const pct = lerp(f, [trT - 4, trT + 26], [0, 31.5]);
  const grow = lerp(f, [dsT - 4, dsT + 30], [0, 1]);
  const pts = Array.from({ length: 24 }).map((_, i) => {
    const x = -380 + i * 33;
    const base = 120 - Math.sin(i * 0.9) * 18 + (i < 16 ? i * 2 : 0);
    const y = i < 16 ? base : base - (i - 15) * 30 * grow;
    return `${x},${y}`;
  });
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="hu-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#061a10" />
          <stop offset="0.55" stopColor="#0d3a22" />
          <stop offset="1" stopColor="#030a06" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#hu-bg)" />
      {/* rejilla tipo chip */}
      <g stroke="#2fdc7a" strokeOpacity={0.12} strokeWidth={3}>
        {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M0 ${420 + i * 60} H1080`} />)}
        {Array.from({ length: 12 }).map((_, i) => <path key={`v${i}`} d={`M${i * 100} 400 V1000`} />)}
      </g>
      <Particles T={T} n={40} color="#7dffb0" seed={71} speed={-0.6} size={3} op={0.35} />
      {/* fase 1: el sillón del jefe */}
      <g opacity={ph1}>
        <Card x={540} y={505} w={420} h={90} s={pop(f, nvT - 2, 10)} bg="#0b0f0c">
          <text x={0} y={20} textAnchor="middle" fontFamily={HEAD} fontSize={60} fill="#76d43a" letterSpacing={6}>NVIDIA</text>
        </Card>
        {/* despacho */}
        <g transform="translate(330 770)">
          <rect x={-220} y={60} width={440} height={30} rx={8} fill="#5a3a22" stroke={OUT} strokeWidth={5} />
          <rect x={-200} y={90} width={24} height={90} fill="#3d2616" stroke={OUT} strokeWidth={4} />
          <rect x={176} y={90} width={24} height={90} fill="#3d2616" stroke={OUT} strokeWidth={4} />
          {/* silla que vuelve */}
          <g transform={`translate(${lerp(chair, [0, 1], [-260, 0], null)} 0) rotate(${(1 - chair) * -12})`} opacity={0.3 + chair * 0.7}>
            <rect x={-80} y={-170} width={160} height={190} rx={30} fill="#1a1d22" stroke={OUT} strokeWidth={6} />
            <rect x={-64} y={-156} width={128} height={30} rx={10} fill="#76d43a" opacity={0.8} />
            <rect x={-90} y={10} width={180} height={34} rx={12} fill="#262a31" stroke={OUT} strokeWidth={5} />
            <path d="M0 44 V60" stroke={OUT} strokeWidth={10} />
          </g>
          <g transform={`translate(0 76) scale(${pop(f, jeT - 2, 10)})`}>
            <rect x={-110} y={-24} width={220} height={48} rx={8} fill="#c9a227" stroke={OUT} strokeWidth={4} />
            <text x={0} y={12} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill={OUT}>JENSEN HUANG</text>
          </g>
        </g>
        {/* calendario */}
        <g transform={`translate(800 720) scale(${pop(f, seT - 4, 10)})`}>
          <rect x={-170} y={-150} width={340} height={300} rx={24} fill="#ffffff" stroke={OUT} strokeWidth={6} />
          <rect x={-170} y={-150} width={340} height={64} rx={24} fill="#76d43a" stroke={OUT} strokeWidth={6} />
          <text x={0} y={-106} textAnchor="middle" fontFamily={HEAD} fontSize={36} fill={OUT}>NOVIEMBRE</text>
          <text x={-70} y={0} textAnchor="middle" fontFamily={HEAD} fontSize={78} fill="#9aa3b5">12</text>
          <text x={-70} y={40} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={20} fill="#c4001f" opacity={pop(f, diT - 4, 10)}>SE VA</text>
          <path d="M-20 -20 L40 -20" stroke={OUT} strokeWidth={6} markerEnd="" />
          <path d="M30 -32 L44 -20 L30 -8" fill="none" stroke={OUT} strokeWidth={6} />
          <text x={90} y={0} textAnchor="middle" fontFamily={HEAD} fontSize={78} fill={OUT}>23</text>
          <text x={90} y={40} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={20} fill="#1d8a3a">VUELVE</text>
          <text x={0} y={110} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill={OUT}>2 SEMANAS</text>
        </g>
      </g>
      {/* fase 2: cohete en bolsa */}
      <g opacity={ph2}>
        <g transform="translate(540 760)">
          <rect x={-420} y={-230} width={840} height={420} rx={26} fill="#04130b" stroke="#2fdc7a" strokeWidth={4} opacity={0.92} />
          <polyline points={pts.join(' ')} fill="none" stroke="#2fdc7a" strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
          {grow > 0.9 && (
            <g transform={`translate(${-380 + 23 * 33} ${120 - Math.sin(23 * 0.9) * 18 - 8 * 30}) rotate(-35)`}>
              <path d="M0 -36 Q 22 -10 18 26 L-18 26 Q -22 -10 0 -36 Z" fill="#ffffff" stroke={OUT} strokeWidth={4} />
              <circle cx={0} cy={-4} r={8} fill="#2fd8ff" stroke={OUT} strokeWidth={3} />
              <path d={`M-12 26 L0 ${46 + Math.sin(T) * 8} L12 26 Z`} fill="#ff8a1f" />
            </g>
          )}
          <text x={-150} y={-120} textAnchor="middle" fontFamily={HEAD} fontSize={130} fill="#ffffff" stroke={OUT} strokeWidth={8} paintOrder="stroke" opacity={f >= trT - 4 ? 1 : 0}>
            +{pct.toFixed(1).replace('.', ',')}%
          </text>
        </g>
        <Pill x={540} y={940} text="MAYOR SUBIDA EN 23 AÑOS" s={pop(f, maT - 2, 10)} bg="#ffc400" color={OUT} size={40} />
        <Stamp x={820} y={560} text="RÉCORD" s={pop(f, veT, 10)} color="#1d8a3a" size={46} rot={8} />
      </g>
      {/* fase 3: marcadores */}
      <g opacity={ph3}>
        {[
          ['NASDAQ', '+6,5%', naT], ['S&P 500', '+4,7%', naT + 8], ['IBEX 35', '+1,6%', ibT],
        ].map(([n, v, w], i) => (
          <g key={n as string} transform={`translate(540 ${560 + i * 140}) scale(${pop(f, (w as number) - 2, 10)})`}>
            <rect x={-360} y={-56} width={720} height={112} rx={22} fill="#0b0f0c" stroke="#2fdc7a" strokeWidth={5} />
            <text x={-320} y={20} fontFamily={HEAD} fontSize={60} fill="#ffffff">{n}</text>
            <path d="M150 20 L180 -20 L210 20 Z" fill="#2fdc7a" />
            <text x={330} y={22} textAnchor="end" fontFamily={HEAD} fontSize={64} fill="#2fdc7a">{v}</text>
          </g>
        ))}
        <Pill x={540} y={950} text="LUNES 23 DE NOVIEMBRE" s={pop(f, naT + 4, 10)} bg="#ffffff" color={OUT} size={34} />
      </g>
    </svg>
  );
};

/* ===================== 23-11: 815 MIGRANTES EN CANARIAS ===================== */
const Cayuco: React.FC<{ x: number; y: number; s: number; r?: number }> = ({ x, y, s, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-50 -6 Q 0 4 50 -6 L40 14 Q 0 22 -40 14 Z" fill="#e9a23b" stroke={OUT} strokeWidth={4} />
    <path d="M-44 0 L44 0" stroke="#2a6bd8" strokeWidth={4} />
    {[-30, -15, 0, 15, 30].map((d) => <circle key={d} cx={d} cy={-12} r={6} fill="#2a2f40" />)}
  </g>
);
export const CayucosScene: React.FC<P> = ({ f, T, seg }) => {
  const caT = wordAt(seg, 'canarias'), ocT = wordAt(seg, 'ochocientos'), cyT = wordAt(seg, 'cayucos'), soT = wordAt(seg, 'solo');
  const seT = wordAt(seg, 'seis'), hiT = wordAt(seg, 'hierro'), teT = wordAt(seg, 'tenerife'), enT = wordAt(seg, 'entre');
  const meT = wordAt(seg, 'menores'), sgT = wordAt(seg, 'sigueme');
  const map = pop(f, caT - 6, 14);
  const cnt = lerp(f, [ocT - 2, ocT + 40], [0, 815]);
  const sail = (i: number) => lerp(f, [cyT + i * 4, cyT + 60 + i * 4], [0, 1]);
  const hl = (name: string) => (name === 'El Hierro' && f >= hiT) || (name === 'Tenerife' && f >= teT);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="cy-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#050b1c" />
          <stop offset="0.5" stopColor="#0d2a4a" />
          <stop offset="1" stopColor="#020610" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#cy-bg)" />
      {Array.from({ length: 9 }).map((_, i) => {
        const y = 470 + i * 60;
        const ph = T * 0.05 * (1 + i * 0.1) + i;
        let d = `M-20 ${y}`;
        for (let x = -20; x <= 1100; x += 40) d += ` L${x} ${y + Math.sin(x * 0.012 + ph) * (6 + i)}`;
        return <path key={i} d={d} fill="none" stroke="#7fd6ff" strokeOpacity={0.08 + i * 0.015} strokeWidth={3} />;
      })}
      <Particles T={T} n={24} color="#ffffff" seed={93} speed={0.04} size={2} op={0.4} />
      <text x={540} y={545} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill="#9fd8ff" letterSpacing={6} opacity={pop(f, caT - 6, 14) * (1 - lerp(f, [enT - 6, enT + 4], [0, 1], null))}>ISLAS CANARIAS</text>
      {/* mapa de las islas */}
      <g opacity={map * (1 - lerp(f, [enT - 6, enT + 4], [0, 0.55], null))} transform={`translate(0 ${50 + (1 - map) * 40})`}>
        {ISLANDS.map((is) => (
          <g key={is.name} transform={`translate(${is.x} ${is.y})`}>
            <path d={is.d} fill={hl(is.name) ? '#ffb020' : '#e9dcb8'} stroke={OUT} strokeWidth={5} />
            {(is.name === 'El Hierro' || is.name === 'Tenerife') && (
              <text x={0} y={is.name === 'Tenerife' ? -70 : -40} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={26} fill={hl(is.name) ? '#ffb020' : '#cfe6ff'}>{is.name.toUpperCase()}</text>
            )}
          </g>
        ))}
        {/* ocho cayucos: seis a El Hierro, dos a Tenerife */}
        {Array.from({ length: 8 }).map((_, i) => {
          const toH = i < 6;
          const k = sail(i);
          const sx = toH ? 30 + (i % 3) * 40 : 330 + (i - 6) * 60, sy = toH ? 880 + Math.floor(i / 3) * 20 : 880;
          const tx = toH ? 90 + (i % 3) * 44 : 470 + (i - 6) * 56, ty = toH ? 770 + Math.floor(i / 3) * 32 : 690 - (i - 6) * 8;
          return <Cayuco key={i} x={lerp(k, [0, 1], [sx, tx], null)} y={lerp(k, [0, 1], [sy, ty], null) + Math.sin(T * 0.15 + i) * 4} s={0.6 * pop(f, cyT - 4 + i * 2, 12)} r={toH ? -20 : -8} />;
        })}
        <Pill x={150} y={850} text="6 CAYUCOS" s={pop(f, seT - 2, 10)} bg="#ffb020" color={OUT} size={32} />
        <Pill x={460} y={770} text="2 CAYUCOS" s={pop(f, teT - 6, 10)} bg="#ffb020" color={OUT} size={32} />
      </g>
      {/* contador */}
      <g transform={`translate(800 885) scale(${0.75 * pop(f, ocT - 4, 10)})`} opacity={1 - lerp(f, [enT - 6, enT + 2], [0, 1], null)}>
        <rect x={-250} y={-90} width={500} height={190} rx={26} fill="#0a1830" stroke="#ffb020" strokeWidth={6} opacity={0.94} />
        <text x={0} y={24} textAnchor="middle" fontFamily={HEAD} fontSize={116} fill="#ffffff">{Math.round(cnt)}</text>
        <text x={0} y={76} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={23} fill="#ffb020" letterSpacing={1}>PERSONAS · 8 CAYUCOS · 1 DÍA</text>
      </g>
      {/* menores */}
      <Card x={540} y={700} w={560} h={170} s={pop(f, meT - 6, 11)} bg="#ffffff">
        <text x={0} y={10} textAnchor="middle" fontFamily={HEAD} fontSize={78} fill={OUT}>48 MENORES</text>
        <text x={0} y={52} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={24} fill="#5a6488">Y AL MENOS 73 MUJERES</text>
      </Card>
      <Pill x={540} y={890} text="SÍGUEME PARA MÁS" s={pop(f, sgT, 9)} bg="#ff2d55" size={40} />
    </svg>
  );
};

/* ===================== 24-11: PETROLEROS Y MINAS EN ORMUZ ===================== */
const QatarFlag: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => {
  const n = 9, bw = w * 0.32;
  let d = `M${x} ${y} L${x + bw} ${y}`;
  for (let i = 0; i < n; i++) {
    const y0 = y + (h / n) * i;
    d += ` L${x + bw + w * 0.09} ${y0 + h / n / 2} L${x + bw} ${y0 + h / n}`;
  }
  d += ` L${x} ${y + h} Z`;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#8a1538" />
      <path d={d} fill="#ffffff" />
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={OUT} strokeWidth={5} />
    </g>
  );
};
const Tanker: React.FC<{ x: number; y: number; s: number; burn: number; T: number; flip?: boolean }> = ({ x, y, s, burn, T, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-150 0 L150 0 L128 40 L-136 40 Z" fill="#a8332a" stroke={OUT} strokeWidth={5} />
    <path d="M-150 0 L150 0 L146 12 L-148 12 Z" fill="#20242e" />
    <rect x={-120} y={-20} width={190} height={20} fill="#2c3242" stroke={OUT} strokeWidth={4} />
    {[-100, -60, -20, 20].map((cx) => <ellipse key={cx} cx={cx} cy={-22} rx={16} ry={7} fill="#5a6478" stroke={OUT} strokeWidth={3} />)}
    <rect x={88} y={-62} width={50} height={62} fill="#e8ecf4" stroke={OUT} strokeWidth={4} />
    <rect x={94} y={-54} width={38} height={10} fill="#7fd6ff" />
    <rect x={112} y={-88} width={14} height={26} fill="#2c3242" stroke={OUT} strokeWidth={3} />
    {burn > 0 && (
      <g opacity={burn}>
        <Flame x={-60} y={-24} s={0.7 * burn} T={T} />
        <Flame x={10} y={-22} s={0.55 * burn} T={T + 7} />
        {[0, 1, 2, 3].map((i) => {
          const g = (T * 0.9 + i * 22) % 88;
          return <circle key={i} cx={-30 + Math.sin(g * 0.07 + i) * 26} cy={-90 - g * 1.8} r={18 + g * 0.45} fill="#3a3f4c" opacity={0.6 * (1 - g / 88)} />;
        })}
      </g>
    )}
  </g>
);
const Mine: React.FC<{ x: number; y: number; s: number; T: number }> = ({ x, y, s, T }) => (
  <g transform={`translate(${x} ${y + Math.sin(T * 0.1 + x) * 5}) scale(${s})`}>
    {Array.from({ length: 8 }).map((_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return <path key={i} d={`M${Math.cos(a) * 18} ${Math.sin(a) * 18} L${Math.cos(a) * 32} ${Math.sin(a) * 32}`} stroke={OUT} strokeWidth={7} strokeLinecap="round" />;
    })}
    <circle r={22} fill="#3b404c" stroke={OUT} strokeWidth={4} />
    <circle cx={-7} cy={-7} r={6} fill="#8892a6" />
    <circle cx={0} cy={0} r={4} fill="#ff3b4e" opacity={0.5 + 0.5 * Math.sin(T * 0.4 + x)} />
  </g>
);
export const MinasScene: React.FC<P> = ({ f, T, seg }) => {
  const orT = wordAt(seg, 'ormuz'), doT = wordAt(seg, 'dos'), peT = wordAt(seg, 'petroleros'), miT = wordAt(seg, 'minas');
  const inT = wordAt(seg, 'incendiado'), jeT = wordAt(seg, 'jefe'), blT = wordAt(seg, 'bloqueo'), diT = wordAt(seg, 'dia');
  const amT = wordAt(seg, 'amenaza'), esT = wordAt(seg, 'estados'), apT = wordAt(seg, 'aplastante'), caT = wordAt(seg, 'catar');
  const reT = wordAt(seg, 'reabrir');
  const ph1 = lerp(f, [jeT - 8, jeT], [1, 0], null);
  const ph2 = lerp(f, [jeT - 6, jeT + 2], [0, 1], null) * lerp(f, [caT - 8, caT], [1, 0], null);
  const ph3 = lerp(f, [caT - 6, caT + 2], [0, 1], null);
  const glide = lerp(f, [peT - 10, miT + 6], [0, 1]);
  const hit = lerp(f, [miT + 2, miT + 8], [0, 1]);
  const burn = lerp(f, [miT + 4, inT + 6], [0, 1]);
  const boom = (s: number) => (f > s && f < s + 22 ? (f - s) / 22 : 0);
  const tighten = lerp(f, [blT, blT + 70], [0, 1]);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="mn-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#040812" /><stop offset="0.5" stopColor="#0b2038" /><stop offset="1" stopColor="#020509" />
        </linearGradient>
        <radialGradient id="mn-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ff8a1f" stopOpacity="0.55" /><stop offset="1" stopColor="#ff8a1f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#mn-bg)" />
      {Array.from({ length: 10 }).map((_, i) => {
        const y = 560 + i * 44;
        const ph = T * 0.05 * (1 + i * 0.1) + i;
        let d = `M-20 ${y}`;
        for (let x = -20; x <= 1100; x += 40) d += ` L${x} ${y + Math.sin(x * 0.013 + ph) * (4 + i * 0.6)}`;
        return <path key={i} d={d} fill="none" stroke="#7fd6ff" strokeOpacity={0.07 + i * 0.012} strokeWidth={3} />;
      })}
      <Particles T={T} n={26} color="#ffffff" seed={131} speed={0.03} size={2} op={0.35} />
      {/* fase 1: estrecho con minas y petroleros */}
      <g opacity={ph1}>
        <path d="M0 470 L1080 470 L1080 540 Q 820 600 640 560 Q 470 520 300 580 Q 150 620 0 590 Z" fill="#1d3a2c" stroke="#3dffa0" strokeOpacity={0.4} strokeWidth={3} opacity={pop(f, 0, 14)} />
        <path d="M0 960 L1080 960 L1080 900 Q 880 850 720 900 Q 560 940 420 880 Q 240 830 0 880 Z" fill="#2a2a1c" stroke="#ffd27a" strokeOpacity={0.35} strokeWidth={3} opacity={pop(f, 0, 14)} />
        <text x={860} y={530} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill="#3dffa0" letterSpacing={6} opacity={pop(f, orT - 6, 12)}>IRÁN</text>
        <text x={540} y={745} textAnchor="middle" fontFamily={HEAD} fontSize={44} fill="#9fd8ff" letterSpacing={14} opacity={0.35 * pop(f, orT - 4, 14)}>ESTRECHO DE ORMUZ</text>
        {[[250, 700], [480, 650], [700, 780], [880, 690], [380, 820], [600, 860]].map(([x, y], i) => (
          <Mine key={i} x={x} y={y} s={0.9 * pop(f, miT - 10 + i * 2, 10)} T={T} />
        ))}
        {[0, 1].map((i) => {
          const tx = i === 0 ? lerp(glide, [0, 1], [-200, 360], null) : lerp(glide, [0, 1], [1280, 720], null);
          const ty = i === 0 ? 690 : 820;
          const shake = hit > 0 && hit < 1 ? Math.sin(f * 4) * 6 : 0;
          const b = boom(miT + 2 + i * 4);
          return (
            <g key={i}>
              {burn > 0 && <circle cx={tx} cy={ty - 30} r={160} fill="url(#mn-glow)" opacity={burn} />}
              <Tanker x={tx + shake} y={ty} s={0.8 * pop(f, peT - 6 + i * 4, 12)} burn={burn} T={T + i * 11} flip={i === 1} />
              {b > 0 && <circle cx={tx} cy={ty} r={40 + b * 200} fill="none" stroke="#ffd23f" strokeWidth={14 * (1 - b)} opacity={1 - b} />}
            </g>
          );
        })}
        <Pill x={540} y={560} text="AL MENOS 2 PETROLEROS" s={pop(f, doT - 2, 10)} bg="#ffffff" color={OUT} size={38} />
        <Pill x={300} y={930} text="MINAS" s={pop(f, miT, 10)} bg="#ff3b4e" size={38} />
        <Pill x={760} y={930} text="INCENDIADOS" s={pop(f, inT, 10)} bg="#ff8a1f" color={OUT} size={38} />
      </g>
      {/* fase 2: bloqueo que se estrecha y amenaza */}
      <g opacity={ph2}>
        <g transform={`translate(540 600) scale(${pop(f, jeT - 4, 10)})`}>
          <rect x={-400} y={-80} width={800} height={160} rx={26} fill="#0b1220" stroke="#3dffa0" strokeWidth={5} opacity={0.95} />
          <IranFlag x={-370} y={-46} w={130} h={92} />
          <text x={-210} y={-12} fontFamily={HEAD} fontSize={42} fill="#ffffff">JEFE DEL EJÉRCITO IRANÍ</text>
          <text x={-210} y={40} fontFamily={BODY} fontWeight={900} fontSize={30} fill="#3dffa0">«ENDURECER EL BLOQUEO»</text>
        </g>
        {/* barra de bloqueo que crece día a día */}
        <g transform="translate(540 760)" opacity={pop(f, blT - 4, 10)}>
          <rect x={-400} y={-36} width={800} height={72} rx={36} fill="#14202e" stroke={OUT} strokeWidth={5} />
          <rect x={-394} y={-30} width={788 * (0.25 + 0.75 * tighten)} height={60} rx={30} fill="#ff3b4e" />
          {Array.from({ length: 7 }).map((_, i) => (
            <text key={i} x={-350 + i * 116} y={12} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={24} fill="#ffffff" opacity={f >= diT + i * 6 ? 1 : 0.25}>DÍA {i + 1}</text>
          ))}
        </g>
        <g transform={`translate(270 900) scale(${pop(f, esT - 2, 10)})`}>
          <rect x={-170} y={-50} width={340} height={100} rx={18} fill="#ffffff" stroke={OUT} strokeWidth={6} />
          <USFlag x={-150} y={-30} w={90} h={60} />
          <text x={50} y={14} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill={OUT}>EE. UU.</text>
        </g>
        <Stamp x={760} y={900} text="APLASTANTE" s={pop(f, apT, 9)} color="#c4001f" size={44} rot={-6} />
        <Pill x={540} y={530} text="AMENAZA" s={pop(f, amT - 2, 10) * 0} bg="#ff3b4e" size={30} />
      </g>
      {/* fase 3: Catar media */}
      <g opacity={ph3}>
        <Card x={540} y={650} w={760} h={250} s={pop(f, caT - 4, 11)} bg="#ffffff">
          <QatarFlag x={-340} y={-70} w={200} h={140} />
          <text x={90} y={-20} textAnchor="middle" fontFamily={HEAD} fontSize={78} fill="#8a1538">CATAR</text>
          <text x={90} y={40} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={30} fill="#5a6488">MEDIA EN WASHINGTON</text>
        </Card>
        {[0, 1].map((i) => {
          const s = pop(f, reT - 2 + i * 8, 10);
          const x = i ? 740 : 340;
          return (
            <g key={i} transform={`translate(${x} ${870 + Math.sin(T * 0.12 + i) * 6}) scale(${s})`}>
              <path d="M-110 -50 H110 Q 130 -50 130 -30 V20 Q 130 40 110 40 H-20 L-50 70 L-46 40 H-110 Q -130 40 -130 20 V-30 Q -130 -50 -110 -50 Z" fill={i ? '#1e5bd8' : '#239f40'} stroke={OUT} strokeWidth={6} transform={i ? 'scale(-1 1)' : ''} />
              <text x={0} y={8} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill="#ffffff">{i ? 'EE. UU.' : 'IRÁN'}</text>
            </g>
          );
        })}
        <Pill x={540} y={950} text="REABRIR EL DIÁLOGO" s={pop(f, reT + 10, 10)} bg="#ffc400" color={OUT} size={34} />
      </g>
    </svg>
  );
};

/* ===================== 24-11: PERMISO POR NACIMIENTO DE 20 SEMANAS ===================== */
export const PermisosScene: React.FC<P> = ({ f, T, seg }) => {
  const ulT = wordAt(seg, 'ultimo'), coT = wordAt(seg, 'consejo'), naT = wordAt(seg, 'nacimiento'), veT = wordAt(seg, 'veinte');
  const prT = wordAt(seg, 'progenitor'), duT = wordAt(seg, 'duelo'), diT = wordAt(seg, 'diez'), trT = wordAt(seg, 'transporte');
  const mdT = wordAt(seg, 'dos'), opT = wordAt(seg, 'oposicion'), ofT = wordAt(seg, 'ofensiva');
  const ph1 = lerp(f, [duT - 8, duT], [1, 0], null);
  const ph2 = lerp(f, [duT - 6, duT + 2], [0, 1], null);
  const weeks = Math.floor(lerp(f, [naT, veT + 10], [0, 20]));
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="pm-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a1040" /><stop offset="0.55" stopColor="#3a2a7a" /><stop offset="1" stopColor="#0a0620" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#pm-bg)" />
      {Array.from({ length: 14 }).map((_, i) => {
        const x = rnd(i + 401) * 1080, y = 480 + rnd(i + 77) * 480;
        return <circle key={i} cx={x} cy={y + Math.sin(T * 0.05 + i) * 10} r={6 + rnd(i) * 10} fill={i % 2 ? '#ffd0e0' : '#bfe4ff'} opacity={0.18} />;
      })}
      <Pill x={540} y={510} text="ÚLTIMO CONSEJO DE MINISTROS ANTES DEL 29N" s={pop(f, ulT, 10) * ph1} bg="#ffffff" color={OUT} size={30} />
      {/* fase 1: calendario de 20 semanas */}
      <g opacity={ph1}>
        <g transform={`translate(540 740) scale(${pop(f, coT, 12)})`}>
          <rect x={-420} y={-170} width={840} height={340} rx={30} fill="#ffffff" stroke={OUT} strokeWidth={7} />
          <rect x={-420} y={-170} width={840} height={70} rx={30} fill="#ff7a59" stroke={OUT} strokeWidth={7} />
          <text x={-390} y={-120} fontFamily={HEAD} fontSize={40} fill="#ffffff">PERMISO POR NACIMIENTO</text>
          {Array.from({ length: 20 }).map((_, i) => {
            const on = i < weeks;
            const x = -380 + (i % 10) * 76, y = -80 + Math.floor(i / 10) * 86;
            return (
              <g key={i} transform={`translate(${x + 32} ${y + 34}) scale(${on ? 1 : 0.85})`}>
                <rect x={-32} y={-34} width={64} height={68} rx={12} fill={on ? '#4f7fc9' : '#e4e8f2'} stroke={OUT} strokeWidth={4} />
                <text x={0} y={12} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill={on ? '#ffffff' : '#9aa3b5'}>{i + 1}</text>
              </g>
            );
          })}
          <text x={0} y={150} textAnchor="middle" fontFamily={HEAD} fontSize={44} fill={OUT} opacity={pop(f, prT - 2, 10)}>POR CADA PROGENITOR</text>
        </g>
        <Stamp x={800} y={610} text={`${weeks} SEMANAS`} s={pop(f, veT, 9)} color="#c4001f" size={40} rot={6} />
      </g>
      {/* fase 2: duelo, transporte y crítica */}
      <g opacity={ph2}>
        <Card x={300} y={600} w={440} h={200} s={pop(f, duT - 4, 10)} bg="#ffffff">
          <text x={0} y={-40} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={28} fill="#5a6488">PERMISO POR DUELO</text>
          <text x={0} y={50} textAnchor="middle" fontFamily={HEAD} fontSize={92} fill={OUT}>{Math.round(lerp(f, [diT - 2, diT + 14], [0, 10]))} DÍAS</text>
        </Card>
        <Card x={780} y={600} w={440} h={200} s={pop(f, trT - 4, 10)} bg="#ffffff">
          {/* tren */}
          <g transform={`translate(${-110 + ((T * 2) % 40) - 20} -10)`}>
            <rect x={-80} y={-46} width={160} height={84} rx={20} fill="#e3122b" stroke={OUT} strokeWidth={5} />
            <rect x={-62} y={-32} width={50} height={30} rx={6} fill="#7fd6ff" stroke={OUT} strokeWidth={3} />
            <rect x={6} y={-32} width={50} height={30} rx={6} fill="#7fd6ff" stroke={OUT} strokeWidth={3} />
            <circle cx={-44} cy={44} r={12} fill={OUT} /><circle cx={44} cy={44} r={12} fill={OUT} />
          </g>
          <text x={90} y={-10} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill={OUT}>AYUDAS</text>
          <text x={90} y={30} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={24} fill="#5a6488">TRANSPORTE</text>
          <text x={0} y={84} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill="#1d8a3a" opacity={pop(f, mdT - 6, 10)}>PRORROGADAS EN 2027</text>
        </Card>
        <g transform={`translate(540 830) scale(${pop(f, opT - 2, 10)})`}>
          <rect x={-380} y={-60} width={760} height={120} rx={24} fill="#0b0f1c" stroke="#ffc400" strokeWidth={5} />
          <text x={0} y={-10} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={26} fill="#ffc400">LA OPOSICIÓN:</text>
          <text x={0} y={36} textAnchor="middle" fontFamily={HEAD} fontSize={44} fill="#ffffff" opacity={pop(f, ofT - 2, 10)}>«OFENSIVA DE ÚLTIMA HORA»</text>
        </g>
      </g>
    </svg>
  );
};

/* ===================== 24-11: BRUSELAS AVISA DE DÉFICIT EXCESIVO ===================== */
export const DeficitScene: React.FC<P> = ({ f, T, seg }) => {
  const brT = wordAt(seg, 'bruselas'), esT = wordAt(seg, 'espana'), exT = wordAt(seg, 'expediente'), deT = wordAt(seg, 'deficit');
  const coT = wordAt(seg, 'comisario'), gaT = wordAt(seg, 'gasto'), ceT = wordAt(seg, 'cero'), piT = wordAt(seg, 'pib');
  const ciT = wordAt(seg, 'cinco'), mlT = wordAt(seg, 'millones'), pmT = wordAt(seg, 'primavera');
  const ph1 = lerp(f, [coT - 8, coT], [1, 0], null);
  const ph2 = lerp(f, [coT - 6, coT + 2], [0, 1], null) * lerp(f, [pmT - 8, pmT], [1, 0], null);
  const ph3 = lerp(f, [pmT - 6, pmT + 2], [0, 1], null);
  const bar = lerp(f, [ceT - 4, ceT + 26], [0, 0.9]);
  const money = lerp(f, [ciT - 2, ciT + 30], [0, 5100]);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="df-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#020a2a" /><stop offset="0.55" stopColor="#0a2a7a" /><stop offset="1" stopColor="#010418" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#df-bg)" />
      <g opacity={0.12}>
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2 + T * 0.004;
          return <text key={i} x={540 + Math.cos(a) * 430} y={720 + Math.sin(a) * 330} textAnchor="middle" fontSize={60} fill="#ffcc00">★</text>;
        })}
      </g>
      {/* fase 1: Bruselas, España y el expediente */}
      <g opacity={ph1}>
        <g transform={`translate(270 650) scale(${pop(f, brT - 2, 11)})`}>
          <EUFlag x={-150} y={-100} w={300} h={200} spin={T * 0.01} />
          <text x={0} y={150} textAnchor="middle" fontFamily={HEAD} fontSize={46} fill="#ffffff">BRUSELAS</text>
        </g>
        <g transform={`translate(810 650) scale(${pop(f, esT - 2, 11)})`}>
          <SpainFlag x={-150} y={-100} w={300} h={200} />
          <text x={0} y={150} textAnchor="middle" fontFamily={HEAD} fontSize={46} fill="#ffffff">ESPAÑA</text>
        </g>
        {/* flecha de aviso */}
        <g opacity={pop(f, esT + 4, 10)}>
          <path d={`M440 650 L${440 + 180 * lerp(f, [esT + 4, esT + 16], [0, 1])} 650`} stroke="#ffcc00" strokeWidth={14} strokeLinecap="round" />
          <g transform={`translate(540 560) scale(${pop(f, esT + 8, 9)})`}>
            <path d="M0 -50 L56 46 L-56 46 Z" fill="#ffcc00" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
            <text x={0} y={36} textAnchor="middle" fontFamily={HEAD} fontSize={62} fill={OUT}>!</text>
          </g>
        </g>
        {/* carpeta de expediente */}
        <g transform={`translate(470 880) scale(${pop(f, exT - 2, 10)}) rotate(-3)`}>
          <path d="M-260 -60 L-100 -60 L-80 -80 L60 -80 L80 -60 L260 -60 L260 60 L-260 60 Z" fill="#e9c46a" stroke={OUT} strokeWidth={6} />
          <text x={0} y={22} textAnchor="middle" fontFamily={HEAD} fontSize={52} fill={OUT}>EXPEDIENTE</text>
        </g>
        <Stamp x={700} y={820} text="DÉFICIT EXCESIVO" s={pop(f, deT, 9)} color="#c4001f" size={40} rot={8} />
      </g>
      {/* fase 2: el desvío del gasto */}
      <g opacity={ph2}>
        <Card x={540} y={540} w={800} h={110} s={pop(f, coT - 4, 10)} bg="#ffffff">
          <EUFlag x={-380} y={-36} w={100} h={72} />
          <text x={50} y={-6} textAnchor="middle" fontFamily={HEAD} fontSize={44} fill={OUT}>VALDIS DOMBROVSKIS</text>
          <text x={50} y={34} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={22} fill="#5a6488">COMISARIO EUROPEO DE ECONOMÍA</text>
        </Card>
        <g transform="translate(540 735)" opacity={pop(f, gaT - 4, 10)}>
          <text x={-400} y={-70} fontFamily={BODY} fontWeight={900} fontSize={26} fill="#cfe0ff">DESVÍO DEL GASTO (% DEL PIB)</text>
          <rect x={-400} y={-40} width={800} height={80} rx={20} fill="#0b1640" stroke={OUT} strokeWidth={5} />
          <rect x={-394} y={-34} width={788 * (bar / 1.2)} height={68} rx={16} fill={bar > 0.6 ? '#ff3b4e' : '#ffcc00'} />
          {/* umbral 0,6 */}
          <path d={`M${-400 + 800 * (0.6 / 1.2)} -56 V56`} stroke="#ffffff" strokeWidth={6} strokeDasharray="10 8" />
          <text x={-400 + 800 * (0.6 / 1.2)} y={86} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={22} fill="#ffffff">LÍMITE 0,6</text>
          <text x={-394 + 788 * (bar / 1.2) - 14} y={18} textAnchor="end" fontFamily={HEAD} fontSize={48} fill="#ffffff" opacity={f >= ceT - 2 ? 1 : 0}>{bar.toFixed(1).replace('.', ',')}%</text>
        </g>
        <g transform={`translate(540 905) scale(${pop(f, ciT - 4, 10)})`}>
          <rect x={-330} y={-56} width={660} height={112} rx={24} fill="#0b0f1c" stroke="#ffcc00" strokeWidth={5} />
          <text x={0} y={22} textAnchor="middle" fontFamily={HEAD} fontSize={66} fill="#ffcc00">≈ {fmtCount(money)} M€</text>
        </g>
        <Pill x={880} y={640} text="PIB" s={pop(f, piT - 2, 10) * 0} bg="#ffffff" color={OUT} size={30} />
        <text x={0} y={0} opacity={0}>{mlT}</text>
      </g>
      {/* fase 3: decisión en primavera */}
      <g opacity={ph3}>
        <g transform={`translate(540 700) scale(${pop(f, pmT - 4, 11)})`}>
          <rect x={-300} y={-200} width={600} height={400} rx={30} fill="#ffffff" stroke={OUT} strokeWidth={7} />
          <rect x={-300} y={-200} width={600} height={90} rx={30} fill="#3fbf6a" stroke={OUT} strokeWidth={7} />
          <text x={0} y={-138} textAnchor="middle" fontFamily={HEAD} fontSize={50} fill="#ffffff">SE DECIDE EN</text>
          <text x={0} y={30} textAnchor="middle" fontFamily={HEAD} fontSize={110} fill={OUT}>PRIMAVERA</text>
          <text x={0} y={110} textAnchor="middle" fontFamily={HEAD} fontSize={70} fill="#3fbf6a">2027</text>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(${-240 + i * 120} 170) rotate(${Math.sin(T * 0.1 + i) * 8})`}>
              <circle r={22} fill={i % 2 ? '#ff7ab0' : '#ffd23f'} stroke={OUT} strokeWidth={4} />
              <circle r={8} fill="#ffffff" />
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
};

/* ===================== 24-11: BOMBARDEO RUSO EN ZAPORIYIA ===================== */
export const ZaporiyiaScene: React.FC<P> = ({ f, T, seg }) => {
  const ucT = wordAt(seg, 'ucrania'), boT = wordAt(seg, 'bombardeo'), zaT = wordAt(seg, 'zaporiyia'), maT = wordAt(seg, 'mata');
  const trT = wordAt(seg, 'treinta'), beT = wordAt(seg, 'bebe'), edT = wordAt(seg, 'edificio'), nuT = wordAt(seg, 'nueve');
  const paT = wordAt(seg, 'parcialmente'), sgT = wordAt(seg, 'sigueme');
  const flash = f > boT && f < boT + 14 ? 1 - (f - boT) / 14 : 0;
  const zoom = lerp(f, [edT - 6, edT + 16], [0, 1]);
  const bx = 540, by = 790;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="zp-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#05060c" /><stop offset="0.55" stopColor="#1a1626" /><stop offset="1" stopColor="#040408" />
        </linearGradient>
        <radialGradient id="zp-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ff7a1f" stopOpacity="0.5" /><stop offset="1" stopColor="#ff7a1f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#zp-bg)" />
      <Particles T={T} n={30} color="#ffb27a" seed={211} speed={-0.5} size={3} op={0.35} />
      {/* skyline */}
      <g transform={`translate(${bx} ${by}) scale(${1 + zoom * 0.25}) translate(${-bx} ${-by})`}>
        {[[60, 120, 260], [190, 90, 200], [300, 110, 300], [780, 120, 280], [910, 100, 220], [1010, 90, 260]].map(([x, w, h], i) => (
          <g key={i} opacity={0.75}>
            <rect x={x - w / 2} y={960 - h} width={w} height={h} fill="#232838" stroke={OUT} strokeWidth={4} />
            {Array.from({ length: Math.floor(h / 40) }).map((_, r) => (
              <g key={r}>{[0, 1].map((c) => <rect key={c} x={x - w / 2 + 16 + c * (w / 2)} y={960 - h + 16 + r * 40} width={w / 2 - 30} height={18} fill={rnd(i * 31 + r * 7 + c) > 0.6 ? '#ffd27a' : '#141822'} opacity={0.7} />)}</g>
            ))}
          </g>
        ))}
        {/* edificio de nueve plantas */}
        <g opacity={pop(f, 0, 12)}>
          <circle cx={bx} cy={by + 130} r={230} fill="url(#zp-glow)" opacity={0.6 + 0.2 * Math.sin(T * 0.3)} />
          <rect x={bx - 130} y={960 - 9 * 40} width={260} height={9 * 40} fill="#3a3f52" stroke={OUT} strokeWidth={6} />
          {Array.from({ length: 9 }).map((_, r) => {
            const lit = f >= nuT + (8 - r) * 2;
            return (
              <g key={r}>
                <path d={`M${bx - 130} ${960 - r * 40} H${bx + 130}`} stroke={lit ? '#ffcc00' : '#2a2f40'} strokeWidth={lit ? 4 : 3} />
                {[0, 1, 2, 3].map((c) => {
                  const broken = r === 0 && c < 3;
                  return <rect key={c} x={bx - 112 + c * 60} y={960 - r * 40 - 32} width={44} height={22} fill={broken ? '#0a0a0e' : rnd(r * 9 + c + 5) > 0.5 ? '#ffd27a' : '#1a1e2a'} stroke={OUT} strokeWidth={3} opacity={broken ? 1 : 0.8} />;
                })}
              </g>
            );
          })}
          {/* primera planta destruida */}
          <path d={`M${bx - 130} 960 L${bx - 130} 912 L${bx - 80} 924 L${bx - 40} 906 L${bx + 10} 928 L${bx + 50} 910 L${bx + 50} 960 Z`} fill="#0a0a0e" stroke="#ff7a1f" strokeWidth={4} opacity={pop(f, paT - 4, 10) > 0 ? 1 : 0.9} />
          <Flame x={bx - 80} y={958} s={0.6} T={T} />
          <Flame x={bx + 10} y={958} s={0.45} T={T + 5} />
          {[0, 1, 2, 3, 4].map((i) => {
            const g = (T * 0.7 + i * 20) % 100;
            return <circle key={i} cx={bx - 40 + Math.sin(g * 0.06 + i) * 50} cy={900 - g * 3.4} r={24 + g * 0.6} fill="#4a4e5c" opacity={0.5 * (1 - g / 100)} />;
          })}
        </g>
        <rect x={0} y={958} width={1080} height={10} fill="#0b0c12" />
      </g>
      {flash > 0 && <rect width={1080} height={1920} fill="#ffb27a" opacity={flash * 0.45} />}
      {/* rótulos */}
      <g transform={`translate(170 500) scale(${pop(f, ucT - 2, 10)})`}>
        <UkraineFlag x={-80} y={-36} w={110} h={72} />
        <text x={46} y={12} fontFamily={HEAD} fontSize={36} fill="#ffffff">UCRANIA</text>
      </g>
      <Pill x={790} y={500} text="ZAPORIYIA" s={pop(f, zaT, 10)} bg="#ffffff" color={OUT} size={40} />
      <g opacity={1 - lerp(f, [edT - 4, edT + 4], [0, 1], null)}>
        <Card x={210} y={700} w={300} h={160} s={pop(f, maT, 10)} bg="#ffffff">
          <text x={0} y={22} textAnchor="middle" fontFamily={HEAD} fontSize={80} fill="#c4001f">2</text>
          <text x={0} y={60} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={24} fill="#5a6488">MUERTOS</text>
        </Card>
        <Card x={870} y={700} w={300} h={160} s={pop(f, trT - 2, 10)} bg="#ffffff">
          <text x={0} y={22} textAnchor="middle" fontFamily={HEAD} fontSize={80} fill={OUT}>+30</text>
          <text x={0} y={60} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={24} fill="#5a6488">HERIDOS</text>
        </Card>
        <Pill x={540} y={592} text="ENTRE ELLOS UN BEBÉ" s={pop(f, beT - 4, 10)} bg="#ff8a1f" color={OUT} size={34} />
      </g>
      <Pill x={540} y={592} text="EDIFICIO DE 9 PLANTAS" s={pop(f, nuT - 2, 10) * (1 - pop(f, sgT, 9))} bg="#ffcc00" color={OUT} size={36} />
      <Pill x={540} y={592} text="SÍGUEME PARA MÁS" s={pop(f, sgT, 9)} bg="#ff2d55" size={40} />
    </svg>
  );
};

/* ===================== 25-11: TRUMP VUELVE A LOS ARANCELES Y CAE EL IBEX ===================== */
const BankIcon: React.FC<{ x: number; y: number; s: number; name: string; crack: number; drop: string }> = ({ x, y, s, name, crack, drop }) => (
  <g transform={`translate(${x} ${y + crack * 14}) scale(${s})`}>
    <path d="M-70 -40 L0 -80 L70 -40 Z" fill="#dfe6f2" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-66} y={-40} width={132} height={14} fill="#c5cede" stroke={OUT} strokeWidth={4} />
    {[-48, -16, 16, 48].map((cx) => <rect key={cx} x={cx - 8} y={-26} width={16} height={56} fill="#eef2f8" stroke={OUT} strokeWidth={3} />)}
    <rect x={-74} y={30} width={148} height={16} fill="#c5cede" stroke={OUT} strokeWidth={4} />
    {crack > 0 && <path d={`M-10 -78 L4 -50 L-8 -20 L10 10 L-4 44`} fill="none" stroke="#ff3b4e" strokeWidth={5} opacity={crack} />}
    <text x={0} y={84} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill="#ffffff">{name}</text>
    <text x={0} y={118} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill="#ff4d6a" opacity={crack}>{drop}</text>
  </g>
);
export const ArancelesScene: React.FC<P> = ({ f, T, seg }) => {
  const trT = wordAt(seg, 'trump'), arT = wordAt(seg, 'aranceles'), taT = wordAt(seg, 'tasas'), chT = wordAt(seg, 'china');
  const unT = wordAt(seg, 'union'), doT = wordAt(seg, 'doce'), ibT = wordAt(seg, 'ibex'), deT = wordAt(seg, 'desploma');
  const diT = wordAt(seg, 'dieciocho'), baT = wordAt(seg, 'banca'), naT = wordAt(seg, 'nasdaq'), cuT = wordAt(seg, 'cuatro');
  const ph1 = lerp(f, [ibT - 8, ibT], [1, 0], null);
  const ph2 = lerp(f, [ibT - 6, ibT + 2], [0, 1], null);
  const pts = lerp(f, [deT, diT + 40], [19015.8, 18635.8]);
  const chartP = lerp(f, [ibT, diT + 40], [0, 1]);
  const stampHit = (s: number) => (f > s && f < s + 10 ? Math.sin((f - s) * 2) * 6 : 0);
  // datos de la gráfica (cierres reales de la semana y caída del 25-11)
  const series = [19186, 18873, 19181, 19016, 18636];
  const cx0 = 150, cw = 520, cy0 = 610, chh = 190, mn = 18550, mx = 19250;
  const pt = (i: number, v: number) => [cx0 + (i / (series.length - 1)) * cw, cy0 + chh - ((v - mn) / (mx - mn)) * chh];
  const nShown = chartP * (series.length - 1);
  let d = '';
  for (let i = 0; i <= Math.floor(nShown); i++) { const [x, y] = pt(i, series[i]); d += `${i ? ' L' : 'M'}${x} ${y}`; }
  const k = Math.floor(nShown), fr = nShown - k;
  let tip = pt(k, series[k]);
  if (k < series.length - 1) { const a = pt(k, series[k]), b = pt(k + 1, series[k + 1]); tip = [a[0] + (b[0] - a[0]) * fr, a[1] + (b[1] - a[1]) * fr]; d += ` L${tip[0]} ${tip[1]}`; }
  const minis = ['SINGAPUR', 'SUIZA', 'INDONESIA', 'MALASIA', 'CAMBOYA', 'TAILANDIA', 'COREA', 'VIETNAM', 'TAIWÁN', 'BANGLADÉS', 'JAPÓN', 'INDIA'];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="ar-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14060a" /><stop offset="0.5" stopColor="#3a0f1c" /><stop offset="1" stopColor="#07030a" />
        </linearGradient>
        <linearGradient id="ar-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff3b4e" stopOpacity="0.45" /><stop offset="1" stopColor="#ff3b4e" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ar-bg)" />
      {/* cinta de cotizaciones */}
      <g opacity={0.25}>
        {Array.from({ length: 3 }).map((_, r) => (
          <text key={r} x={-((T * (2 + r)) % 600)} y={500 + r * 230} fontFamily={HEAD} fontSize={36} fill={r === 1 ? '#ff4d6a' : '#ffffff'} letterSpacing={4}>
            {'IBEX ▼ 2,00%   SAN ▼ 3,96%   CABK ▼ 4,19%   NDX ▼ 4%   NVDA ▼ 9%   BRENT ▲ 93$   '.repeat(4)}
          </text>
        ))}
      </g>
      {/* fase 1: el muro de aranceles */}
      <g opacity={ph1}>
        <g transform={`translate(540 560) scale(${pop(f, trT - 2, 11)})`}>
          <rect x={-330} y={-62} width={660} height={124} rx={24} fill="#ffffff" stroke={OUT} strokeWidth={6} />
          <USFlag x={-306} y={-40} w={120} h={80} />
          <text x={60} y={-4} textAnchor="middle" fontFamily={HEAD} fontSize={46} fill={OUT}>CASA BLANCA</text>
          <text x={60} y={36} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={22} fill="#5a6488">OFICINA DE COMERCIO (USTR)</text>
        </g>
        {/* muro de ladrillos "ARANCELES" que sube */}
        <g transform={`translate(540 ${700 + (1 - pop(f, arT - 2, 14)) * 80})`} opacity={pop(f, arT - 2, 14)}>
          {Array.from({ length: 3 }).map((_, r) => Array.from({ length: 7 }).map((__, c) => (
            <rect key={`${r}-${c}`} x={-420 + c * 120 + (r % 2) * 60 - 30} y={-40 + r * 34} width={112} height={30} rx={4} fill={r === 1 ? '#c4001f' : '#a3172b'} stroke={OUT} strokeWidth={3} />
          )))}
          <text x={0} y={36} textAnchor="middle" fontFamily={HEAD} fontSize={52} fill="#ffffff" stroke={OUT} strokeWidth={5} paintOrder="stroke" letterSpacing={8}>ARANCELES</text>
        </g>
        {/* destinatarios */}
        <g transform={`translate(${250 + stampHit(chT)} 860) scale(${pop(f, chT - 2, 10)})`}>
          <ChinaFlag x={-90} y={-58} w={180} h={116} />
          <Stamp x={30} y={30} text="TASA" s={pop(f, chT + 4, 8)} color="#ffc400" size={36} rot={-12} />
        </g>
        <g transform={`translate(${540 + stampHit(unT)} 860) scale(${pop(f, unT - 2, 10)})`}>
          <EUFlag x={-90} y={-58} w={180} h={116} spin={T * 0.01} />
          <Stamp x={30} y={30} text="TASA" s={pop(f, unT + 4, 8)} color="#ffc400" size={36} rot={10} />
        </g>
        <g transform={`translate(830 860) scale(${pop(f, doT - 2, 10)})`}>
          <rect x={-110} y={-70} width={220} height={140} rx={18} fill="#0b0f1c" stroke="#ffc400" strokeWidth={5} />
          {minis.map((m, i) => (
            <circle key={m} cx={-80 + (i % 6) * 32} cy={-40 + Math.floor(i / 6) * 30} r={11} fill={f >= doT + i * 2 ? '#ffc400' : '#3a4058'} />
          ))}
          <text x={0} y={46} textAnchor="middle" fontFamily={HEAD} fontSize={44} fill="#ffffff">+12</text>
        </g>
        <Pill x={540} y={950} text="CHINA, LA UE Y 12 ECONOMÍAS MÁS" s={pop(f, doT + 8, 10)} bg="#ffc400" color={OUT} size={30} />
      </g>
      {/* fase 2: el Ibex se desploma */}
      <g opacity={ph2}>
        <g>
          <rect x={110} y={500} width={600} height={360} rx={26} fill="#0b0f1c" stroke="#ffffff" strokeOpacity={0.2} strokeWidth={4} opacity={pop(f, ibT - 4, 10)} />
          <text x={140} y={555} fontFamily={HEAD} fontSize={44} fill="#ffffff" opacity={pop(f, ibT - 4, 10)}>IBEX 35</text>
          <text x={680} y={555} textAnchor="end" fontFamily={HEAD} fontSize={44} fill="#ff4d6a" opacity={pop(f, deT, 9)}>▼ 2,00%</text>
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${cx0} ${cy0 + i * (chh / 3)} H${cx0 + cw}`} stroke="#ffffff" strokeOpacity={0.08} strokeWidth={2} />)}
          {d && <path d={`${d} L${tip[0]} ${cy0 + chh} L${cx0} ${cy0 + chh} Z`} fill="url(#ar-area)" />}
          {d && <path d={d} fill="none" stroke="#ff3b4e" strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" />}
          {d && <circle cx={tip[0]} cy={tip[1]} r={12 + 3 * Math.sin(T * 0.4)} fill="#ff3b4e" stroke="#ffffff" strokeWidth={4} />}
          {['19N', '20N', '23N', '24N', '25N'].map((l, i) => <text key={l} x={pt(i, mn)[0]} y={cy0 + chh + 34} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={20} fill="#8a93ad">{l}</text>)}
        </g>
        <g transform={`translate(410 920) scale(${pop(f, diT - 2, 10)})`}>
          <rect x={-300} y={-44} width={600} height={88} rx={22} fill="#ffffff" stroke={OUT} strokeWidth={6} />
          <text x={0} y={22} textAnchor="middle" fontFamily={HEAD} fontSize={64} fill="#c4001f">{fmtCount(pts)} PTS</text>
        </g>
        <BankIcon x={880} y={590} s={pop(f, baT - 4, 10) * 0.85} name="CAIXABANK" crack={lerp(f, [baT, baT + 8], [0, 1])} drop="▼ 4,19%" />
        <BankIcon x={880} y={760} s={pop(f, baT, 10) * 0.85} name="SANTANDER" crack={lerp(f, [baT + 4, baT + 12], [0, 1])} drop="▼ 3,96%" />
        <g transform={`translate(880 ${920 + Math.sin(T * 0.2) * 3}) scale(${pop(f, naT - 2, 9)}) rotate(-4)`}>
          <rect x={-150} y={-40} width={300} height={80} rx={40} fill="#1e5bd8" stroke={OUT} strokeWidth={6} />
          <USFlag x={-130} y={-22} w={60} h={44} />
          <text x={34} y={16} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill="#ffffff">NASDAQ {f >= cuT ? '−4%' : ''}</text>
        </g>
      </g>
    </svg>
  );
};

/* ===================== 25-11: EXPLOSIÓN DE UN CAMIÓN CISTERNA EN EL CAIRO ===================== */
export const EgyptFlag: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g>
    <rect x={x} y={y} width={w} height={h / 3} fill="#ce1126" />
    <rect x={x} y={y + h / 3} width={w} height={h / 3} fill="#ffffff" />
    <rect x={x} y={y + (2 * h) / 3} width={w} height={h / 3} fill="#000000" />
    <path d={`M${x + w / 2} ${y + h * 0.38} l${w * 0.05} ${h * 0.06} l${-w * 0.02} ${h * 0.1} h${-w * 0.06} l${-w * 0.02} ${-h * 0.1} Z`} fill="#c09300" />
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={OUT} strokeWidth={5} />
  </g>
);
const CarBurnt: React.FC<{ x: number; y: number; s: number; T: number; burn: number; c: string; i: number }> = ({ x, y, s, T, burn, c, i }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60 0 L-50 -26 Q -40 -44 -14 -46 L22 -46 Q 44 -44 52 -26 L62 0 Z" fill={burn > 0.5 ? '#2a2a30' : c} stroke={OUT} strokeWidth={4} />
    <rect x={-66} y={-4} width={132} height={22} rx={8} fill={burn > 0.5 ? '#1c1c22' : c} stroke={OUT} strokeWidth={4} />
    <path d="M-36 -26 L-28 -40 L-2 -40 L-2 -26 Z M6 -26 L6 -40 L28 -40 L38 -26 Z" fill={burn > 0.5 ? '#ff8a1f' : '#7fd6ff'} opacity={0.8} />
    <circle cx={-38} cy={20} r={12} fill={OUT} /><circle cx={38} cy={20} r={12} fill={OUT} />
    {burn > 0 && <Flame x={0} y={-30} s={0.42 * burn} T={T + i * 9} />}
  </g>
);
export const CairoScene: React.FC<P> = ({ f, T, seg }) => {
  const egT = wordAt(seg, 'egipto'), caT = wordAt(seg, 'camion'), coT = wordAt(seg, 'control'), chT = wordAt(seg, 'choca');
  const exT = wordAt(seg, 'explota'), kT = wordAt(seg, 'cairo'), muT = wordAt(seg, 'mueren'), trT = wordAt(seg, 'treinta');
  const heT = wordAt(seg, 'heridos'), llT = wordAt(seg, 'llamas'), veT = wordAt(seg, 'vehiculos');
  const truckX = lerp(f, [caT - 6, chT + 4], [-260, 610]);
  const wobble = f > coT && f < chT + 4 ? Math.sin(f * 0.9) * 10 : 0;
  const crash = f > chT + 4 && f < chT + 14 ? Math.sin(f * 4) * 8 : 0;
  const boom = f > exT && f < exT + 30 ? (f - exT) / 30 : 0;
  const fire = lerp(f, [exT, exT + 20], [0, 1]);
  const spread = lerp(f, [llT - 6, veT + 10], [0, 1]);
  const ph2 = lerp(f, [muT - 6, muT + 2], [0, 1], null);
  const cars = [[150, '#e8ecf4'], [260, '#ffd23f'], [370, '#1e5bd8'], [820, '#ffffff'], [930, '#c4001f'], [1040, '#3fbf6a']] as const;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="ca-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a0612" /><stop offset="0.5" stopColor="#2a1420" /><stop offset="1" stopColor="#060408" />
        </linearGradient>
        <radialGradient id="ca-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ff9a2a" stopOpacity="0.7" /><stop offset="1" stopColor="#ff9a2a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ca-bg)" />
      {/* skyline de El Cairo con minaretes y pirámides lejanas */}
      <g opacity={0.55}>
        <path d="M720 700 L820 600 L920 700 Z M860 700 L930 630 L1000 700 Z" fill="#3a2a2a" />
        {[[60, 90, 150], [160, 70, 110], [240, 110, 170], [380, 80, 130], [470, 120, 190], [600, 90, 140]].map(([x, w, h], i) => (
          <g key={i}>
            <rect x={x} y={700 - h} width={w} height={h} fill="#1e1620" />
            {Array.from({ length: 4 }).map((_, r) => <rect key={r} x={x + 14} y={700 - h + 20 + r * 34} width={w - 28} height={10} fill={rnd(i * 5 + r) > 0.5 ? '#ffc27a' : '#2a2030'} opacity={0.6} />)}
          </g>
        ))}
        <rect x={340} y={480} width={14} height={220} fill="#1e1620" /><path d="M334 480 L347 450 L360 480 Z" fill="#1e1620" />
        <path d="M290 560 Q 330 500 370 560 Z" fill="#1e1620" />
      </g>
      {/* paso elevado / carretera de circunvalación */}
      <rect x={0} y={700} width={1080} height={26} fill="#4a4a56" stroke={OUT} strokeWidth={4} />
      {[80, 360, 640, 920].map((x) => <rect key={x} x={x} y={726} width={40} height={60} fill="#3a3a46" stroke={OUT} strokeWidth={3} />)}
      <path d="M0 786 L1080 786 L1080 900 L0 900 Z" fill="#26262e" stroke={OUT} strokeWidth={4} />
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={((i * 110 - T * 4) % 1320 + 1320) % 1320 - 120} y={840} width={60} height={8} fill="#ffd23f" opacity={f < chT ? 0.7 : 0.25} />)}
      {/* barrera de hormigón */}
      <path d="M640 790 L760 790 L770 880 L630 880 Z" fill="#b8b8c0" stroke={OUT} strokeWidth={5} />
      <path d="M650 820 L760 820" stroke="#ffd23f" strokeWidth={8} strokeDasharray="20 14" />
      {/* coches que acaban calcinados */}
      {cars.map(([x, c], i) => (
        <CarBurnt key={i} x={x - (x > 600 ? 0 : 0)} y={870} s={0.9 * pop(f, egT + i * 2, 10)} T={T} burn={i < 3 ? spread * (i === 2 ? 1 : 0.9) : fire * (i === 3 ? 1 : spread)} c={c} i={i} />
      ))}
      {/* camión cisterna */}
      {f < exT + 10 && (
        <g transform={`translate(${Math.min(truckX, 560) + crash} ${850 + wobble * 0.3}) rotate(${wobble * 0.4})`} opacity={1 - lerp(f, [exT, exT + 10], [0, 1])}>
          <rect x={-200} y={-74} width={240} height={80} rx={38} fill="#e8ecf4" stroke={OUT} strokeWidth={5} />
          <path d="M-190 -34 H30" stroke="#ff8a1f" strokeWidth={10} />
          <path d="M40 -74 L100 -74 L124 -30 L124 6 L40 6 Z" fill="#ff3b4e" stroke={OUT} strokeWidth={5} />
          <path d="M60 -64 L94 -64 L110 -36 L60 -36 Z" fill="#7fd6ff" stroke={OUT} strokeWidth={3} />
          {[-160, -60, 90].map((cx) => <circle key={cx} cx={cx} cy={14} r={20} fill={OUT} />)}
        </g>
      )}
      {/* explosión e incendio */}
      {fire > 0 && <circle cx={640} cy={800} r={300} fill="url(#ca-glow)" opacity={0.7 + 0.2 * Math.sin(T * 0.4)} />}
      {fire > 0 && [560, 640, 720].map((x, i) => <Flame key={x} x={x} y={880} s={(0.9 + i * 0.1) * fire} T={T + i * 6} />)}
      {fire > 0 && [0, 1, 2, 3, 4, 5].map((i) => {
        const g = (T * 0.8 + i * 18) % 110;
        return <circle key={i} cx={640 + Math.sin(g * 0.05 + i) * 80} cy={720 - g * 2.2} r={30 + g * 0.7} fill="#3a3640" opacity={0.55 * (1 - g / 110)} />;
      })}
      {boom > 0 && <circle cx={640} cy={830} r={60 + boom * 520} fill="none" stroke="#ffd23f" strokeWidth={30 * (1 - boom)} opacity={1 - boom} />}
      {boom > 0 && <rect width={1080} height={1920} fill="#ffb060" opacity={(1 - boom) * 0.5} />}
      {/* rótulos */}
      <g transform={`translate(220 520) scale(${pop(f, egT - 2, 10)})`}>
        <EgyptFlag x={-110} y={-40} w={120} h={80} />
        <text x={30} y={14} fontFamily={HEAD} fontSize={40} fill="#ffffff">EGIPTO</text>
      </g>
      <Pill x={800} y={520} text="EL CAIRO" s={pop(f, kT - 2, 10)} bg="#ffffff" color={OUT} size={38} />
      <Pill x={540} y={620} text="CAMIÓN CISTERNA" s={pop(f, caT, 10) * (1 - ph2)} bg="#ff8a1f" color={OUT} size={34} />
      <g opacity={ph2}>
        <Card x={190} y={630} w={320} h={170} s={pop(f, trT - 2, 10)} bg="#ffffff">
          <text x={0} y={18} textAnchor="middle" fontFamily={HEAD} fontSize={84} fill="#c4001f">30+</text>
          <text x={0} y={60} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={24} fill="#5a6488">MUERTOS</text>
        </Card>
        <Card x={540} y={630} w={320} h={170} s={pop(f, heT - 2, 10)} bg="#ffffff">
          <text x={0} y={18} textAnchor="middle" fontFamily={HEAD} fontSize={84} fill={OUT}>20+</text>
          <text x={0} y={60} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={24} fill="#5a6488">HERIDOS</text>
        </Card>
        <Card x={890} y={630} w={320} h={170} s={pop(f, veT - 2, 10)} bg="#ffffff">
          <text x={0} y={18} textAnchor="middle" fontFamily={HEAD} fontSize={84} fill="#ff8a1f">20+</text>
          <text x={0} y={60} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={22} fill="#5a6488">VEHÍCULOS QUEMADOS</text>
        </Card>
      </g>
    </svg>
  );
};

/* ===================== 25-11: PUIGDEMONT ANUNCIA SU REGRESO EL 12 DE DICIEMBRE ===================== */
const Plane: React.FC<{ x: number; y: number; a: number; s: number }> = ({ x, y, a, s }) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <path d="M-60 0 Q -60 -12 -40 -12 L50 -10 Q 70 -6 70 0 Q 70 6 50 10 L-40 12 Q -60 12 -60 0 Z" fill="#ffffff" stroke={OUT} strokeWidth={4} />
    <path d="M-6 -10 L-30 -54 L-12 -54 L22 -10 Z M-6 10 L-30 54 L-12 54 L22 10 Z" fill="#dfe6f2" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-50 -10 L-62 -32 L-50 -32 L-36 -10 Z" fill="#ff3b4e" stroke={OUT} strokeWidth={3} />
    {[0, 1, 2, 3].map((i) => <circle key={i} cx={-20 + i * 16} cy={-3} r={3} fill="#1e5bd8" />)}
  </g>
);
export const PuigdemontScene: React.FC<P> = ({ f, T, seg }) => {
  const puT = wordAt(seg, 'puigdemont'), feT = wordAt(seg, 'fecha'), doT = wordAt(seg, 'doce'), diT = wordAt(seg, 'diciembre');
  const voT = wordAt(seg, 'volara'), brT = wordAt(seg, 'bruselas'), baT = wordAt(seg, 'barcelona'), paT = wordAt(seg, 'parlament');
  const nuT = wordAt(seg, 'nueve'), peT = wordAt(seg, 'permiso'), suT = wordAt(seg, 'supremo'), amT = wordAt(seg, 'amnistia');
  const ph1 = lerp(f, [peT - 8, peT], [1, 0], null);
  const ph2 = lerp(f, [peT - 6, peT + 2], [0, 1], null);
  // ruta Bruselas (arriba derecha) -> Barcelona (abajo izquierda)
  const B = [800, 575], C = [300, 840], Q = [760, 800];
  const fp = lerp(f, [voT - 4, paT + 4], [0, 1]);
  const bez = (t: number) => [(1 - t) ** 2 * B[0] + 2 * (1 - t) * t * Q[0] + t * t * C[0], (1 - t) ** 2 * B[1] + 2 * (1 - t) * t * Q[1] + t * t * C[1]];
  const [px, py] = bez(fp);
  const [nx, ny] = bez(Math.min(1, fp + 0.02));
  const ang = (Math.atan2(ny - py, nx - px) * 180) / Math.PI;
  const trail = Array.from({ length: 30 }).map((_, i) => bez((fp * i) / 29));
  const years = Math.round(lerp(f, [nuT - 2, nuT + 18], [0, 9]));
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="pg-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#061a3a" /><stop offset="0.55" stopColor="#1d4f8a" /><stop offset="1" stopColor="#030c1e" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#pg-bg)" />
      {/* nubes */}
      {[0, 1, 2, 3].map((i) => {
        const x = ((i * 330 - T * (0.8 + i * 0.2)) % 1400 + 1400) % 1400 - 200;
        return <g key={i} opacity={0.18} transform={`translate(${x} ${560 + i * 110})`}><ellipse rx={110} ry={30} fill="#ffffff" /><ellipse cx={50} cy={-20} rx={60} ry={30} fill="#ffffff" /></g>;
      })}
      {/* fase 1: el viaje */}
      <g opacity={ph1}>
        {/* mapa simplificado: costa y Pirineos */}
        <path d="M120 960 Q 200 880 260 870 Q 330 860 380 820 Q 420 780 470 770 Q 540 760 600 700 Q 650 640 700 600 L1080 470 L1080 960 Z" fill="#1d3a2c" opacity={0.45 * pop(f, 0, 14)} stroke="#3dffa0" strokeOpacity={0.35} strokeWidth={3} />
        <path d="M330 790 L360 760 L390 790 L420 750 L450 790" fill="none" stroke="#e8ecf4" strokeOpacity={0.4} strokeWidth={5} />
        <path d={trail.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ')} fill="none" stroke="#ffd23f" strokeWidth={6} strokeDasharray="14 12" opacity={fp > 0 ? 1 : 0} />
        <g transform={`translate(${B[0]} ${B[1]}) scale(${pop(f, brT - 4, 10)})`}>
          <circle r={18 + 4 * Math.sin(T * 0.3)} fill="#ffd23f" stroke={OUT} strokeWidth={4} />
          <rect x={30} y={-26} width={210} height={52} rx={26} fill="#ffffff" stroke={OUT} strokeWidth={4} />
          <text x={135} y={12} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill={OUT}>BRUSELAS</text>
        </g>
        <g transform={`translate(${C[0]} ${C[1]}) scale(${pop(f, baT - 2, 10)})`}>
          <circle r={18 + 4 * Math.sin(T * 0.3 + 1)} fill="#ff3b4e" stroke={OUT} strokeWidth={4} />
          <rect x={-120} y={30} width={240} height={52} rx={26} fill="#ffffff" stroke={OUT} strokeWidth={4} />
          <text x={0} y={68} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill={OUT}>BARCELONA</text>
        </g>
        {fp > 0 && <Plane x={px} y={py - 10} a={ang} s={1.1 * (1 - lerp(f, [paT + 4, paT + 14], [0, 1]))} />}
        {/* calendario 12 de diciembre */}
        <g transform={`translate(250 600) scale(${pop(f, doT - 2, 10)}) rotate(-5)`}>
          <rect x={-120} y={-100} width={240} height={200} rx={22} fill="#ffffff" stroke={OUT} strokeWidth={6} />
          <rect x={-120} y={-100} width={240} height={56} rx={22} fill="#ff3b4e" stroke={OUT} strokeWidth={6} />
          <text x={0} y={-60} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill="#ffffff" opacity={f >= diT - 2 ? 1 : 0}>DICIEMBRE</text>
          <text x={0} y={70} textAnchor="middle" fontFamily={HEAD} fontSize={110} fill={OUT}>12</text>
          {[-90, 90].map((x) => <rect key={x} x={x - 8} y={-118} width={16} height={36} rx={6} fill="#5a6488" stroke={OUT} strokeWidth={3} />)}
        </g>
        {/* Parlament */}
        <g transform={`translate(570 860) scale(${pop(f, paT - 2, 10)})`}>
          <path d="M-120 -50 L0 -96 L120 -50 Z" fill="#e9c46a" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
          <rect x={-120} y={-50} width={240} height={90} fill="#f4e4b8" stroke={OUT} strokeWidth={5} />
          {[-90, -54, -18, 18, 54, 90].map((cx) => <rect key={cx} x={cx - 8} y={-40} width={16} height={70} fill="#ffffff" stroke={OUT} strokeWidth={3} />)}
          <rect x={-20} y={-150} width={4} height={56} fill={OUT} />
          <g transform={`translate(-16 -150) skewY(${Math.sin(T * 0.2) * 6})`}>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <rect key={i} x={0} y={i * 4} width={56} height={4} fill={i % 2 ? '#d52b1e' : '#fcdd09'} />)}
          </g>
          <text x={0} y={78} textAnchor="middle" fontFamily={HEAD} fontSize={36} fill="#ffffff" stroke={OUT} strokeWidth={4} paintOrder="stroke">PARLAMENT</text>
        </g>
        <g transform={`translate(870 870) scale(${pop(f, nuT - 2, 10)})`}>
          <rect x={-150} y={-56} width={300} height={112} rx={22} fill="#0b0f1c" stroke="#ffd23f" strokeWidth={5} />
          <text x={0} y={-4} textAnchor="middle" fontFamily={HEAD} fontSize={56} fill="#ffd23f">+{years} AÑOS</text>
          <text x={0} y={36} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={22} fill="#cfe0ff">FUERA DE ESPAÑA</text>
        </g>
      </g>
      {/* fase 2: frase y amnistía */}
      <g opacity={ph2}>
        <g transform={`translate(540 640) scale(${pop(f, peT - 4, 11)})`}>
          <path d="M-420 -110 H420 Q 450 -110 450 -80 V70 Q 450 100 420 100 H-120 L-170 150 L-166 100 H-420 Q -450 100 -450 70 V-80 Q -450 -110 -420 -110 Z" fill="#ffffff" stroke={OUT} strokeWidth={7} />
          <text x={0} y={-30} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={28} fill="#5a6488">PUIGDEMONT:</text>
          <text x={0} y={40} textAnchor="middle" fontFamily={HEAD} fontSize={56} fill={OUT}>«SIN PEDIR PERMISO NI PERDÓN»</text>
        </g>
        <g transform={`translate(540 880) scale(${pop(f, suT - 2, 10)})`}>
          <rect x={-380} y={-60} width={760} height={120} rx={24} fill="#0b0f1c" stroke="#e9c46a" strokeWidth={5} />
          <g transform="translate(-310 0)">
            <path d="M-40 -30 L0 -50 L40 -30 Z" fill="#e9c46a" stroke={OUT} strokeWidth={3} />
            {[-28, -10, 8, 26].map((cx) => <rect key={cx} x={cx - 4} y={-28} width={8} height={48} fill="#e9c46a" />)}
            <rect x={-44} y={20} width={88} height={10} fill="#e9c46a" />
          </g>
          <text x={40} y={-8} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill="#ffffff">EL SUPREMO</text>
          <text x={40} y={34} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={26} fill="#e9c46a" opacity={pop(f, amT - 2, 10)}>LE APLICÓ LA AMNISTÍA EL LUNES</text>
        </g>
      </g>
      <Pill x={540} y={500} text="PONE FECHA A SU REGRESO" s={pop(f, feT - 2, 10) * ph1} bg="#ffffff" color={OUT} size={30} />
    </svg>
  );
};

/* ===================== 25-11: MÁS PETROLEROS EN LLAMAS EN ORMUZ ===================== */
export const PetrolerosScene: React.FC<P> = ({ f, T, seg }) => {
  const orT = wordAt(seg, 'ormuz'), guT = wordAt(seg, 'guardia'), doT = wordAt(seg, 'dos'), peT = wordAt(seg, 'petroleros');
  const miT = wordAt(seg, 'minas'), arT = wordAt(seg, 'arden'), veT = wordAt(seg, 'verificar'), brT = wordAt(seg, 'brent');
  const noT = wordAt(seg, 'noventa'), sgT = wordAt(seg, 'sigueme');
  const burn = lerp(f, [miT, arT + 8], [0, 1]);
  const lens = lerp(f, [brT - 8, brT], [1, 0.0], null);
  const price = lerp(f, [noT - 4, noT + 22], [90, 93.1]);
  const boom = (s: number) => (f > s && f < s + 24 ? (f - s) / 24 : 0);
  const sweep = (T * 1.5) % 360;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="pt-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a0a10" /><stop offset="0.35" stopColor="#5a2a1a" /><stop offset="0.5" stopColor="#0a1a2c" /><stop offset="1" stopColor="#02060c" />
        </linearGradient>
        <radialGradient id="pt-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ff8a1f" stopOpacity="0.6" /><stop offset="1" stopColor="#ff8a1f" stopOpacity="0" />
        </radialGradient>
        <clipPath id="pt-lens"><circle cx={540} cy={715} r={250} /></clipPath>
      </defs>
      <rect width={1080} height={1920} fill="url(#pt-bg)" />
      {/* vista por prismáticos: atardecer en el estrecho */}
      <g opacity={lens}>
        <g clipPath="url(#pt-lens)">
          <rect x={290} y={465} width={500} height={250} fill="#c4552a" />
          <circle cx={680} cy={690} r={60} fill="#ffcf6a" opacity={0.85} />
          <rect x={290} y={700} width={500} height={270} fill="#0d2238" />
          <path d="M290 700 Q 420 680 520 700 Q 600 690 790 704 L790 690 L290 690 Z" fill="#3a2a1a" />
          {Array.from({ length: 7 }).map((_, i) => {
            const y = 730 + i * 30;
            let d = `M280 ${y}`;
            for (let x = 280; x <= 800; x += 30) d += ` L${x} ${y + Math.sin(x * 0.02 + T * 0.08 + i) * 4}`;
            return <path key={i} d={d} fill="none" stroke="#ffcf6a" strokeOpacity={0.12} strokeWidth={3} />;
          })}
          {[0, 1].map((i) => {
            const x = i ? 640 : 430, y = i ? 790 : 740, b = boom(miT + i * 6);
            return (
              <g key={i}>
                {burn > 0 && <circle cx={x} cy={y - 30} r={150} fill="url(#pt-glow)" opacity={burn} />}
                <Tanker x={x + (b > 0 ? Math.sin(f * 4) * 5 : 0)} y={y} s={(i ? 0.75 : 0.6) * pop(f, peT - 4 + i * 4, 12)} burn={burn} T={T + i * 13} flip={i === 1} />
                {b > 0 && <circle cx={x} cy={y} r={30 + b * 170} fill="none" stroke="#ffd23f" strokeWidth={12 * (1 - b)} opacity={1 - b} />}
              </g>
            );
          })}
          {[[340, 860], [520, 900], [720, 880]].map(([x, y], i) => <Mine key={i} x={x} y={y} s={0.7 * pop(f, miT - 6 + i * 2, 10)} T={T} />)}
          {/* barrido de radar */}
          <path d={`M540 715 L${540 + Math.cos((sweep * Math.PI) / 180) * 260} ${715 + Math.sin((sweep * Math.PI) / 180) * 260}`} stroke="#3dffa0" strokeOpacity={0.25} strokeWidth={4} />
        </g>
        <circle cx={540} cy={715} r={250} fill="none" stroke="#0b0f1c" strokeWidth={22} />
        <circle cx={540} cy={715} r={262} fill="none" stroke="#3a4058" strokeWidth={6} />
        <path d="M540 480 V520 M540 910 V950 M305 715 H345 M735 715 H775" stroke="#3dffa0" strokeOpacity={0.6} strokeWidth={4} />
        <Pill x={540} y={500} text="ESTRECHO DE ORMUZ" s={pop(f, orT - 2, 10)} bg="#ffffff" color={OUT} size={32} />
        {/* comunicado de la Guardia Revolucionaria */}
        <g transform={`translate(175 640) scale(${pop(f, guT - 2, 10)})`}>
          <rect x={-150} y={-90} width={300} height={180} rx={20} fill="#0b1220" stroke="#3dffa0" strokeWidth={4} />
          <IranFlag x={-60} y={-74} w={120} h={74} />
          <text x={0} y={34} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill="#ffffff">GUARDIA</text>
          <text x={0} y={68} textAnchor="middle" fontFamily={HEAD} fontSize={26} fill="#3dffa0">REVOLUCIONARIA</text>
        </g>
        <g transform={`translate(905 640) scale(${pop(f, doT - 2, 10)})`}>
          <rect x={-140} y={-90} width={280} height={180} rx={20} fill="#ffffff" stroke={OUT} strokeWidth={5} />
          <text x={0} y={20} textAnchor="middle" fontFamily={HEAD} fontSize={96} fill="#c4001f">2</text>
          <text x={0} y={64} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={24} fill="#5a6488">PETROLEROS MÁS</text>
        </g>
        <Pill x={540} y={950} text="ARDEN TRAS CHOCAR CON MINAS" s={pop(f, arT - 2, 10)} bg="#ff8a1f" color={OUT} size={32} />
        <Stamp x={540} y={715} text="SIN VERIFICAR" s={pop(f, veT - 2, 9)} color="#ffc400" size={54} rot={-10} />
      </g>
      {/* fase 2: el Brent sube */}
      <g opacity={1 - lens}>
        <g transform={`translate(330 730) scale(${pop(f, brT - 4, 11)})`}>
          <Barrel x={0} y={0} s={2.2} />
        </g>
        <g transform={`translate(720 640) scale(${pop(f, brT - 2, 10)})`}>
          <rect x={-250} y={-110} width={500} height={220} rx={26} fill="#0b0f1c" stroke="#3fbf6a" strokeWidth={6} />
          <text x={0} y={-50} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={30} fill="#cfe0ff">PETRÓLEO BRENT</text>
          <text x={0} y={60} textAnchor="middle" fontFamily={HEAD} fontSize={110} fill="#3fbf6a">{price.toFixed(1).replace('.', ',')} $</text>
        </g>
        <g transform={`translate(720 830) scale(${pop(f, noT + 10, 10)})`}>
          <path d="M-60 30 L0 -40 L60 30 Z" fill="#3fbf6a" stroke={OUT} strokeWidth={5} />
          <text x={100} y={22} fontFamily={HEAD} fontSize={44} fill="#ffffff">+2%</text>
        </g>
        <Pill x={540} y={950} text="SÍGUEME PARA MÁS" s={pop(f, sgT, 9)} bg="#ff2d55" size={40} />
      </g>
    </svg>
  );
};

const fmtThousands = (v: number) => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
/* ===================== 26-11: HERNÁNDEZ DE COS, PRESIDENTE DEL BCE ===================== */
const Eurotower: React.FC<{ x: number; y: number; s: number; T: number }> = ({ x, y, s, T }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* torre doble de cristal con atrio */}
    <path d="M-110 0 L-100 -420 L-10 -440 L-6 0 Z" fill="#2a4a7a" stroke={OUT} strokeWidth={6} />
    <path d="M6 0 L10 -470 L104 -446 L112 0 Z" fill="#355c94" stroke={OUT} strokeWidth={6} />
    <path d="M-10 -300 L10 -310 L10 -250 L-10 -240 Z" fill="#9fd8ff" stroke={OUT} strokeWidth={4} />
    {Array.from({ length: 14 }).map((_, i) => (
      <g key={i}>
        <path d={`M-102 ${-30 - i * 28} L-8 ${-32 - i * 29}`} stroke="#7fb8ff" strokeOpacity={0.35 + 0.25 * Math.sin(T * 0.05 + i)} strokeWidth={4} />
        <path d={`M12 ${-30 - i * 30} L108 ${-28 - i * 29}`} stroke="#7fb8ff" strokeOpacity={0.35 + 0.25 * Math.cos(T * 0.05 + i)} strokeWidth={4} />
      </g>
    ))}
    <path d="M-80 -400 Q -60 -410 -40 -416" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" opacity={0.5} />
    <rect x={-160} y={-6} width={320} height={16} rx={6} fill="#1a2238" stroke={OUT} strokeWidth={4} />
  </g>
);
const EuroCoin: React.FC<{ x: number; y: number; s: number; spin: number }> = ({ x, y, s, spin }) => (
  <g transform={`translate(${x} ${y}) scale(${s * Math.max(0.15, Math.abs(Math.cos(spin)))} ${s})`}>
    <circle r={60} fill="#e0b23a" stroke={OUT} strokeWidth={6} />
    <circle r={44} fill="#f6d36a" stroke="#b8902a" strokeWidth={5} />
    <text x={0} y={22} textAnchor="middle" fontFamily={HEAD} fontSize={62} fill="#8a6414">€</text>
  </g>
);
export const CosBceScene: React.FC<P> = ({ f, T, seg }) => {
  const euT = wordAt(seg, 'euro'), liT = wordAt(seg, 'lideres'), paT = wordAt(seg, 'pablo'), exT = wordAt(seg, 'exgobernador');
  const prT = wordAt(seg, 'presidir'), ceT = wordAt(seg, 'central'), suT = wordAt(seg, 'sustituira'), feT = wordAt(seg, 'febrero');
  const piT = wordAt(seg, 'primer');
  const ph1 = lerp(f, [suT - 8, suT], [1, 0], null);
  const spin = T * 0.08;
  const vote = (i: number) => pop(f, liT + i * 2, 12);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="cb-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#061233" /><stop offset="0.45" stopColor="#123a86" /><stop offset="1" stopColor="#030714" />
        </linearGradient>
        <radialGradient id="cb-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffd23f" stopOpacity="0.55" /><stop offset="1" stopColor="#ffd23f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#cb-bg)" />
      {/* anillo de estrellas europeo girando de fondo */}
      <g opacity={0.25}>
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2 + T * 0.004;
          return <polygon key={i} points={star(540 + Math.cos(a) * 470, 700 + Math.sin(a) * 300, 26)} fill="#ffcc00" />;
        })}
      </g>
      <Particles T={T} n={30} color="#ffe58a" seed={211} speed={0.3} size={3} op={0.5} />
      {/* fase 1: el BCE y el elegido */}
      <g opacity={ph1}>
        <circle cx={250} cy={760} r={240} fill="url(#cb-glow)" opacity={pop(f, euT, 14)} />
        <Eurotower x={250} y={950} s={pop(f, 2, 14)} T={T} />
        <Pill x={250} y={505} text="BCE · FRÁNCFORT" s={pop(f, 4, 10)} bg="#ffffff" color={OUT} size={30} />
        {[0, 1, 2].map((i) => <EuroCoin key={i} x={110 + i * 140} y={560 + Math.sin(T * 0.1 + i) * 10} s={0.45 * pop(f, euT + i * 3, 10)} spin={spin + i} />)}
        {/* votación de la eurozona */}
        <g transform="translate(760 560)" opacity={pop(f, liT - 2, 12)}>
          <text x={0} y={-20} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={24} fill="#cfe0ff" letterSpacing={2}>LÍDERES DE LA EUROZONA</text>
          {Array.from({ length: 21 }).map((_, i) => {
            const cx = -210 + (i % 7) * 70, cy = 20 + Math.floor(i / 7) * 56;
            const v = vote(i);
            return (
              <g key={i} transform={`translate(${cx} ${cy}) scale(${v})`}>
                <circle r={22} fill="#2fbf71" stroke={OUT} strokeWidth={4} />
                <path d="M-10 0 L-3 8 L11 -8" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            );
          })}
        </g>
        {/* placa con el nombre (sin cara) */}
        <Card x={710} y={830} w={620} h={200} s={pop(f, paT - 2, 11)} bg="#ffffff">
          <SpainFlag x={-285} y={-80} w={84} h={56} />
          <text x={40} y={-40} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={26} fill="#5a6488">ELEGIDO PRESIDENTE</text>
          <text x={0} y={18} textAnchor="middle" fontFamily={HEAD} fontSize={50} fill={OUT}>PABLO HERNÁNDEZ DE COS</text>
          <g opacity={pop(f, exT, 10)}>
            <text x={0} y={68} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={26} fill="#c4001f">EXGOBERNADOR DEL BANCO DE ESPAÑA</text>
          </g>
        </Card>
        <Pill x={540} y={945} text="BANCO CENTRAL EUROPEO" s={pop(f, ceT - 4, 10) * (prT < 99999 ? 1 : 1)} bg="#003399" size={34} />
      </g>
      {/* fase 2: relevo y récord */}
      <g opacity={1 - ph1}>
        <g transform={`translate(540 600) scale(${pop(f, suT - 4, 11)})`}>
          <rect x={-420} y={-90} width={840} height={180} rx={30} fill="#0b1433" stroke="#ffcc00" strokeWidth={6} />
          <text x={-230} y={-30} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={24} fill="#9fb0d8">SALE</text>
          <text x={-230} y={30} textAnchor="middle" fontFamily={HEAD} fontSize={58} fill="#ffffff">LAGARDE</text>
          <g transform={`translate(${lerp(f, [suT, suT + 20], [-40, 40])} 0)`}>
            <path d="M-50 -20 L20 -20 L20 -44 L70 0 L20 44 L20 20 L-50 20 Z" fill="#ffcc00" stroke={OUT} strokeWidth={5} />
          </g>
          <text x={240} y={-30} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={24} fill="#9fb0d8">ENTRA</text>
          <text x={240} y={30} textAnchor="middle" fontFamily={HEAD} fontSize={58} fill="#ffcc00">DE COS</text>
        </g>
        {/* calendario */}
        <g transform={`translate(270 830) scale(${pop(f, feT - 3, 10)}) rotate(-4)`}>
          <rect x={-130} y={-110} width={260} height={220} rx={20} fill="#ffffff" stroke={OUT} strokeWidth={6} />
          <rect x={-130} y={-110} width={260} height={66} rx={20} fill="#c4001f" stroke={OUT} strokeWidth={6} />
          <text x={0} y={-62} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill="#ffffff">FEBRERO</text>
          <text x={0} y={60} textAnchor="middle" fontFamily={HEAD} fontSize={96} fill={OUT}>2027</text>
          <circle cx={-80} cy={-118} r={12} fill="#2a2f40" /><circle cx={80} cy={-118} r={12} fill="#2a2f40" />
        </g>
        <g transform={`translate(720 830) scale(${pop(f, piT - 3, 9)})`}>
          <circle r={130} fill="url(#cb-glow)" />
          <circle r={105} fill="#ffcc00" stroke={OUT} strokeWidth={7} />
          <circle r={86} fill="none" stroke="#b8902a" strokeWidth={4} strokeDasharray="8 8" transform={`rotate(${T * 2})`} />
          <text x={0} y={-10} textAnchor="middle" fontFamily={HEAD} fontSize={64} fill={OUT}>1.º</text>
          <text x={0} y={36} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={24} fill={OUT}>ESPAÑOL</text>
          <path d="M-60 92 L-90 170 L-50 150 L-30 186 L-10 100 Z M60 92 L90 170 L50 150 L30 186 L10 100 Z" fill="#c4001f" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        </g>
      </g>
    </svg>
  );
};

/* ===================== 26-11: VUELCA EL PETROLERO MED EMRE FRENTE A IBIZA ===================== */
const MaltaFlag: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g>
    <rect x={x} y={y} width={w / 2} height={h} fill="#ffffff" />
    <rect x={x + w / 2} y={y} width={w / 2} height={h} fill="#cf142b" />
    <path d={`M${x + w * 0.12} ${y + h * 0.1} h${w * 0.1} v${w * 0.04} h${w * 0.04} v${w * 0.1} h-${w * 0.04} v${w * 0.04} h-${w * 0.1} v-${w * 0.04} h-${w * 0.04} v-${w * 0.1} h${w * 0.04} Z`} fill="#c9ced8" stroke="#cf142b" strokeWidth={2} />
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={OUT} strokeWidth={5} />
  </g>
);
const Heli: React.FC<{ x: number; y: number; s: number; T: number }> = ({ x, y, s, T }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60 -12 Q -60 -40 -20 -40 L30 -40 Q 60 -36 62 -10 Q 60 14 30 16 L-40 16 Q -60 14 -60 -12 Z" fill="#ffffff" stroke={OUT} strokeWidth={5} />
    <path d="M-60 -10 L-150 -20 L-150 -6 L-60 6 Z" fill="#ffffff" stroke={OUT} strokeWidth={5} />
    <path d="M-150 -32 L-138 -32 L-130 4 L-142 4 Z" fill="#d9381e" stroke={OUT} strokeWidth={4} />
    <path d="M-50 -2 L50 -2" stroke="#d9381e" strokeWidth={10} />
    <path d="M10 -36 Q 34 -34 48 -14 L20 -14 Z" fill="#7fd6ff" stroke={OUT} strokeWidth={4} />
    <path d="M-40 26 L40 26 M-30 16 L-30 26 M24 16 L24 26" stroke={OUT} strokeWidth={5} />
    <rect x={-4} y={-52} width={8} height={12} fill={OUT} />
    <ellipse cx={0} cy={-54} rx={110 * Math.abs(Math.cos(T * 0.9))} ry={6} fill="#c9ced8" stroke={OUT} strokeWidth={3} />
  </g>
);
export const MedEmreScene: React.FC<P> = ({ f, T, seg }) => {
  const naT = wordAt(seg, 'naufragio'), ibT = wordAt(seg, 'ibiza'), peT = wordAt(seg, 'petrolero'), maT = wordAt(seg, 'malta');
  const siT = wordAt(seg, 'siete'), vuT = wordAt(seg, 'vuelca'), veT = wordAt(seg, 'veinticinco'), diT = wordAt(seg, 'diecisiete');
  const muT = wordAt(seg, 'muerto'), vgT = wordAt(seg, 'vigila');
  const roll = lerp(f, [vuT - 4, vuT + 26], [0, 172]);
  const sink = lerp(f, [vuT, vuT + 30], [0, 26]);
  const sweep = Math.sin(T * 0.05) * 22;
  const tank = lerp(f, [siT - 2, siT + 26], [0, 7000]);
  const mapK = lerp(f, [diT - 8, diT], [1, 0], null);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="me-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#020512" /><stop offset="0.42" stopColor="#0a1a36" /><stop offset="0.5" stopColor="#071a2e" /><stop offset="1" stopColor="#01040a" />
        </linearGradient>
        <linearGradient id="me-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff7c2" stopOpacity="0.55" /><stop offset="1" stopColor="#fff7c2" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="me-oil" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#2a1f3a" stopOpacity="0.9" /><stop offset="0.6" stopColor="#4a3a6a" stopOpacity="0.5" /><stop offset="1" stopColor="#7fd6ff" stopOpacity="0" />
        </radialGradient>
        <clipPath id="me-sea"><rect x={0} y={0} width={1080} height={790} /></clipPath>
      </defs>
      <rect width={1080} height={1920} fill="url(#me-bg)" />
      <Particles T={T} n={40} color="#ffffff" seed={311} speed={0.02} size={2} op={0.5} />
      <circle cx={880} cy={520} r={34} fill="#e8ecf4" opacity={0.7} />
      {/* mar nocturno */}
      {Array.from({ length: 10 }).map((_, i) => {
        const y = 790 + i * 22;
        let d = `M-20 ${y}`;
        for (let x = -20; x <= 1100; x += 40) d += ` L${x} ${y + Math.sin(x * 0.015 + T * 0.07 + i) * (4 + i)}`;
        return <path key={i} d={d} fill="none" stroke="#7fd6ff" strokeOpacity={0.1 + i * 0.02} strokeWidth={3} />;
      })}
      {/* mancha a vigilar */}
      <ellipse cx={560} cy={830} rx={260 * pop(f, vgT - 4, 16)} ry={40 * pop(f, vgT - 4, 16)} fill="url(#me-oil)" />
      {/* el petrolero volcando */}
      <g transform={`translate(560 ${790 + sink})`}>
        {roll < 90 ? (
          <g transform={`rotate(${roll * 0.25}) scale(${pop(f, peT - 4, 12) * 1.6})`}>
            <Tanker x={0} y={-22} s={1} burn={0} T={T} />
          </g>
        ) : (
          <g transform={`rotate(${-8 + Math.sin(T * 0.05) * 1.5}) scale(1.6)`}>
            {/* volcado: quilla al aire */}
            <path d="M-150 0 Q -140 -40 -100 -50 L120 -50 Q 150 -40 152 0 Z" fill="#a8332a" stroke={OUT} strokeWidth={5} />
            <path d="M-120 -50 L120 -50 L110 -58 L-110 -58 Z" fill="#5a1a14" stroke={OUT} strokeWidth={4} />
            <path d="M-150 0 L152 0 L150 -10 L-148 -10 Z" fill="#20242e" />
            <path d="M120 -30 L150 -30" stroke="#5a1a14" strokeWidth={8} />
            <text x={0} y={-18} textAnchor="middle" fontFamily={HEAD} fontSize={22} fill="#ffffff" opacity={0.85}>MED EMRE</text>
          </g>
        )}
        {/* espuma */}
        {roll > 10 && Array.from({ length: 10 }).map((_, i) => (
          <circle key={i} cx={-200 + i * 44} cy={4 + Math.sin(T * 0.3 + i) * 4} r={8 + rnd(i + 3) * 10} fill="#ffffff" opacity={0.5} />
        ))}
      </g>
      {/* helicóptero de Salvamento con foco */}
      <g opacity={pop(f, vuT + 6, 14)}>
        <path d={`M${770 + sweep} 590 L${560 + sweep * 3 - 120} 800 L${560 + sweep * 3 + 120} 800 Z`} fill="url(#me-beam)" />
        <Heli x={770 + sweep} y={560 + Math.sin(T * 0.1) * 6} s={0.8} T={T} />
      </g>
      {/* mapa: Ibiza y la distancia */}
      <g opacity={mapK * pop(f, ibT - 4, 12)} transform="translate(200 610) scale(1.15)">
        <rect x={-150} y={-110} width={300} height={220} rx={22} fill="#0b1830" stroke="#7fd6ff" strokeWidth={4} opacity={0.95} />
        <text x={0} y={-74} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={22} fill="#9fd8ff" letterSpacing={2}>BALEARES</text>
        <path d="M-80 -20 Q -60 -48 -30 -40 Q -10 -20 -26 4 Q -60 18 -80 -20 Z" fill="#e9dcb8" stroke={OUT} strokeWidth={4} />
        <text x={-50} y={38} textAnchor="middle" fontFamily={HEAD} fontSize={26} fill="#ffb020">IBIZA</text>
        <path d="M-20 -14 L80 30" stroke="#ffffff" strokeWidth={4} strokeDasharray="8 8" opacity={pop(f, veT - 2, 10)} />
        <circle cx={86} cy={34} r={12 + 4 * Math.sin(T * 0.3)} fill="#ff3b4e" stroke={OUT} strokeWidth={4} opacity={pop(f, naT, 10)} />
        <text x={40} y={86} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill="#ffffff" opacity={pop(f, veT - 2, 10)}>25 MILLAS</text>
      </g>
      {/* bandera y carga */}
      <g opacity={mapK}>
        <g transform={`translate(880 565) scale(${0.85 * pop(f, maT - 3, 10)})`}>
          <rect x={-130} y={-100} width={260} height={200} rx={20} fill="#ffffff" stroke={OUT} strokeWidth={5} />
          <MaltaFlag x={-70} y={-82} w={140} h={90} />
          <text x={0} y={46} textAnchor="middle" fontFamily={HEAD} fontSize={36} fill={OUT}>MED EMRE</text>
          <text x={0} y={82} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={20} fill="#5a6488">BANDERA DE MALTA</text>
        </g>
        <Pill x={540} y={950} text={`${fmtThousands(tank)} T DE GASOIL`} s={pop(f, siT - 3, 10)} bg="#ffb020" color={OUT} size={38} />
      </g>
      {/* tripulación */}
      <g opacity={1 - mapK}>
        <Card x={540} y={560} w={720} h={150} s={pop(f, diT - 4, 11)} bg="#ffffff">
          <g transform="translate(-300 0)">
            {Array.from({ length: 17 }).map((_, i) => {
              const dead = i === 16 && f >= muT;
              return (
                <g key={i} transform={`translate(${(i % 9) * 30} ${-28 + Math.floor(i / 9) * 56})`}>
                  <circle cx={0} cy={-8} r={9} fill={dead ? '#8892a6' : '#d9381e'} />
                  <path d="M-12 22 Q 0 0 12 22 Z" fill={dead ? '#8892a6' : '#d9381e'} />
                </g>
              );
            })}
          </g>
          <text x={150} y={-10} textAnchor="middle" fontFamily={HEAD} fontSize={56} fill={OUT}>17 TRIPULANTES</text>
          <text x={150} y={46} textAnchor="middle" fontFamily={HEAD} fontSize={44} fill="#c4001f" opacity={pop(f, muT - 2, 10)}>1 FALLECIDO</text>
        </Card>
        <Pill x={540} y={950} text="SE VIGILA SI HAY VERTIDO" s={pop(f, vgT - 2, 10)} bg="#7fd6ff" color={OUT} size={36} />
      </g>
    </svg>
  );
};

/* ===================== 26-11: LA UME LLEGA A EL HIERRO ===================== */
const Tent: React.FC<{ x: number; y: number; s: number; T: number; label: string }> = ({ x, y, s, T, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={150} ry={16} fill="#000" opacity={0.35} />
    <path d="M-140 0 L-110 -110 L110 -110 L140 0 Z" fill="#5d6b3c" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-110 -110 Q 0 -150 110 -110" fill="#6e7d48" stroke={OUT} strokeWidth={6} />
    <path d="M-30 0 L-30 -70 Q 0 -90 30 -70 L30 0 Z" fill="#2c3320" stroke={OUT} strokeWidth={5} />
    <rect x={-120} y={-100} width={70} height={56} rx={6} fill="#ffffff" stroke={OUT} strokeWidth={4} />
    <path d="M-92 -94 H-78 V-80 H-64 V-66 H-78 V-52 H-92 V-66 H-106 V-80 H-92 Z" fill="#e3122b" />
    <circle cx={0} cy={-130} r={8} fill="#ffd23f" opacity={0.5 + 0.5 * Math.sin(T * 0.3)} />
    <text x={0} y={40} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={22} fill="#ffffff" stroke={OUT} strokeWidth={4} paintOrder="stroke">{label}</text>
  </g>
);
const Soldier: React.FC<{ x: number; y: number; s: number; T: number; i: number }> = ({ x, y, s, T, i }) => (
  <g transform={`translate(${x} ${y + Math.abs(Math.sin(T * 0.2 + i)) * -4}) scale(${s})`}>
    <circle cx={0} cy={-46} r={12} fill="#5d6b3c" stroke={OUT} strokeWidth={3} />
    <path d="M-14 -30 L14 -30 L16 4 L-16 4 Z" fill="#ffd21f" stroke={OUT} strokeWidth={3} />
    <path d="M-10 4 L-12 28 M10 4 L12 28" stroke="#3b4426" strokeWidth={8} strokeLinecap="round" />
  </g>
);
export const UmeHierroScene: React.FC<P> = ({ f, T, seg }) => {
  const hiT = wordAt(seg, 'hierro'), deT = wordAt(seg, 'desbordada'), reT = wordAt(seg, 'record'), umT = wordAt(seg, 'ume');
  const ciT = wordAt(seg, 'ciento'), miT = wordAt(seg, 'militares'), doT = wordAt(seg, 'dos'), puT = wordAt(seg, 'puestos');
  const atT = wordAt(seg, 'atender'), caT = wordAt(seg, 'cayuco');
  const plane = lerp(f, [umT - 6, umT + 40], [0, 1]);
  const cnt = lerp(f, [ciT - 2, ciT + 24], [0, 120]);
  const island = ISLANDS[0];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="uh-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff9a4a" /><stop offset="0.28" stopColor="#6a3a5a" /><stop offset="0.45" stopColor="#1a2a4a" /><stop offset="1" stopColor="#030712" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#uh-bg)" />
      <circle cx={180} cy={560} r={60} fill="#ffd37a" opacity={0.8} />
      {/* mar */}
      <rect x={0} y={760} width={1080} height={300} fill="#0d2a4a" />
      {Array.from({ length: 7 }).map((_, i) => {
        const y = 780 + i * 28;
        let d = `M-20 ${y}`;
        for (let x = -20; x <= 1100; x += 40) d += ` L${x} ${y + Math.sin(x * 0.014 + T * 0.06 + i) * (4 + i)}`;
        return <path key={i} d={d} fill="none" stroke="#ffd37a" strokeOpacity={0.08 + i * 0.015} strokeWidth={3} />;
      })}
      {/* la isla de El Hierro */}
      <g transform={`translate(560 ${760 + (1 - pop(f, hiT, 14)) * 60})`}>
        <path d="M-470 0 Q -420 -120 -300 -150 Q -200 -220 -60 -200 Q 80 -240 200 -170 Q 340 -150 470 0 Z" fill="#4a3a2a" stroke={OUT} strokeWidth={6} />
        <path d="M-380 -40 Q -250 -130 -100 -120 Q 60 -150 200 -110 Q 320 -90 400 -20" fill="none" stroke="#6a8a3a" strokeWidth={14} opacity={0.7} />
        <text x={-60} y={-160} textAnchor="middle" fontFamily={HEAD} fontSize={38} fill="#ffffff" stroke={OUT} strokeWidth={5} paintOrder="stroke" opacity={pop(f, hiT, 12)}>EL HIERRO</text>
      </g>
      {/* campamento con dos puestos sanitarios */}
      <Tent x={320} y={760} s={1.1 * pop(f, puT - 4, 11)} T={T} label="PUESTO SANITARIO 1" />
      <Tent x={680} y={760} s={1.1 * pop(f, puT, 11)} T={T + 9} label="PUESTO SANITARIO 2" />
      {Array.from({ length: 8 }).map((_, i) => (
        <Soldier key={i} x={120 + i * 120} y={745} s={1.3 * pop(f, miT + i * 2, 12)} T={T} i={i} />
      ))}
      {/* avión militar que llega */}
      <g transform={`translate(${lerp(plane, [0, 1], [1200, 760], null)} ${lerp(plane, [0, 1], [500, 590], null)}) rotate(6) scale(1.3)`} opacity={plane > 0 ? 1 : 0}>
        <path d="M-70 0 Q -70 -16 -46 -16 L60 -12 Q 80 -6 80 0 Q 80 8 60 12 L-46 14 Q -70 14 -70 0 Z" fill="#7a8a68" stroke={OUT} strokeWidth={4} />
        <path d="M-10 -12 L-40 -58 L-20 -58 L24 -12 Z" fill="#6a7a58" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        <path d="M60 -12 L76 -44 L88 -44 L80 -8 Z" fill="#6a7a58" stroke={OUT} strokeWidth={4} />
        <circle cx={-56} cy={-2} r={5} fill="#7fd6ff" />
      </g>
      <Pill x={540} y={505} text="LLEGADA RÉCORD DE MIGRANTES" s={pop(f, reT - 3, 10) * (1 - lerp(f, [umT - 6, umT], [0, 1], null))} bg="#ff8a1f" color={OUT} size={34} />
      <Pill x={540} y={505} text="UNIDAD MILITAR DE EMERGENCIAS" s={pop(f, umT - 2, 10)} bg="#ffd21f" color={OUT} size={34} />
      {/* contador de militares */}
      <g transform={`translate(830 630) scale(${0.85 * pop(f, ciT - 4, 10)})`} opacity={1 - lerp(f, [atT - 4, atT + 4], [0, 1], null)}>
        <rect x={-170} y={-80} width={340} height={160} rx={24} fill="#0b1220" stroke="#ffd21f" strokeWidth={6} />
        <text x={0} y={22} textAnchor="middle" fontFamily={HEAD} fontSize={100} fill="#ffffff">{Math.round(cnt)}</text>
        <text x={0} y={64} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={24} fill="#ffd21f">MILITARES</text>
      </g>
      <g transform={`translate(830 630) scale(${0.85 * pop(f, atT - 2, 10)})`}>
        <rect x={-170} y={-80} width={340} height={160} rx={24} fill="#ffffff" stroke={OUT} strokeWidth={6} />
        <text x={0} y={-10} textAnchor="middle" fontFamily={HEAD} fontSize={50} fill={OUT}>TRIAJE Y</text>
        <text x={0} y={44} textAnchor="middle" fontFamily={HEAD} fontSize={50} fill="#e3122b">ATENCIÓN</text>
      </g>
      {/* cayucos llegando */}
      {Array.from({ length: 3 }).map((_, i) => {
        const k = lerp(f, [caT - 20 + i * 4, caT + 30 + i * 4], [0, 1]);
        return <Cayuco key={i} x={lerp(k, [0, 1], [-80, 200 + i * 120], null)} y={880 + i * 26 + Math.sin(T * 0.15 + i) * 4} s={0.9 * (k > 0 ? 1 : 0)} r={-4} />;
      })}
      <Pill x={540} y={955} text={`${doT < 99999 ? '2' : ''} PUESTOS SANITARIOS AVANZADOS`} s={pop(f, doT - 2, 10)} bg="#e3122b" size={32} />
    </svg>
  );
};

/* ===================== 26-11: DEBATE A CUATRO ===================== */
const Lectern4: React.FC<{ x: number; name: string; party: string; c: string; s: number; T: number; on: number }> = ({ x, name, party, c, s, T, on }) => (
  <g transform={`translate(${x} 905) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={110} ry={20} fill="#000" opacity={0.35} />
    <path d="M-90 0 L-76 -250 L76 -250 L90 0 Z" fill="#1d1b3a" stroke={OUT} strokeWidth={6} />
    <path d="M-76 -250 L76 -250 L70 -228 L-70 -228 Z" fill={c} stroke={OUT} strokeWidth={4} />
    <rect x={-80} y={-190} width={160} height={70} rx={10} fill="#ffffff" stroke={OUT} strokeWidth={5} />
    <text x={0} y={-150} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill={OUT}>{name}</text>
    <text x={0} y={-126} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={16} fill={c}>{party}</text>
    <path d="M10 -250 Q 30 -300 10 -330" fill="none" stroke={OUT} strokeWidth={6} />
    <ellipse cx={10} cy={-336} rx={12} ry={16} fill="#3a3a48" stroke={OUT} strokeWidth={4} />
    <circle cx={10} cy={-344} r={4} fill="#ff3b4e" opacity={on > 0.5 ? 1 : 0.25} />
    <rect x={-70} y={-100} width={140} height={10} fill={c} opacity={0.6 + 0.4 * on} />
    {on > 0.01 && <path d="M-40 -420 L-110 0 L110 0 L40 -420 Z" fill="#fff7c2" opacity={0.1 * on} />}
  </g>
);
export const DebateCuatroScene: React.FC<P> = ({ f, T, seg }) => {
  const deT = wordAt(seg, 'debate'), cuT = wordAt(seg, 'cuatro'), trT = wordAt(seg, 'tres'), veT = wordAt(seg, 'veintinueve');
  const saT = wordAt(seg, 'sanchez'), feT = wordAt(seg, 'feijoo'), abT = wordAt(seg, 'abascal'), coT = wordAt(seg, 'colau');
  const chT = wordAt(seg, 'chocan'), viT = wordAt(seg, 'vivienda'), ecT = wordAt(seg, 'economia'), inT = wordAt(seg, 'inmigracion');
  const L = [
    { n: 'SÁNCHEZ', p: 'PSOE', c: '#e3122b', t: saT },
    { n: 'FEIJÓO', p: 'PP', c: '#1e5bd8', t: feT },
    { n: 'ABASCAL', p: 'VOX', c: '#5fbf3a', t: abT },
    { n: 'COLAU', p: 'FRENTE AMPLIO', c: '#8a3ab8', t: coT },
  ];
  const lit = (i: number) => (f >= L[i].t && (i === 3 || f < L[i + 1].t) ? 1 : 0);
  const spark = f >= chT ? 1 : 0;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <radialGradient id="dc-bg" cx="50%" cy="40%" r="80%">
          <stop offset="0" stopColor="#3a2a8a" /><stop offset="0.55" stopColor="#120d3a" /><stop offset="1" stopColor="#04030f" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#dc-bg)" />
      {/* focos del plató */}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`rotate(${-30 + i * 15 + Math.sin(T * 0.03 + i) * 6} 540 460)`}>
          <path d="M540 460 L500 1000 L580 1000 Z" fill="#c8b8ff" opacity={0.07} />
        </g>
      ))}
      {/* pantalla LED del fondo */}
      <rect x={90} y={470} width={900} height={140} rx={20} fill="#0a0820" stroke="#7a6cff" strokeWidth={4} opacity={0.9} />
      {Array.from({ length: 30 }).map((_, i) => <rect key={i} x={100 + i * 30} y={478} width={26} height={124} fill="#7a6cff" opacity={0.05 + 0.08 * Math.abs(Math.sin(T * 0.08 + i * 0.6))} />)}
      <g transform={`translate(330 540) scale(${pop(f, deT - 2, 10)})`}>
        <text x={0} y={30} textAnchor="middle" fontFamily={HEAD} fontSize={90} fill="#ffffff">DEBATE A</text>
      </g>
      <g transform={`translate(560 540) scale(${pop(f, cuT - 2, 8)}) rotate(${(1 - pop(f, cuT - 2, 8)) * 30})`}>
        <circle r={62} fill="#ffd23f" stroke={OUT} strokeWidth={6} />
        <text x={0} y={34} textAnchor="middle" fontFamily={HEAD} fontSize={96} fill={OUT}>4</text>
      </g>
      {/* cuenta atrás al 29N */}
      <g transform={`translate(820 540) scale(${0.85 * pop(f, trT - 2, 10)})`}>
        <rect x={-130} y={-70} width={260} height={140} rx={20} fill="#ffffff" stroke={OUT} strokeWidth={5} />
        <text x={0} y={-16} textAnchor="middle" fontFamily={HEAD} fontSize={52} fill="#c4001f">3 DÍAS</text>
        <text x={0} y={44} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={30} fill={OUT} opacity={pop(f, veT - 2, 10)}>PARA EL 29N</text>
      </g>
      {/* atriles */}
      {L.map((l, i) => (
        <Lectern4 key={l.n} x={175 + i * 243} name={l.n} party={l.p} c={l.c} s={0.9 * pop(f, l.t - 6, 12)} T={T} on={lit(i)} />
      ))}
      {/* rayos de choque */}
      {spark > 0 && [0, 1, 2].map((i) => {
        const x = 296 + i * 243, fl = (Math.floor(T / 3) + i) % 2;
        return (
          <path key={i} d={`M${x} 690 L${x - 18} 730 L${x + 6} 736 L${x - 14} 790`} fill="none" stroke="#ffe14d" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" opacity={fl ? 1 : 0.4} />
        );
      })}
      {/* temas */}
      <TopicTile x={190} y={950} s={0.8 * pop(f, viT - 2, 10)} label="VIVIENDA" icon="casa" col="#ff5a3c" />
      <TopicTile x={540} y={950} s={0.8 * pop(f, ecT - 2, 10)} label="ECONOMÍA" icon="euro" col="#2a9a4a" />
      <TopicTile x={890} y={950} s={0.8 * pop(f, inT - 2, 10)} label="MIGRACIÓN" icon="barco" col="#2f7bff" />
    </svg>
  );
};

/* ===================== 26-11: LA UE, DIVIDIDA POR UCRANIA ===================== */
const HungaryFlag: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g>
    <rect x={x} y={y} width={w} height={h / 3} fill="#ce2939" /><rect x={x} y={y + h / 3} width={w} height={h / 3} fill="#ffffff" /><rect x={x} y={y + (2 * h) / 3} width={w} height={h / 3} fill="#477050" />
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={OUT} strokeWidth={4} />
  </g>
);
const SlovakiaFlag: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g>
    <rect x={x} y={y} width={w} height={h / 3} fill="#ffffff" /><rect x={x} y={y + h / 3} width={w} height={h / 3} fill="#0b4ea2" /><rect x={x} y={y + (2 * h) / 3} width={w} height={h / 3} fill="#ee1c25" />
    <path d={`M${x + w * 0.2} ${y + h * 0.2} h${w * 0.2} v${h * 0.35} q -${w * 0.1} ${h * 0.25} -${w * 0.2} 0 Z`} fill="#ee1c25" stroke="#ffffff" strokeWidth={3} />
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={OUT} strokeWidth={4} />
  </g>
);
const CzechFlag: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g>
    <rect x={x} y={y} width={w} height={h / 2} fill="#ffffff" /><rect x={x} y={y + h / 2} width={w} height={h / 2} fill="#d7141a" />
    <path d={`M${x} ${y} L${x + w * 0.5} ${y + h / 2} L${x} ${y + h} Z`} fill="#11457e" />
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={OUT} strokeWidth={4} />
  </g>
);
export const CumbreUeScene: React.FC<P> = ({ f, T, seg }) => {
  const brT = wordAt(seg, 'bruselas'), unT = wordAt(seg, 'union'), diT = wordAt(seg, 'dividida'), huT = wordAt(seg, 'hungria');
  const esT = wordAt(seg, 'eslovaquia'), chT = wordAt(seg, 'chequia'), reT = wordAt(seg, 'resisten'), prT = wordAt(seg, 'prestamo');
  const cuT = wordAt(seg, 'cuarenta'), ucT = wordAt(seg, 'ucrania'), sgT = wordAt(seg, 'sigueme');
  const split = lerp(f, [diT - 2, diT + 14], [0, 1]);
  const money = lerp(f, [cuT - 2, cuT + 30], [0, 45000]);
  const ph1 = lerp(f, [prT - 8, prT], [1, 0], null);
  const NO = [
    { n: 'HUNGRÍA', t: huT, F: HungaryFlag },
    { n: 'ESLOVAQUIA', t: esT, F: SlovakiaFlag },
    { n: 'CHEQUIA', t: chT, F: CzechFlag },
  ];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <radialGradient id="cu-bg" cx="50%" cy="38%" r="80%">
          <stop offset="0" stopColor="#1f4bb8" /><stop offset="0.55" stopColor="#0a1a52" /><stop offset="1" stopColor="#020616" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#cu-bg)" />
      <Particles T={T} n={26} color="#ffcc00" seed={517} speed={0.2} size={3} op={0.4} />
      {/* edificio del Consejo (Europa) estilizado */}
      <g opacity={0.35}>
        {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={80 + i * 80} y={480} width={60} height={160} fill="#7fb8ff" opacity={0.2 + 0.2 * ((i + Math.floor(T / 20)) % 3 === 0 ? 1 : 0)} />)}
      </g>
      <Pill x={540} y={505} text="CUMBRE EN BRUSELAS" s={pop(f, brT - 2, 10)} bg="#ffffff" color={OUT} size={32} />
      <g opacity={ph1}>
        {/* bandera de la UE que se parte */}
        <g transform={`translate(540 700) scale(${pop(f, unT - 4, 12)})`}>
          <g transform={`translate(${-split * 50} ${split * 8}) rotate(${-split * 6})`}>
            <clipPath id="cu-l"><path d="M-300 -150 L10 -150 L-20 -40 L20 30 L-10 150 L-300 150 Z" /></clipPath>
            <g clipPath="url(#cu-l)"><EUFlag x={-240} y={-150} w={480} h={300} spin={T * 0.01} /></g>
          </g>
          <g transform={`translate(${split * 50} ${-split * 8}) rotate(${split * 6})`}>
            <clipPath id="cu-r"><path d="M10 -150 L300 -150 L300 150 L-10 150 L20 30 L-20 -40 Z" /></clipPath>
            <g clipPath="url(#cu-r)"><EUFlag x={-240} y={-150} w={480} h={300} spin={T * 0.01} /></g>
          </g>
          {split > 0.05 && <path d="M10 -150 L-20 -40 L20 30 L-10 150" fill="none" stroke="#ffe14d" strokeWidth={6 * split} opacity={0.8} />}
        </g>
        <Stamp x={540} y={700} text="DIVIDIDA" s={pop(f, diT, 9)} color="#c4001f" size={56} rot={-6} />
      </g>
      {/* países reticentes y préstamo */}
      <g opacity={1 - ph1 + (f < prT ? 0 : 0)}>
        <g transform={`translate(540 720) scale(${pop(f, cuT - 4, 11)})`}>
          <rect x={-300} y={-120} width={600} height={240} rx={30} fill="#0b1433" stroke="#ffd700" strokeWidth={6} />
          <UkraineFlag x={-260} y={-90} w={130} h={86} />
          <text x={80} y={-50} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={26} fill="#cfe0ff">PRÉSTAMO A UCRANIA</text>
          <text x={80} y={30} textAnchor="middle" fontFamily={HEAD} fontSize={96} fill="#ffd700">{fmtThousands(money)} M€</text>
          <text x={0} y={92} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={24} fill="#9fb0d8" opacity={pop(f, ucT - 2, 10)}>PARA 2027 · PROPUESTO POR LA COMISIÓN</text>
        </g>
        <Pill x={540} y={950} text="SÍGUEME PARA MÁS" s={pop(f, sgT, 9)} bg="#ff2d55" size={40} />
      </g>
      {/* banderas de los tres países (fase 1, abajo) */}
      <g opacity={ph1}>
        {NO.map((c, i) => {
          const s = pop(f, c.t - 3, 10);
          const x = 200 + i * 340;
          return (
            <g key={c.n} transform={`translate(${x} 900) scale(${0.85 * s})`}>
              <rect x={-130} y={-60} width={260} height={120} rx={18} fill="#ffffff" stroke={OUT} strokeWidth={5} />
              <c.F x={-110} y={-42} w={84} h={56} />
              <text x={42} y={-2} textAnchor="middle" fontFamily={HEAD} fontSize={i === 1 ? 28 : 34} fill={OUT}>{c.n}</text>
              <text x={42} y={36} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={20} fill="#c4001f" opacity={pop(f, reT - 2, 10)}>SE RESISTEN</text>
            </g>
          );
        })}
      </g>
    </svg>
  );
};

/* ===================== 27-11: TRAGEDIA DEL CAYUCO EN EL HIERRO ===================== */
const Salvamar: React.FC<{ x: number; y: number; s: number; T: number }> = ({ x, y, s, T }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-110 -10 L110 -10 L90 26 L-96 26 Z" fill="#e3122b" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-104 4 L100 4" stroke="#ffffff" strokeWidth={6} />
    <path d="M-50 -10 L-40 -56 L40 -56 L56 -10 Z" fill="#ffffff" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    {[-26, 0, 26].map((d) => <rect key={d} x={d - 9} y={-48} width={18} height={16} rx={3} fill="#7fd6ff" stroke={OUT} strokeWidth={3} />)}
    <path d="M0 -56 L0 -84" stroke={OUT} strokeWidth={5} />
    <circle cx={0} cy={-88} r={8} fill="#2f8bff" opacity={0.4 + 0.6 * Math.abs(Math.sin(T * 0.4))} />
    <text x={-10} y={22} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={16} fill="#ffffff">SALVAMENTO</text>
    <path d={`M110 18 Q 140 ${14 + Math.sin(T * 0.3) * 4} 170 22`} stroke="#ffffff" strokeWidth={5} fill="none" opacity={0.6} />
  </g>
);
export const CayucoHierroScene: React.FC<P> = ({ f, T, seg }) => {
  const trT = wordAt(seg, 'tragedia'), diT = wordAt(seg, 'diez'), seT = wordAt(seg, 'sesenta'), hiT = wordAt(seg, 'hierro');
  const ocT = wordAt(seg, 'ochenta'), reT = wordAt(seg, 'restinga'), siT = wordAt(seg, 'seis'), heT = wordAt(seg, 'helicoptero');
  const dist = lerp(f, [seT - 4, seT + 30], [0, 62]);
  const surv = lerp(f, [ocT - 2, ocT + 30], [0, 84]);
  const boatK = lerp(f, [trT, ocT + 20], [0, 1], null);
  const heliK = lerp(f, [siT - 10, heT + 30], [0, 1]);
  const phase2 = lerp(f, [ocT - 8, ocT], [0, 1], null);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="ch-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#03060f" /><stop offset="0.35" stopColor="#0a1a33" /><stop offset="0.5" stopColor="#0d2a4a" /><stop offset="1" stopColor="#01040a" />
        </linearGradient>
        <radialGradient id="ch-moon"><stop offset="0" stopColor="#dfe8ff" stopOpacity={0.5} /><stop offset="1" stopColor="#dfe8ff" stopOpacity={0} /></radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ch-bg)" />
      <circle cx={900} cy={540} r={140} fill="url(#ch-moon)" />
      <circle cx={900} cy={540} r={38} fill="#e6edff" opacity={0.85} />
      <Particles T={T} n={30} color="#ffffff" seed={311} speed={0.02} size={2} op={0.35} />
      {/* mar oscuro */}
      <rect x={0} y={700} width={1080} height={370} fill="#071a30" />
      {Array.from({ length: 9 }).map((_, i) => {
        const y = 712 + i * 30;
        let d = `M-20 ${y}`;
        for (let x = -20; x <= 1100; x += 40) d += ` L${x} ${y + Math.sin(x * 0.013 + T * 0.05 + i * 1.3) * (5 + i)}`;
        return <path key={i} d={d} fill="none" stroke="#9fc8ff" strokeOpacity={0.06 + i * 0.012} strokeWidth={3} />;
      })}
      {/* reflejo de luna */}
      {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={860 - i * 6 + Math.sin(T * 0.1 + i) * 10} y={716 + i * 26} width={80 + i * 12} height={5} rx={3} fill="#dfe8ff" opacity={0.25 - i * 0.03} />)}
      {/* isla de El Hierro a la izquierda y línea de distancia */}
      <g opacity={pop(f, seT - 8, 14) * (1 - phase2)}>
        <path d="M-40 700 Q 20 620 110 612 Q 190 630 230 700 Z" fill="#2b2620" stroke={OUT} strokeWidth={6} />
        <text x={100} y={688} textAnchor="middle" fontFamily={HEAD} fontSize={32} fill="#ffffff" stroke={OUT} strokeWidth={5} paintOrder="stroke" opacity={pop(f, hiT - 6, 12)}>EL HIERRO</text>
        <path d={`M240 690 L${240 + (dist / 62) * 440} 690`} stroke="#ffb020" strokeWidth={6} strokeDasharray="18 12" />
        <circle cx={240 + (dist / 62) * 440} cy={690} r={10} fill="#ffb020" />
        <Pill x={460} y={748} text={`${Math.round(dist)} KM`} s={pop(f, seT - 2, 10)} bg="#ffb020" color={OUT} size={40} />
      </g>
      {/* el cayuco a la deriva, con la salvamar que llega */}
      <g transform={`translate(${720 - phase2 * 220} ${800 + Math.sin(T * 0.12) * 6}) rotate(${Math.sin(T * 0.08) * 4})`}>
        <Cayuco x={0} y={0} s={2.6} r={0} />
        <circle cx={0} cy={0} r={120 + (T % 40) * 3} fill="none" stroke="#ff5a3c" strokeWidth={4} opacity={(1 - (T % 40) / 40) * 0.5 * (1 - phase2)} />
      </g>
      <Salvamar x={lerp(boatK, [0, 1], [1260, 900], null)} y={830 + Math.sin(T * 0.14 + 1) * 5} s={1.15} T={T} />
      {/* cartel de víctimas */}
      <Card x={300} y={560} w={440} h={130} s={pop(f, diT - 4, 12) * (1 - phase2)} bg="#1a1f2e">
        <text x={0} y={-4} textAnchor="middle" fontFamily={HEAD} fontSize={64} fill="#ffffff">AL MENOS 10</text>
        <text x={0} y={40} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={24} fill="#ff8a6a">MIGRANTES MUERTOS</text>
      </Card>
      {/* supervivientes */}
      <Card x={300} y={560} w={440} h={150} s={pop(f, ocT - 4, 12)} bg="#ffffff">
        <text x={0} y={14} textAnchor="middle" fontFamily={HEAD} fontSize={88} fill={OUT}>{Math.round(surv)}</text>
        <text x={0} y={56} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={24} fill="#1d6b3a">SUPERVIVIENTES · LA RESTINGA</text>
      </Card>
      {/* helicóptero con los heridos */}
      <Heli x={lerp(heliK, [0, 1], [1250, 800], null)} y={lerp(heliK, [0, 1], [500, 570], null) + Math.sin(T * 0.2) * 6} s={1.25 * (f >= siT - 10 ? 1 : 0)} T={T} />
      <Pill x={780} y={680} text="6 HERIDOS GRAVES" s={pop(f, siT - 2, 10)} bg="#e3122b" size={34} />
      {reT < 99999 && <Pill x={790} y={930} text="EVACUADOS AL HOSPITAL" s={pop(f, heT, 10)} bg="#1a1f2e" size={26} />}
    </svg>
  );
};

/* ===================== 27-11: IPC Y PENSIONES ===================== */
export const PensionesScene: React.FC<P> = ({ f, T, seg }) => {
  const inT = wordAt(seg, 'inflacion'), cuT = wordAt(seg, 'cuatro'), noT = wordAt(seg, 'noviembre'), peT = wordAt(seg, 'pensiones');
  const trT = wordAt(seg, 'tres'), dmT = wordAt(seg, 'dos'), seT = wordAt(seg, 'setecientos'), juT = wordAt(seg, 'jubilacion');
  const ipc = lerp(f, [inT, cuT + 20], [4.9, 4.1]);
  const phase2 = lerp(f, [peT - 8, peT], [0, 1], null);
  const pct = lerp(f, [trT - 2, trT + 24], [0, 3.5]);
  const euros = lerp(f, [seT - 2, seT + 34], [0, 775]);
  const fmt1 = (v: number) => v.toFixed(1).replace('.', ',');
  const thermo = (ipc - 3) / 3;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="pe-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a2a22" /><stop offset="0.5" stopColor="#0f3d33" /><stop offset="1" stopColor="#03100c" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#pe-bg)" />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M0 ${480 + i * 50} L1080 ${480 + i * 50}`} stroke="#5affc0" strokeOpacity={0.05} strokeWidth={2} />)}
      <Particles T={T} n={26} color="#ffd36a" seed={77} speed={0.3} size={3} op={0.35} />
      {/* fase 1: termómetro de la inflación */}
      <g opacity={1 - phase2} transform={`translate(0 ${phase2 * -40})`}>
        <g transform={`translate(260 ${560 + (1 - pop(f, inT - 4, 14)) * 80})`}>
          <rect x={-34} y={-40} width={68} height={320} rx={34} fill="#e9f2ee" stroke={OUT} strokeWidth={6} />
          <rect x={-18} y={260 - thermo * 280} width={36} height={thermo * 280 + 10} rx={18} fill="#ff5a3c" />
          <circle cx={0} cy={300} r={60} fill="#ff5a3c" stroke={OUT} strokeWidth={6} />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M34 ${240 - i * 56} L58 ${240 - i * 56}`} stroke="#e9f2ee" strokeWidth={5} />)}
        </g>
        <Card x={680} y={640} w={500} h={240} s={pop(f, cuT - 4, 11)} bg="#ffffff">
          <text x={0} y={-50} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={28} fill="#5a6488">IPC DE NOVIEMBRE</text>
          <text x={0} y={60} textAnchor="middle" fontFamily={HEAD} fontSize={130} fill={OUT}>{fmt1(ipc)} %</text>
        </Card>
        <Pill x={680} y={820} text="BAJA DESDE EL 4,9 %" s={pop(f, noT, 10)} bg="#2fd88a" color={OUT} size={34} />
      </g>
      {/* fase 2: subida de las pensiones */}
      <g opacity={phase2}>
        <g transform={`translate(270 ${700 - pop(f, trT, 12) * 20})`}>
          <path d="M-90 160 L-90 -40 L-150 -40 L0 -200 L150 -40 L90 -40 L90 160 Z" fill="#2fd88a" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
          <text x={0} y={60} textAnchor="middle" fontFamily={HEAD} fontSize={66} fill={OUT}>+{fmt1(pct)}%</text>
        </g>
        <Card x={720} y={590} w={440} h={170} s={pop(f, dmT - 4, 11)} bg="#ffffff">
          <text x={0} y={-24} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={26} fill="#5a6488">PENSIONES EN</text>
          <text x={0} y={52} textAnchor="middle" fontFamily={HEAD} fontSize={96} fill="#0f3d33">2027</text>
        </Card>
        {/* monedas que se apilan */}
        {Array.from({ length: 7 }).map((_, i) => (
          <EuroCoin key={i} x={600 + (i % 4) * 90} y={880 - Math.floor(i / 4) * 30} s={0.6 * pop(f, seT + i * 3, 10)} spin={T * 0.1 + i} />
        ))}
        <Card x={720} y={790} w={440} h={120} s={pop(f, seT - 4, 11)} bg="#ffd23f">
          <text x={0} y={22} textAnchor="middle" fontFamily={HEAD} fontSize={64} fill={OUT}>+{Math.round(euros)} €/AÑO</text>
        </Card>
        <Pill x={270} y={920} text="JUBILACIÓN MEDIA" s={pop(f, juT - 2, 10)} bg="#0b1220" size={32} />
      </g>
    </svg>
  );
};

/* ===================== 27-11: FIN DE CAMPAÑA Y VOTO POR CORREO ===================== */
const Envelope: React.FC<{ x: number; y: number; s: number; r?: number }> = ({ x, y, s, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-40} y={-26} width={80} height={52} rx={5} fill="#ffffff" stroke={OUT} strokeWidth={4} />
    <path d="M-40 -26 L0 6 L40 -26" fill="none" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <rect x={18} y={-20} width={14} height={16} fill="#ffcc1f" stroke={OUT} strokeWidth={2} />
  </g>
);
export const VotoCorreoScene: React.FC<P> = ({ f, T, seg }) => {
  const teT = wordAt(seg, 'termina'), miT = wordAt(seg, 'millon'), coT = wordAt(seg, 'correo'), ppT = wordAt(seg, 'pp');
  const juT = wordAt(seg, 'junta'), cgT = wordAt(seg, 'correos'), gaT = wordAt(seg, 'garantias'), hoT = wordAt(seg, 'hoy'), reT = wordAt(seg, 'reflexion');
  const cnt = lerp(f, [miT - 6, miT + 30], [0, 1000000]);
  const ph2 = lerp(f, [ppT - 8, ppT], [0, 1], null);
  const ph3 = lerp(f, [hoT - 8, hoT], [0, 1], null);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="vc-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b2f6e" /><stop offset="0.5" stopColor="#24408f" /><stop offset="1" stopColor="#060c22" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#vc-bg)" />
      <rect width={1080} height={1920} fill="#05081a" opacity={ph3 * 0.6} />
      <Particles T={T} n={28} color="#ffcc1f" seed={58} speed={0.25} size={3} op={0.35} />
      {/* fase 1: buzón y contador */}
      <g opacity={1 - ph2}>
        <g transform={`translate(270 ${640 + (1 - pop(f, teT, 14)) * 60})`}>
          <rect x={-110} y={-90} width={220} height={260} rx={30} fill="#ffcc1f" stroke={OUT} strokeWidth={7} />
          <path d="M-110 -40 Q 0 -150 110 -40" fill="#ffcc1f" stroke={OUT} strokeWidth={7} />
          <rect x={-70} y={-30} width={140} height={20} rx={8} fill={OUT} />
          <text x={0} y={70} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill="#1d3f8f">VOTO</text>
          <text x={0} y={116} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill="#1d3f8f">POR CORREO</text>
          <rect x={-20} y={170} width={40} height={60} fill="#1d3f8f" stroke={OUT} strokeWidth={5} />
        </g>
        {Array.from({ length: 8 }).map((_, i) => {
          const st = miT - 10 + i * 5;
          const k = lerp(f, [st, st + 20], [0, 1], (t) => t * t);
          if (f < st || k >= 1) return null;
          return <Envelope key={i} x={lerp(k, [0, 1], [1000 - (i % 3) * 60, 270], null)} y={lerp(k, [0, 1], [520 + (i % 4) * 40, 610], null) - Math.sin(k * Math.PI) * 120} s={0.9} r={(1 - k) * 30} />;
        })}
        <Card x={720} y={760} w={520} h={190} s={pop(f, miT - 6, 11)} bg="#ffffff">
          <text x={0} y={18} textAnchor="middle" fontFamily={HEAD} fontSize={96} fill={OUT}>{fmtThousands(cnt)}</text>
          <text x={0} y={70} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={26} fill="#1d3f8f">VOTOS POR CORREO · +DE 1 MILLÓN</text>
        </Card>
        <Pill x={720} y={540} text="FIN DE CAMPAÑA 29N" s={pop(f, teT, 10)} bg="#ff2d55" size={38} />
      </g>
      {/* fase 2: denuncia y respuesta, en equilibrio */}
      <g opacity={ph2 * (1 - ph3)}>
        <g transform={`translate(540 ${560 + (1 - pop(f, juT - 4, 12)) * 30})`}>
          <path d="M-170 0 L170 0 L150 -60 L-150 -60 Z" fill="#e9edf5" stroke={OUT} strokeWidth={6} />
          {[-120, -60, 0, 60, 120].map((x) => <rect key={x} x={x - 14} y={0} width={28} height={110} fill="#e9edf5" stroke={OUT} strokeWidth={5} />)}
          <rect x={-190} y={110} width={380} height={24} fill="#d4d8e0" stroke={OUT} strokeWidth={5} />
          <text x={0} y={-18} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={24} fill={OUT}>JUNTA ELECTORAL</text>
        </g>
        <Card x={290} y={850} w={440} h={150} s={pop(f, ppT - 2, 11)} bg="#ffffff" rot={-3}>
          <text x={0} y={-12} textAnchor="middle" fontFamily={HEAD} fontSize={50} fill={OUT}>EL PP DENUNCIA</text>
          <text x={0} y={42} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={26} fill="#5a6488">"IRREGULARIDADES"</text>
        </Card>
        <Card x={790} y={850} w={440} h={150} s={pop(f, cgT - 2, 11)} bg="#ffcc1f" rot={3}>
          <text x={0} y={-12} textAnchor="middle" fontFamily={HEAD} fontSize={50} fill={OUT}>CORREOS</text>
          <text x={0} y={42} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={26} fill="#1d3f8f">DEFIENDE LAS GARANTÍAS</text>
        </Card>
        {gaT < 99999 && null}
      </g>
      {/* fase 3: jornada de reflexión */}
      <g opacity={ph3}>
        <circle cx={820} cy={560} r={60} fill="#f3f0d8" />
        <circle cx={846} cy={540} r={56} fill="#0b1436" opacity={0.95} />
        {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={rnd(i + 3) * 1080} cy={480 + rnd(i + 9) * 260} r={3} fill="#ffffff" opacity={0.4 + 0.5 * Math.abs(Math.sin(T * 0.08 + i))} />)}
        <g transform={`translate(330 ${760 + (1 - pop(f, hoT, 12)) * 60})`}>
          <path d="M-130 -60 L130 -60 L110 140 L-110 140 Z" fill="#cfe6ff" fillOpacity={0.55} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
          <rect x={-70} y={-70} width={140} height={14} rx={6} fill={OUT} />
          <Envelope x={0} y={-90 + Math.sin(T * 0.1) * 6} s={1.2} />
          <text x={0} y={70} textAnchor="middle" fontFamily={HEAD} fontSize={60} fill="#1d3f8f">29N</text>
        </g>
        <Card x={760} y={760} w={480} h={200} s={pop(f, reT - 4, 11)} bg="#ffffff">
          <text x={0} y={-22} textAnchor="middle" fontFamily={HEAD} fontSize={56} fill={OUT}>JORNADA DE</text>
          <text x={0} y={44} textAnchor="middle" fontFamily={HEAD} fontSize={56} fill="#1d3f8f">REFLEXIÓN</text>
          <text x={0} y={84} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={22} fill="#5a6488">SÁBADO · VOTO EL DOMINGO</text>
        </Card>
      </g>
    </svg>
  );
};

/* ===================== 27-11: FRACASA LA CUMBRE DEL PRESUPUESTO DE LA UE ===================== */
export const MfpUeScene: React.FC<P> = ({ f, T, seg }) => {
  const frT = wordAt(seg, 'fracasa'), cuT = wordAt(seg, 'cumbre'), prT = wordAt(seg, 'presupuesto'), liT = wordAt(seg, 'lideres');
  const loT = wordAt(seg, 'logran'), acT = wordAt(seg, 'acuerdo'), diT = wordAt(seg, 'diecisiete'), deT = wordAt(seg, 'diciembre');
  const tear = lerp(f, [acT - 2, acT + 14], [0, 1]);
  const docOut = lerp(f, [diT - 10, diT - 2], [0, 1], null);
  const seats = 27;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="mf-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#001a55" /><stop offset="0.5" stopColor="#00297a" /><stop offset="1" stopColor="#000a22" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#mf-bg)" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2 + T * 0.004;
        return <polygon key={i} points={star(540 + Math.cos(a) * 420, 720 + Math.sin(a) * 260, 18)} fill="#ffcc00" opacity={0.18} />;
      })}
      {/* mesa redonda con 27 asientos */}
      <g transform={`translate(540 ${740}) scale(${pop(f, cuT - 6, 14)})`}>
        <ellipse cx={0} cy={0} rx={380} ry={150} fill="#3a2a1a" stroke={OUT} strokeWidth={7} />
        <ellipse cx={0} cy={-8} rx={340} ry={124} fill="#5a3e24" />
        {Array.from({ length: seats }).map((_, i) => {
          const a = (i / seats) * Math.PI * 2;
          const sx = Math.cos(a) * 410, sy = Math.sin(a) * 175;
          const angry = f >= liT && rnd(i + 4) > 0.55;
          return (
            <g key={i} transform={`translate(${sx} ${sy + (angry ? Math.sin(T * 0.8 + i) * 3 : 0)})`}>
              <circle r={22} fill={angry ? '#ff5a3c' : '#9fb8ff'} stroke={OUT} strokeWidth={4} />
            </g>
          );
        })}
        {/* documento del presupuesto en el centro */}
        <g transform={`translate(0 ${-30 - docOut * 30})`} opacity={1 - docOut}>
          <g transform={`translate(${-tear * 60} ${tear * 20}) rotate(${-tear * 18})`}>
            <path d="M-130 -110 L0 -110 L-10 -40 L8 20 L-6 90 L-130 90 Z" fill="#ffffff" stroke={OUT} strokeWidth={5} />
            <text x={-64} y={-56} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill="#003399">PRESU</text>
            <text x={-64} y={-6} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill={OUT}>2028-</text>
          </g>
          <g transform={`translate(${tear * 60} ${tear * 20}) rotate(${tear * 18})`}>
            <path d="M0 -110 L130 -110 L130 90 L-6 90 L8 20 L-10 -40 Z" fill="#ffffff" stroke={OUT} strokeWidth={5} />
            <text x={64} y={-56} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill="#003399">PUESTO</text>
            <text x={64} y={-6} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill={OUT}>2034</text>
          </g>
        </g>
      </g>
      <EUFlag x={60} y={480} w={150} h={100} spin={T * 0.01} />
      <Pill x={700} y={530} text="CONSEJO EUROPEO" s={pop(f, cuT - 2, 10)} bg="#ffcc00" color={OUT} size={34} />
      <Stamp x={540} y={720} text="SIN ACUERDO" s={pop(f, acT, 8) * (1 - docOut)} color="#e3122b" rot={-8} size={70} />
      {/* calendario 17 de diciembre */}
      <g transform={`translate(540 ${720}) scale(${pop(f, diT - 4, 10)})`}>
        <rect x={-150} y={-150} width={300} height={290} rx={24} fill="#ffffff" stroke={OUT} strokeWidth={7} />
        <rect x={-150} y={-150} width={300} height={80} rx={24} fill="#e3122b" stroke={OUT} strokeWidth={7} />
        <text x={0} y={-94} textAnchor="middle" fontFamily={HEAD} fontSize={44} fill="#ffffff">DICIEMBRE</text>
        <text x={0} y={90} textAnchor="middle" fontFamily={HEAD} fontSize={170} fill={OUT}>17</text>
        {[-90, 90].map((x) => <rect key={x} x={x - 10} y={-170} width={20} height={44} rx={8} fill="#c9ced8" stroke={OUT} strokeWidth={4} />)}
      </g>
      <Pill x={540} y={930} text="NUEVO INTENTO" s={pop(f, deT, 10)} bg="#ffcc00" color={OUT} size={36} />
      {frT < 99999 && prT < 99999 && loT < 99999 && null}
    </svg>
  );
};

/* ===================== 27-11: DRON EN LETONIA ===================== */
const LatviaFlag: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill="#9e3039" />
    <rect x={x} y={y + h * 0.4} width={w} height={h * 0.2} fill="#ffffff" />
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={OUT} strokeWidth={5} />
  </g>
);
const Fighter: React.FC<{ x: number; y: number; s: number; a: number }> = ({ x, y, s, a }) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <path d="M-120 0 L-160 -6 L-160 6 Z" fill="#ffb020" opacity={0.8} />
    <path d="M-80 -8 L60 -6 Q 90 0 60 6 L-80 8 Z" fill="#8a94a8" stroke={OUT} strokeWidth={4} />
    <path d="M-10 -6 L-50 -50 L-30 -50 L20 -6 Z M-10 6 L-50 50 L-30 50 L20 6 Z" fill="#6a7488" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-70 -6 L-90 -26 L-78 -26 L-58 -6 Z M-70 6 L-90 26 L-78 26 L-58 6 Z" fill="#6a7488" stroke={OUT} strokeWidth={3} />
    <path d="M30 -5 Q 46 -3 50 0 Q 46 3 30 5 Z" fill="#7fd6ff" />
  </g>
);
export const DronLetoniaScene: React.FC<P> = ({ f, T, seg }) => {
  const alT = wordAt(seg, 'alerta'), baT = wordAt(seg, 'baltico'), drT = wordAt(seg, 'dron'), leT = wordAt(seg, 'letonia');
  const frT = wordAt(seg, 'frontera'), otT = wordAt(seg, 'otan'), caT = wordAt(seg, 'cazas'), sgT = wordAt(seg, 'sigueme');
  const map = pop(f, alT - 4, 14);
  const dK = lerp(f, [drT - 4, frT + 20], [0, 1], null);
  const jK = lerp(f, [caT - 14, caT + 34], [0, 1]);
  const dx = lerp(dK, [0, 1], [980, 760], null), dy = lerp(dK, [0, 1], [720, 700], null) + Math.sin(T * 0.3) * 4;
  const radar = (T % 45) / 45;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="dl-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a1420" /><stop offset="0.5" stopColor="#13263a" /><stop offset="1" stopColor="#03070d" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#dl-bg)" />
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${i * 80} 460 L${i * 80} 980`} stroke="#5ff0ff" strokeOpacity={0.05} strokeWidth={2} />)}
      {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M0 ${480 + i * 80} L1080 ${480 + i * 80}`} stroke="#5ff0ff" strokeOpacity={0.05} strokeWidth={2} />)}
      {/* mapa sencillo: mar Báltico, Estonia, Letonia, Lituania y Rusia */}
      <g opacity={map} transform={`translate(0 ${(1 - map) * 40})`}>
        <path d="M0 470 L250 470 Q 220 560 240 640 Q 210 760 250 960 L0 960 Z" fill="#0e3358" />
        <text x={110} y={720} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={24} fill="#7fd6ff" opacity={pop(f, baT - 4, 12)} transform="rotate(-80 110 720)">MAR BÁLTICO</text>
        <path d="M250 470 L700 470 L720 580 L250 590 Q 230 530 250 470 Z" fill="#3a4a5e" stroke={OUT} strokeWidth={5} />
        <text x={470} y={540} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill="#cfe6ff">ESTONIA</text>
        <path d="M250 590 L720 580 L760 790 L250 800 Q 220 700 250 590 Z" fill={f >= leT ? '#9e3039' : '#4a5a6e'} stroke={OUT} strokeWidth={6} />
        <text x={480} y={705} textAnchor="middle" fontFamily={HEAD} fontSize={48} fill="#ffffff" stroke={OUT} strokeWidth={5} paintOrder="stroke">LETONIA</text>
        <path d="M250 800 L760 790 L740 960 L250 960 Q 230 880 250 800 Z" fill="#3a4a5e" stroke={OUT} strokeWidth={5} />
        <text x={480} y={890} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill="#cfe6ff">LITUANIA</text>
        <path d="M700 470 L1080 470 L1080 960 L740 960 L760 790 L720 580 Z" fill="#5a2a2a" stroke={OUT} strokeWidth={5} />
        <text x={930} y={560} textAnchor="middle" fontFamily={HEAD} fontSize={38} fill="#ffb3a8">RUSIA</text>
        {/* frontera que parpadea */}
        <path d="M700 470 L720 580 L760 790 L740 960" fill="none" stroke="#ff3b30" strokeWidth={8} strokeDasharray="20 12" opacity={f >= frT ? 0.5 + 0.5 * Math.sin(T * 0.4) : 0.3} />
      </g>
      {/* dron con radar */}
      {f >= drT - 4 && (
        <g transform={`translate(${dx} ${dy})`}>
          <circle r={30 + radar * 120} fill="none" stroke="#ff3b30" strokeWidth={4} opacity={1 - radar} />
          <path d="M-30 0 L30 0 M0 -16 L0 16" stroke={OUT} strokeWidth={10} strokeLinecap="round" />
          <path d="M-30 0 L30 0 M0 -16 L0 16" stroke="#c9ced8" strokeWidth={5} strokeLinecap="round" />
          {[[-30, 0], [30, 0], [0, -16], [0, 16]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={16 * Math.abs(Math.cos(T * 1.3 + i))} ry={4} fill="#ffffff" opacity={0.8} />)}
          <circle r={8} fill="#ff3b30" />
        </g>
      )}
      {/* cazas de la OTAN */}
      {f >= caT - 14 && (
        <g>
          <Fighter x={lerp(jK, [0, 1], [-200, 600], null)} y={lerp(jK, [0, 1], [900, 790], null)} s={1.2} a={-8} />
          <Fighter x={lerp(jK, [0, 1], [-320, 500], null)} y={lerp(jK, [0, 1], [960, 850], null)} s={1.0} a={-8} />
        </g>
      )}
      <NatoBadge x={140} y={530} s={pop(f, otT - 4, 10)} r={60} />
      <g transform={`translate(860 870) scale(${pop(f, leT - 2, 10)})`}><LatviaFlag x={-80} y={-50} w={160} h={100} /></g>
      <Pill x={540} y={940} text="DESPEGAN LOS CAZAS DE LA OTAN" s={pop(f, caT, 10) * (1 - lerp(f, [sgT - 4, sgT], [0, 1], null))} bg="#0b2a6b" size={32} />
      <Pill x={540} y={940} text="SÍGUEME PARA MÁS" s={pop(f, sgT, 9)} bg="#ff2d55" size={40} />
    </svg>
  );
};

/* ===================== 28-11: HOY, ELECCIONES GENERALES ===================== */
const PollingStation: React.FC<{ x: number; y: number; s: number; T: number; open: number }> = ({ x, y, s, T, open }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={8} rx={330} ry={20} fill="#000" opacity={0.35} />
    <rect x={-300} y={-260} width={600} height={260} fill="#e9dcc4" stroke={OUT} strokeWidth={7} />
    <path d="M-330 -260 L0 -360 L330 -260 Z" fill="#b8563a" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-250} y={-238} width={500} height={50} rx={8} fill="#1e3c8f" stroke={OUT} strokeWidth={5} />
    <text x={0} y={-202} textAnchor="middle" fontFamily={HEAD} fontSize={36} fill="#ffffff" letterSpacing={3}>COLEGIO ELECTORAL</text>
    {[-220, -120, 120, 220].map((wx) => (
      <g key={wx}>
        <rect x={wx - 36} y={-170} width={72} height={86} rx={6} fill={open > 0.5 ? '#ffe38a' : '#3a4a6a'} stroke={OUT} strokeWidth={5} />
        <path d={`M${wx} -170 L${wx} -84 M${wx - 36} -127 L${wx + 36} -127`} stroke={OUT} strokeWidth={4} />
      </g>
    ))}
    {/* puerta que se abre */}
    <rect x={-60} y={-150} width={120} height={150} fill="#ffe9a8" stroke={OUT} strokeWidth={6} />
    <g transform={`translate(-60 0) scale(${1 - open * 0.8} 1)`}>
      <rect x={0} y={-150} width={60} height={150} fill="#6b3e1f" stroke={OUT} strokeWidth={5} />
    </g>
    <g transform={`translate(60 0) scale(${-(1 - open * 0.8)} 1)`}>
      <rect x={0} y={-150} width={60} height={150} fill="#6b3e1f" stroke={OUT} strokeWidth={5} />
    </g>
    {/* mástiles con banderas */}
    {[-1, 1].map((d) => (
      <g key={d} transform={`translate(${d * 340} 0)`}>
        <path d="M0 0 L0 -330" stroke="#c9ced8" strokeWidth={8} />
        <path d={`M0 -330 Q 40 ${-340 + Math.sin(T * 0.15 + d) * 8} 90 -330 L90 -270 Q 40 ${-280 + Math.sin(T * 0.15 + d) * 8} 0 -270 Z`} fill={d < 0 ? '#c60b1e' : '#003399'} stroke={OUT} strokeWidth={4} />
        <path d={`M0 -315 Q 40 ${-325 + Math.sin(T * 0.15 + d) * 8} 90 -315 L90 -285 Q 40 ${-295 + Math.sin(T * 0.15 + d) * 8} 0 -285 Z`} fill={d < 0 ? '#ffc400' : 'none'} />
      </g>
    ))}
  </g>
);
const Envelope2: React.FC<{ x: number; y: number; s: number; r?: number; fill?: string }> = ({ x, y, s, r = 0, fill = '#ffffff' }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-50} y={-32} width={100} height={64} rx={6} fill={fill} stroke={OUT} strokeWidth={4} />
    <path d="M-50 -32 L0 6 L50 -32" fill="none" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
  </g>
);
export const DiaUrnasScene: React.FC<P> = ({ f, T, seg }) => {
  const voT = wordAt(seg, 'votamos'), trT = wordAt(seg, 'treinta'), urT = wordAt(seg, 'urnas'), geT = wordAt(seg, 'generales');
  const unT = wordAt(seg, 'uno'), prT = wordAt(seg, 'primera'), coT = wordAt(seg, 'colegios'), nuT = wordAt(seg, 'nueve');
  const inT = wordAt(seg, 'interior'), apT = wordAt(seg, 'aplicacion');
  const voters = lerp(f, [trT - 2, trT + 34], [0, 38.6]);
  const dawn = lerp(f, [0, coT + 20], [0, 1], null);
  const open = lerp(f, [nuT, nuT + 16], [0, 1]);
  const ph2 = lerp(f, [inT - 8, inT + 2], [0, 1], null);
  const clockA = lerp(f, [coT - 6, nuT + 4], [-150, 0]);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="du-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b2a6b" /><stop offset="0.45" stopColor="#7a4a8c" /><stop offset="0.75" stopColor="#ffb36b" /><stop offset="1" stopColor="#2a1a2a" />
        </linearGradient>
        <radialGradient id="du-sun"><stop offset="0" stopColor="#fff2b0" stopOpacity={0.95} /><stop offset="1" stopColor="#ffb36b" stopOpacity={0} /></radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#du-bg)" />
      {/* sol que sale */}
      <circle cx={540} cy={lerp(dawn, [0, 1], [980, 700], null)} r={260} fill="url(#du-sun)" />
      <circle cx={540} cy={lerp(dawn, [0, 1], [980, 700], null)} r={70} fill="#fff2b0" opacity={0.9} />
      <Particles T={T} n={26} color="#ffffff" seed={451} speed={0.08} size={2.5} op={0.4} />
      {/* skyline */}
      <path d="M0 900 L0 820 L70 820 L70 780 L140 780 L140 840 L220 840 L220 760 L260 740 L300 760 L300 850 L780 850 L780 770 L850 770 L850 720 L900 720 L900 800 L980 800 L980 760 L1080 760 L1080 900 Z" fill="#2a1a3a" opacity={0.7} />
      <rect x={0} y={900} width={1080} height={180} fill="#3a2a3a" />
      <rect x={0} y={896} width={1080} height={10} fill="#5a4a5a" />
      {/* fase 1: colegio, urna y contador */}
      <g opacity={1 - ph2}>
        <PollingStation x={580} y={900} s={0.82 * pop(f, voT - 4, 12)} T={T} open={open} />
        {/* gente en fila */}
        {Array.from({ length: 7 }).map((_, i) => {
          const walk = lerp(f, [nuT + i * 4, nuT + 60 + i * 4], [0, 1]);
          const px = 990 - i * 52 - walk * 300;
          const c = ['#e3122b', '#1e5bd8', '#2aa84a', '#ffb020', '#8a4fff', '#00a5a8', '#ff6fa8'][i];
          return (
            <g key={i} opacity={pop(f, urT + i * 2, 12) * (px > 620 ? 1 : Math.max(0, (px - 560) / 60))} transform={`translate(${px} ${940 + Math.abs(Math.sin(T * 0.25 + i)) * -5})`}>
              <circle cx={0} cy={-62} r={16} fill="#2a2030" stroke={OUT} strokeWidth={3} />
              <path d="M-20 -42 L20 -42 L22 6 L-22 6 Z" fill={c} stroke={OUT} strokeWidth={3} />
              <path d="M-10 6 L-12 32 M10 6 L12 32" stroke="#2a2030" strokeWidth={9} strokeLinecap="round" />
              <Envelope2 x={22} y={-20} s={0.3} />
            </g>
          );
        })}
        {/* contador de electores */}
        <Card x={270} y={540} w={440} h={160} s={pop(f, trT - 4, 12)} bg="#ffffff">
          <text x={0} y={22} textAnchor="middle" fontFamily={HEAD} fontSize={96} fill={OUT}>{voters.toFixed(1).replace('.', ',')} M</text>
          <text x={0} y={62} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={24} fill="#1e3c8f">LLAMADOS A VOTAR</text>
        </Card>
        <Pill x={290} y={665} text="1,6 M POR PRIMERA VEZ" s={pop(f, prT - 3, 10)} bg="#ffc400" color={OUT} size={32} />
        {/* reloj */}
        <g transform={`translate(850 560) scale(${0.85 * pop(f, coT - 4, 12)})`}>
          <circle r={96} fill="#ffffff" stroke={OUT} strokeWidth={7} />
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return <path key={i} d={`M${Math.sin(a) * 74} ${-Math.cos(a) * 74} L${Math.sin(a) * 86} ${-Math.cos(a) * 86}`} stroke={OUT} strokeWidth={i % 3 ? 3 : 7} />;
          })}
          <path d={`M0 0 L${Math.sin(((270 + clockA * 0.08) * Math.PI) / 180) * 48} ${-Math.cos(((270 + clockA * 0.08) * Math.PI) / 180) * 48}`} stroke={OUT} strokeWidth={10} strokeLinecap="round" />
          <path d={`M0 0 L${Math.sin((clockA * 2 * Math.PI) / 180) * 70} ${-Math.cos((clockA * 2 * Math.PI) / 180) * 70}`} stroke="#e3122b" strokeWidth={6} strokeLinecap="round" />
          <circle r={9} fill={OUT} />
          <g opacity={pop(f, nuT, 10)}><Pill x={0} y={140} text="9:00 H" s={pop(f, nuT, 10)} bg="#e3122b" size={36} /></g>
        </g>
      </g>
      {/* fase 2: resultados en directo, en móvil y web */}
      <g opacity={ph2}>
        <g transform={`translate(360 720) scale(${pop(f, inT - 4, 12)}) rotate(-4)`}>
          <rect x={-150} y={-250} width={300} height={500} rx={44} fill="#14151c" stroke={OUT} strokeWidth={8} />
          <rect x={-128} y={-220} width={256} height={440} rx={26} fill="#f4f7ff" />
          <rect x={-128} y={-220} width={256} height={70} rx={26} fill="#1e3c8f" />
          <text x={0} y={-176} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill="#ffffff" letterSpacing={2}>RESULTADOS</text>
          {[0, 1, 2, 3, 4].map((i) => {
            const w = 30 + 170 * rnd(i * 7 + 3) * lerp(f, [inT + i * 3, inT + 40 + i * 3], [0, 1]);
            return (
              <g key={i}>
                <rect x={-104} y={-120 + i * 62} width={208} height={36} rx={10} fill="#dfe5f2" />
                <rect x={-104} y={-120 + i * 62} width={w} height={36} rx={10} fill={['#7a8496', '#9aa3b4', '#5f6a80', '#b3bac8', '#8a93a6'][i]} />
              </g>
            );
          })}
          <circle cx={92} cy={-186} r={10} fill="#ff3b4e" opacity={0.5 + 0.5 * Math.sin(T * 0.4)} />
          <rect x={-40} y={226} width={80} height={8} rx={4} fill="#3a3f4c" />
        </g>
        {/* portátil / web */}
        <g transform={`translate(780 700) scale(${pop(f, apT - 14, 12) * 0.9})`}>
          <rect x={-170} y={-150} width={340} height={220} rx={18} fill="#14151c" stroke={OUT} strokeWidth={7} />
          <rect x={-150} y={-130} width={300} height={180} rx={10} fill="#f4f7ff" />
          <text x={0} y={-88} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={22} fill="#1e3c8f">29-N · ESCRUTINIO</text>
          <path d="M-120 20 A 120 120 0 0 1 120 20" fill="none" stroke="#dfe5f2" strokeWidth={40} />
          <path d="M-120 20 A 120 120 0 0 1 120 20" fill="none" stroke="#7a8496" strokeWidth={40} strokeDasharray={`${lerp(f, [apT - 10, apT + 40], [0, 377])} 400`} />
          <path d="M-210 70 L210 70 L180 100 L-180 100 Z" fill="#3a3f4c" stroke={OUT} strokeWidth={6} />
        </g>
        <Pill x={540} y={950} text="RESULTADOS EN DIRECTO" s={pop(f, inT, 10)} bg="#ffc400" color={OUT} size={40} />
      </g>
    </svg>
  );
};

/* ===================== 28-11: EL MED EMRE, REMOLCADO A CARTAGENA ===================== */
const CapsizedHull: React.FC<{ x: number; y: number; s: number; T: number }> = ({ x, y, s, T }) => (
  <g transform={`translate(${x} ${y}) rotate(${-4 + Math.sin(T * 0.05) * 1.5}) scale(${s})`}>
    <path d="M-150 0 Q -140 -40 -100 -50 L120 -50 Q 150 -40 152 0 Z" fill="#a8332a" stroke={OUT} strokeWidth={5} />
    <path d="M-120 -50 L120 -50 L110 -58 L-110 -58 Z" fill="#5a1a14" stroke={OUT} strokeWidth={4} />
    <path d="M-150 0 L152 0 L150 -10 L-148 -10 Z" fill="#20242e" />
    <text x={0} y={-18} textAnchor="middle" fontFamily={HEAD} fontSize={22} fill="#ffffff" opacity={0.85}>MED EMRE</text>
  </g>
);
export const RemolqueScene: React.FC<P> = ({ f, T, seg }) => {
  const meT = wordAt(seg, 'med'), ibT = wordAt(seg, 'ibiza'), siT = wordAt(seg, 'siete'), reT = wordAt(seg, 'remolcado');
  const caT = wordAt(seg, 'cartagena'), noT = wordAt(seg, 'nudos'), muT = wordAt(seg, 'murcia'), rcT = wordAt(seg, 'recurrira');
  const tsT = wordAt(seg, 'tribunal'), maT = wordAt(seg, 'madrid'), frT = wordAt(seg, 'frenar');
  const ph2 = lerp(f, [muT - 8, muT + 2], [0, 1], null);
  const prog = lerp(f, [reT, muT + 200], [0, 1], null);
  const tank = lerp(f, [siT - 2, siT + 24], [0, 7000]);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="rq-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a7bd5" /><stop offset="0.42" stopColor="#9fd0ff" /><stop offset="0.43" stopColor="#1b5d8f" /><stop offset="1" stopColor="#06223a" />
        </linearGradient>
        <radialGradient id="rq-oil"><stop offset="0" stopColor="#2a1f3a" stopOpacity="0.7" /><stop offset="1" stopColor="#2a1f3a" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#rq-bg)" />
      {/* nubes */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${((i * 420 + T * 0.4) % 1400) - 200} ${500 + i * 40})`} opacity={0.8}>
          <ellipse cx={0} cy={0} rx={90} ry={26} fill="#ffffff" /><ellipse cx={40} cy={-16} rx={50} ry={26} fill="#ffffff" />
        </g>
      ))}
      {/* olas */}
      {Array.from({ length: 10 }).map((_, i) => {
        const y = 830 + i * 24;
        let d = `M-20 ${y}`;
        for (let x = -20; x <= 1100; x += 40) d += ` L${x} ${y + Math.sin(x * 0.015 + T * 0.08 + i) * (4 + i * 0.8)}`;
        return <path key={i} d={d} fill="none" stroke="#ffffff" strokeOpacity={0.12 + i * 0.015} strokeWidth={3} />;
      })}
      {/* fase 1: el remolque */}
      <g opacity={1 - ph2 * 0.75}>
        {/* estela de fuel tras el casco */}
        <ellipse cx={150} cy={865} rx={200} ry={30} fill="url(#rq-oil)" opacity={pop(f, reT, 16)} />
        <g transform={`translate(${lerp(f, [reT - 6, reT + 20], [-200, 0])} 0)`}>
          <CapsizedHull x={330} y={850 + Math.sin(T * 0.1) * 4} s={1.6 * pop(f, meT - 4, 12)} T={T} />
          {/* cabo de remolque */}
          <path d={`M575 835 Q 680 ${860 + Math.sin(T * 0.2) * 8} 760 835`} fill="none" stroke="#ffcc1f" strokeWidth={6} opacity={pop(f, reT, 10)} />
          <g opacity={pop(f, reT - 2, 12)}><Salvamar x={880} y={830 + Math.sin(T * 0.14 + 1) * 5} s={1.3} T={T} /></g>
        </g>
        {/* espuma del remolcador */}
        {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={960 + i * 16} cy={850 + Math.sin(T * 0.3 + i) * 3} r={6 + i} fill="#ffffff" opacity={0.4 * pop(f, reT, 10)} />)}
        <Pill x={300} y={950} text={`${fmtThousands(tank)} T DE GASÓLEO`} s={pop(f, siT - 3, 10)} bg="#ffb020" color={OUT} size={36} />
        <Pill x={820} y={950} text="2 NUDOS" s={pop(f, noT - 6, 10)} bg="#ffffff" color={OUT} size={36} />
      </g>
      {/* mapa Ibiza → Cartagena */}
      <g transform={`translate(${lerp(ph2, [0, 1], [540, 300])} ${lerp(ph2, [0, 1], [600, 650])}) scale(${pop(f, ibT - 4, 12) * lerp(ph2, [0, 1], [1, 1.05])})`}>
        <rect x={-260} y={-110} width={520} height={220} rx={22} fill="#0b1830" stroke="#7fd6ff" strokeWidth={4} opacity={0.95} />
        {/* costa peninsular */}
        <path d="M-260 -110 L-150 -110 Q -120 -60 -140 -20 Q -170 30 -200 60 Q -230 90 -260 100 Z" fill="#e9dcb8" stroke={OUT} strokeWidth={4} />
        <circle cx={-180} cy={50} r={10} fill="#ffcc1f" stroke={OUT} strokeWidth={3} />
        <text x={-150} y={92} textAnchor="middle" fontFamily={HEAD} fontSize={26} fill="#ffcc1f" opacity={pop(f, caT - 3, 10)}>CARTAGENA</text>
        <path d="M150 -50 Q 175 -68 200 -50 Q 205 -24 178 -18 Q 150 -24 150 -50 Z" fill="#e9dcb8" stroke={OUT} strokeWidth={4} />
        <text x={176} y={16} textAnchor="middle" fontFamily={HEAD} fontSize={24} fill="#ffffff">IBIZA</text>
        <path d="M150 -30 Q 0 -10 -170 46" fill="none" stroke="#ffffff" strokeWidth={4} strokeDasharray="10 9" opacity={pop(f, caT - 3, 10)} />
        {(() => {
          const t = prog;
          const px = (1 - t) * (1 - t) * 150 + 2 * (1 - t) * t * 0 + t * t * -170;
          const py = (1 - t) * (1 - t) * -30 + 2 * (1 - t) * t * -10 + t * t * 46;
          return <circle cx={px} cy={py} r={11 + 3 * Math.sin(T * 0.3)} fill="#ff3b4e" stroke={OUT} strokeWidth={3} opacity={pop(f, reT, 10)} />;
        })()}
      </g>
      {/* fase 2: el recurso */}
      <g opacity={ph2}>
        <g transform={`translate(800 650) scale(${pop(f, rcT - 2, 12) * 0.95})`}>
          <rect x={-150} y={-130} width={300} height={260} rx={20} fill="#ffffff" stroke={OUT} strokeWidth={6} />
          <path d="M-90 -40 L90 -40 L80 -60 L0 -100 L-80 -60 Z" fill="#c9ced8" stroke={OUT} strokeWidth={4} />
          {[-60, -20, 20, 60].map((cx) => <rect key={cx} x={cx - 8} y={-38} width={16} height={60} fill="#e4e8ef" stroke={OUT} strokeWidth={3} />)}
          <rect x={-100} y={22} width={200} height={14} fill="#c9ced8" stroke={OUT} strokeWidth={3} />
          <text x={0} y={76} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill={OUT} opacity={pop(f, tsT - 2, 10)}>TSJ MADRID</text>
          <text x={0} y={108} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={20} fill="#5a6488" opacity={pop(f, maT, 10)}>RECURSO URGENTE</text>
        </g>
        <Stamp x={800} y={880} text="MURCIA DICE NO" s={pop(f, frT - 4, 9)} color="#c4001f" size={44} />
      </g>
    </svg>
  );
};

/* ===================== 28-11: IRÁN AMENAZA CON ROMPER EL BLOQUEO ===================== */
const Warship: React.FC<{ x: number; y: number; s: number; flip?: boolean }> = ({ x, y, s, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-130 0 L140 0 L118 34 L-120 34 Z" fill="#6a7486" stroke={OUT} strokeWidth={5} />
    <path d="M-80 0 L-70 -34 L40 -34 L60 0 Z" fill="#8892a6" stroke={OUT} strokeWidth={4} />
    <rect x={-40} y={-70} width={50} height={36} fill="#9aa3b4" stroke={OUT} strokeWidth={4} />
    <path d="M-15 -70 L-15 -104 M-30 -92 L0 -92" stroke={OUT} strokeWidth={4} />
    <path d="M70 -6 L118 -16" stroke={OUT} strokeWidth={6} strokeLinecap="round" />
  </g>
);
const FastBoat: React.FC<{ x: number; y: number; s: number; T: number }> = ({ x, y, s, T }) => (
  <g transform={`translate(${x} ${y + Math.sin(T * 0.4 + x) * 3}) scale(${s})`}>
    <path d="M-50 0 L54 0 L40 16 L-44 16 Z" fill="#e8ecf4" stroke={OUT} strokeWidth={4} />
    <rect x={-20} y={-16} width={30} height={16} fill="#3a4a3a" stroke={OUT} strokeWidth={3} />
    <path d="M-60 12 Q -90 8 -110 16" stroke="#ffffff" strokeWidth={5} fill="none" opacity={0.7} />
  </g>
);
export const BloqueoScene: React.FC<P> = ({ f, T, seg }) => {
  const orT = wordAt(seg, 'ormuz'), irT = wordAt(seg, 'iran'), doT = wordAt(seg, 'dos');
  const peT = wordAt(seg, 'petroleros'), miT = wordAt(seg, 'minas'), veT = wordAt(seg, 'verificacion'), arT = wordAt(seg, 'armada');
  const opT = wordAt(seg, 'operaciones'), blT = wordAt(seg, 'bloqueo'), esT = wordAt(seg, 'estados');
  const ph2 = lerp(f, [arT - 8, arT + 2], [0, 1], null);
  const boom1 = lerp(f, [miT, miT + 10], [0, 1]);
  const boom2 = lerp(f, [miT + 8, miT + 18], [0, 1]);
  const rush = lerp(f, [opT - 4, blT + 30], [0, 1]);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="bq-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#120409" /><stop offset="0.45" stopColor="#2a0d14" /><stop offset="0.5" stopColor="#0b1a2c" /><stop offset="1" stopColor="#02060c" />
        </linearGradient>
        <radialGradient id="bq-boom"><stop offset="0" stopColor="#fff2b0" /><stop offset="0.4" stopColor="#ff8a1f" /><stop offset="1" stopColor="#ff3b1f" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#bq-bg)" />
      <Particles T={T} n={30} color="#ff9a6a" seed={717} speed={0.05} size={2} op={0.35} />
      {/* mapa del estrecho: Irán arriba, Omán abajo */}
      <g opacity={pop(f, orT - 6, 16)}>
        <path d="M0 470 L1080 470 L1080 600 Q 900 640 760 620 Q 600 600 480 640 Q 300 690 0 660 Z" fill="#3a2f26" stroke={OUT} strokeWidth={5} />
        <path d="M820 1070 L820 960 Q 860 900 920 900 Q 980 920 1000 950 L1080 950 L1080 1070 Z" fill="#3a2f26" stroke={OUT} strokeWidth={5} />
        <text x={270} y={600} fontFamily={HEAD} fontSize={44} fill="#e9dcb8" opacity={0.85}>IRÁN</text>
        <text x={960} y={1000} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill="#e9dcb8" opacity={0.85}>OMÁN</text>
        <g transform="translate(150 548)"><IranFlag x={0} y={0} w={90} h={54} /></g>
        <text opacity={0.6 * (1 - ph2)} x={560} y={700} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={26} fill="#7fd6ff" letterSpacing={6}>ESTRECHO DE ORMUZ</text>
      </g>
      {/* fase 1: los dos petroleros contra las minas */}
      <g opacity={1 - ph2 * 0.85}>
        <Tanker x={330} y={850} s={0.9 * pop(f, peT - 4, 12)} burn={boom1} T={T} />
        <Tanker x={760} y={760} s={0.7 * pop(f, peT, 12)} burn={boom2} T={T + 11} flip />
        <Mine x={420} y={900} s={0.9 * pop(f, doT, 12) * (1 - boom1)} T={T} />
        <Mine x={700} y={800} s={0.75 * pop(f, doT + 3, 12) * (1 - boom2)} T={T} />
        <circle cx={420} cy={880} r={160 * boom1} fill="url(#bq-boom)" opacity={1 - boom1 * 0.7} />
        <circle cx={700} cy={780} r={130 * boom2} fill="url(#bq-boom)" opacity={1 - boom2 * 0.7} />
        <Pill x={240} y={955} text="2 PETROLEROS" s={pop(f, peT - 2, 10)} bg="#e3122b" size={36} />
        <Stamp x={640} y={955} text="SIN VERIFICAR" s={pop(f, veT - 4, 9)} color="#ffb020" size={36} rot={-5} />
      </g>
      {/* fase 2: línea de bloqueo y lanchas iraníes */}
      <g opacity={ph2}>
        <path d="M60 740 L1020 740" stroke="#7fd6ff" strokeWidth={6} strokeDasharray="22 14" opacity={0.85} />
        <text x={540} y={895} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill="#7fd6ff" stroke={OUT} strokeWidth={5} paintOrder="stroke" opacity={pop(f, blT - 2, 10)}>LÍNEA DEL BLOQUEO NAVAL DE EE. UU.</text>
        {[220, 540, 860].map((x, i) => <Warship key={x} x={x} y={815 + Math.sin(T * 0.06 + i) * 4} s={0.75 * pop(f, esT - 6 + i * 3, 12)} />)}
        <g transform="translate(960 760)" opacity={pop(f, esT, 10)}><USFlag x={-45} y={0} w={80} h={48} /></g>
        {[0, 1, 2, 3].map((i) => (
          <FastBoat key={i} x={180 + i * 230} y={lerp(rush, [0, 1], [680, 715]) - (i % 2) * 14} s={0.8 * pop(f, arT + i * 3, 12)} T={T} />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${180 + i * 230 + 40} ${700} L${180 + i * 230 + 40} ${700 + 36 * rush}`} stroke="#ff3b4e" strokeWidth={5} strokeDasharray="6 6" opacity={0.7 * rush} markerEnd="" />
        ))}
        <Pill x={540} y={955} text="IRÁN AMENAZA CON ROMPERLO" s={pop(f, opT - 2, 10)} bg="#e3122b" size={40} />
      </g>
    </svg>
  );
};

/* ===================== 28-11: TAIWÁN VOTA SÍ A LA ENERGÍA NUCLEAR ===================== */
const CoolingTower: React.FC<{ x: number; y: number; s: number; T: number; steam: number }> = ({ x, y, s, T, steam }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 5 }).map((_, i) => {
      const g = (T * 0.8 + i * 18) % 90;
      return <circle key={i} cx={Math.sin(g * 0.06 + i) * 20} cy={-200 - g * 1.6} r={30 + g * 0.6} fill="#ffffff" opacity={steam * 0.55 * (1 - g / 90)} />;
    })}
    <path d="M-90 0 Q -50 -100 -70 -200 L70 -200 Q 50 -100 90 0 Z" fill="#d4d8e0" stroke={OUT} strokeWidth={6} />
    <path d="M-70 -200 L70 -200" stroke={OUT} strokeWidth={6} />
    <path d="M-60 -150 Q 0 -140 60 -150" fill="none" stroke="#a8aebb" strokeWidth={5} />
    <path d="M-80 -40 Q 0 -30 80 -40" fill="none" stroke="#a8aebb" strokeWidth={5} />
  </g>
);
export const TaiwanScene: React.FC<P> = ({ f, T, seg }) => {
  const taT = wordAt(seg, 'taiwan'), siT = wordAt(seg, 'si'), nuT = wordAt(seg, 'nuclear'), reT = wordAt(seg, 'referendum');
  const loT = wordAt(seg, 'locales'), s2T = wordAt(seg, 'si', 1), ciT = wordAt(seg, 'cinco'), miT = wordAt(seg, 'minimo');
  const ceT = wordAt(seg, 'cerrar'), rcT = wordAt(seg, 'reactor'), sgT = wordAt(seg, 'sigueme');
  const ph2 = lerp(f, [reT - 8, reT + 2], [0, 1], null);
  const ph3 = lerp(f, [ceT - 8, ceT + 2], [0, 1], null);
  const yes = lerp(f, [s2T - 2, ciT + 20], [0, 5.04]);
  const no = lerp(f, [s2T - 2, ciT + 20], [0, 3.17]);
  const atomA = T * 3;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="tw-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#062a2a" /><stop offset="0.55" stopColor="#0d4a4a" /><stop offset="1" stopColor="#031414" />
        </linearGradient>
        <radialGradient id="tw-glow"><stop offset="0" stopColor="#7dffb0" stopOpacity={0.45} /><stop offset="1" stopColor="#7dffb0" stopOpacity={0} /></radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#tw-bg)" />
      <Particles T={T} n={36} color="#7dffb0" seed={909} speed={0.12} size={2.5} op={0.4} />
      {/* fase 1: la isla y el átomo */}
      <g opacity={1 - ph2}>
        <circle cx={540} cy={720} r={320} fill="url(#tw-glow)" />
        <g transform={`translate(400 700) scale(${pop(f, taT - 4, 12)})`}>
          <path d="M40 -220 Q 90 -200 80 -120 Q 70 -20 40 80 Q 10 170 -30 210 Q -60 170 -70 80 Q -80 -40 -40 -150 Q -10 -220 40 -220 Z" fill="#7cc07a" stroke={OUT} strokeWidth={7} />
          <path d="M20 -170 Q 30 -60 0 80" fill="none" stroke="#4f8f4d" strokeWidth={10} strokeLinecap="round" />
          <text x={-100} y={20} textAnchor="end" fontFamily={HEAD} fontSize={52} fill="#ffffff" stroke={OUT} strokeWidth={6} paintOrder="stroke">TAIWÁN</text>
        </g>
        {/* átomo */}
        <g transform={`translate(740 690) scale(${pop(f, nuT - 4, 12)})`}>
          {[0, 60, 120].map((r) => (
            <ellipse key={r} rx={150} ry={50} fill="none" stroke="#7dffb0" strokeWidth={8} transform={`rotate(${r + atomA * 0.2})`} />
          ))}
          {[0, 60, 120].map((r, i) => {
            const a = ((atomA * (1 + i * 0.3)) * Math.PI) / 180;
            const ex = Math.cos(a) * 150, ey = Math.sin(a) * 50;
            const rr = ((r + atomA * 0.2) * Math.PI) / 180;
            return <circle key={r} cx={ex * Math.cos(rr) - ey * Math.sin(rr)} cy={ex * Math.sin(rr) + ey * Math.cos(rr)} r={14} fill="#ffffff" stroke={OUT} strokeWidth={3} />;
          })}
          <circle r={36} fill="#ffd23f" stroke={OUT} strokeWidth={6} />
        </g>
        <Stamp x={740} y={930} text="¡SÍ!" s={pop(f, siT, 9)} color="#1d9a4a" size={60} />
      </g>
      {/* fase 2: el recuento */}
      <g opacity={ph2 * (1 - ph3)}>
        <Card x={540} y={700} w={900} h={440} s={pop(f, reT - 4, 12)} bg="#ffffff">
          <text x={0} y={-160} textAnchor="middle" fontFamily={HEAD} fontSize={44} fill={OUT}>REFERÉNDUM NUCLEAR</text>
          <text x={0} y={-122} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={22} fill="#5a6488" opacity={pop(f, loT - 2, 10)}>JUNTO A LAS ELECCIONES LOCALES</text>
          {/* barras horizontales */}
          <text x={-390} y={-38} fontFamily={HEAD} fontSize={44} fill="#1d9a4a">SÍ</text>
          <rect x={-310} y={-80} width={660} height={60} rx={12} fill="#e8edf3" />
          <rect x={-310} y={-80} width={(yes / 7) * 660} height={60} rx={12} fill="#1d9a4a" />
          <text x={-300 + (yes / 7) * 660} y={-36} fontFamily={HEAD} fontSize={36} fill={OUT}>{yes.toFixed(2).replace('.', ',')} M</text>
          <text x={-390} y={52} fontFamily={HEAD} fontSize={44} fill="#c4001f">NO</text>
          <rect x={-310} y={10} width={660} height={60} rx={12} fill="#e8edf3" />
          <rect x={-310} y={10} width={(no / 7) * 660} height={60} rx={12} fill="#c4001f" />
          <text x={-300 + (no / 7) * 660} y={54} fontFamily={HEAD} fontSize={36} fill={OUT}>{no.toFixed(2).replace('.', ',')} M</text>
          {/* umbral */}
          <g opacity={pop(f, miT - 4, 10)}>
            <path d={`M${-310 + (5 / 7) * 660} -100 L${-310 + (5 / 7) * 660} 96`} stroke="#ffb020" strokeWidth={6} strokeDasharray="12 8" />
            <text x={-310 + (5 / 7) * 660} y={136} textAnchor="middle" fontFamily={HEAD} fontSize={32} fill="#c97a00">MÍNIMO: 5 M</text>
          </g>
          {yes >= 5 && <text x={0} y={190} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill="#1d9a4a">✔ APROBADO</text>}
        </Card>
      </g>
      {/* fase 3: la central que cerró */}
      <g opacity={ph3}>
        <rect x={0} y={880} width={1080} height={200} fill="#0a2a1a" />
        <CoolingTower x={360} y={900} s={1.25 * pop(f, ceT - 4, 12)} T={T} steam={f >= sgT - 20 ? lerp(f, [sgT - 20, sgT + 10], [0, 1]) : 0} />
        <g transform={`translate(690 830) scale(${pop(f, rcT - 4, 12)})`}>
          <rect x={-140} y={-90} width={280} height={90} fill="#c9ced8" stroke={OUT} strokeWidth={6} />
          <path d="M-100 -90 Q 0 -200 100 -90 Z" fill="#e4e8ef" stroke={OUT} strokeWidth={6} />
          <text x={0} y={-30} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill={OUT}>MAANSHAN</text>
        </g>
        <Card x={540} y={560} w={640} h={140} s={pop(f, rcT - 2, 12)} bg="#ffffff">
          <text x={0} y={-6} textAnchor="middle" fontFamily={HEAD} fontSize={50} fill={OUT}>ÚLTIMO REACTOR</text>
          <text x={0} y={42} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={26} fill="#c4001f">APAGADO EN MAYO DE 2025</text>
        </Card>
        <Pill x={540} y={960} text="¿VUELVE LO NUCLEAR?" s={pop(f, rcT + 6, 10)} bg="#7dffb0" color={OUT} size={40} />
      </g>
    </svg>
  );
};

/* ===================== SEMANAL 29-11: ESCRUTINIO DEL 29-N ===================== */
// datos del escrutinio (se actualizan antes de renderizar)
export const ESC = { pct: '20', pp: 130, psoe: 114, vox: 46, fa: 14 };
const HEMI = (() => {
  const rows = 9, r0 = 150, r1 = 360, total = 350;
  const radii = Array.from({ length: rows }, (_, i) => r0 + (i * (r1 - r0)) / (rows - 1));
  const sum = radii.reduce((a, b) => a + b, 0);
  const counts = radii.map((r) => Math.round((r / sum) * total));
  counts[rows - 1] += total - counts.reduce((a, b) => a + b, 0);
  const pts: { x: number; y: number; a: number }[] = [];
  radii.forEach((r, i) => {
    const n = counts[i];
    for (let k = 0; k < n; k++) {
      const a = Math.PI - (k / (n - 1)) * Math.PI;
      pts.push({ x: Math.cos(a) * r, y: -Math.sin(a) * r, a });
    }
  });
  return pts.sort((p, q) => q.a - p.a);
})();
export const EscrutinioScene: React.FC<P> = ({ f, T, seg }) => {
  const voT = wordAt(seg, 'voto'), paT = wordAt(seg, 'participacion'), seT = wordAt(seg, 'sesenta'), esT = wordAt(seg, 'recuento');
  const ppT = wordAt(seg, 'pp'), gaT = wordAt(seg, 'gana'), vxT = wordAt(seg, 'vox'), abT = wordAt(seg, 'absoluta');
  const psT = ppT;
  const otros = 350 - ESC.pp - ESC.psoe - ESC.vox - ESC.fa;
  // izquierda → derecha: Frente Amplio, PSOE, otros, PP, Vox
  const blocks: [string, number][] = [['#c2378f', ESC.fa], ['#e3122b', ESC.psoe], ['#8a93a8', otros], ['#1f6fe0', ESC.pp], ['#3fae49', ESC.vox]];
  const colorOf: string[] = [];
  blocks.forEach(([c, n]) => { for (let i = 0; i < n; i++) colorOf.push(c); });
  const fill = lerp(f, [esT - 4, vxT + 10], [0, 350], null);
  const right = lerp(f, [abT - 6, abT + 6], [0, 1], null);
  const part = lerp(f, [seT - 2, seT + 26], [0, 68]);
  const idxRight = 350 - ESC.pp - ESC.vox;
  const sweep = lerp(f, [0, 60], [0, 1]);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="es-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#050a24" /><stop offset="0.5" stopColor="#0d1d55" /><stop offset="1" stopColor="#030512" />
        </linearGradient>
        <radialGradient id="es-spot"><stop offset="0" stopColor="#7fb4ff" stopOpacity="0.5" /><stop offset="1" stopColor="#7fb4ff" stopOpacity="0" /></radialGradient>
        <filter id="es-glow"><feGaussianBlur stdDeviation="6" /></filter>
      </defs>
      <rect width={1080} height={1920} fill="url(#es-bg)" />
      {/* focos de plató que barren */}
      {[0, 1, 2].map((i) => {
        const a = -20 + i * 20 + Math.sin(T * 0.03 + i * 2) * 14;
        return <path key={i} d="M0 0 L-120 1100 L120 1100 Z" fill="url(#es-spot)" opacity={0.35 * sweep} transform={`translate(${200 + i * 340} 0) rotate(${a})`} />;
      })}
      {/* suelo de plató con rejilla */}
      <g opacity={0.25}>
        {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-400 + i * 170} 1920 L${540 + (i - 5.5) * 30} 960`} stroke="#4d7dff" strokeWidth={2} />)}
        {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M0 ${980 + i * i * 28} L1080 ${980 + i * i * 28}`} stroke="#4d7dff" strokeWidth={2} />)}
      </g>
      <Particles T={T} n={36} color="#9cc2ff" seed={2911} speed={0.25} size={3} op={0.45} />
      {/* marcador de escrutinio */}
      <g transform={`translate(540 925) scale(${pop(f, esT - 6, 11) * 0.85})`}>
        <rect x={-250} y={-36} width={500} height={72} rx={36} fill="#0a0f1f" stroke="#ffe14d" strokeWidth={5} />
        <circle cx={-210} cy={0} r={11} fill="#ff3b4e" opacity={0.5 + 0.5 * Math.abs(Math.sin(T * 0.2))} />
        <text x={20} y={14} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill="#ffe14d" letterSpacing={2}>RECUENTO EN MARCHA</text>
      </g>
      {/* hemiciclo del Congreso */}
      <g transform={`translate(540 950) scale(${0.6 + 0.26 * pop(f, voT - 4, 14)})`} opacity={pop(f, voT - 4, 14)}>
        <path d="M-380 0 A 380 380 0 0 1 380 0" fill="none" stroke="#24356e" strokeWidth={8} />
        {HEMI.map((p, i) => {
          const on = i < fill;
          const c = on ? colorOf[i] : '#1b2550';
          const isRight = i >= idxRight;
          const dim = right > 0 && !isRight ? 1 - right * 0.55 : 1;
          const pr = on ? Math.min(1, (fill - i) / 6) : 1;
          return <circle key={i} cx={p.x} cy={p.y} r={(on ? 8.5 : 6) * (0.6 + 0.4 * pr)} fill={c} opacity={dim} stroke={OUT} strokeWidth={1.5} />;
        })}
        {/* línea de mayoría 176 */}
        <g opacity={right}>
          <path d="M0 10 L0 -385" stroke="#ffe14d" strokeWidth={6} strokeDasharray="14 10" />
          <path d={`M0 -385 A 385 385 0 0 1 385 0`} fill="none" stroke="#ffe14d" strokeWidth={10} filter="url(#es-glow)" opacity={0.8} />
        </g>
        <text x={0} y={-110} textAnchor="middle" fontFamily={HEAD} fontSize={44} fill="#ffffff" opacity={pop(f, voT, 10) * (1 - right)}>CONGRESO · 350</text>
        <g transform={`translate(0 -150) scale(${pop(f, abT - 2, 9)})`}>
          <rect x={-150} y={-52} width={300} height={104} rx={20} fill="#ffe14d" stroke={OUT} strokeWidth={6} />
          <text x={0} y={-8} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill={OUT}>MAYORÍA ABSOLUTA</text>
          <text x={0} y={38} textAnchor="middle" fontFamily={HEAD} fontSize={44} fill={OUT}>176</text>
        </g>
      </g>
      {/* tarjetas: participación, ganador y mayoría */}
      <g transform={`translate(230 545) scale(${pop(f, paT - 3, 10) * 0.95})`}>
        <rect x={-130} y={-62} width={260} height={124} rx={22} fill="#0a0f1f" stroke="#ffe14d" strokeWidth={6} />
        <text x={0} y={-24} textAnchor="middle" fontFamily={HEAD} fontSize={26} fill="#ffe14d">PARTICIPACIÓN 18 H</text>
        <text x={0} y={42} textAnchor="middle" fontFamily={HEAD} fontSize={60} fill="#ffffff">{`+${Math.round(part)}%`}</text>
      </g>
      <g transform={`translate(540 545) scale(${pop(f, gaT - 3, 10) * 1.05})`}>
        <rect x={-130} y={-62} width={260} height={124} rx={22} fill="#0a0f1f" stroke="#1f6fe0" strokeWidth={7} />
        <rect x={-130} y={-62} width={260} height={40} rx={20} fill="#1f6fe0" />
        <text x={0} y={-32} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill="#ffffff">GANA</text>
        <text x={0} y={44} textAnchor="middle" fontFamily={HEAD} fontSize={66} fill="#ffffff">PP</text>
        <rect x={-136} y={-68} width={272} height={136} rx={28} fill="none" stroke="#ffe14d" strokeWidth={5} opacity={0.5 + 0.5 * Math.abs(Math.sin(T * 0.15))} />
      </g>
      <g transform={`translate(850 545) scale(${pop(f, vxT - 3, 10) * 0.95})`}>
        <rect x={-130} y={-62} width={260} height={124} rx={22} fill="#0a0f1f" stroke="#3fae49" strokeWidth={6} />
        <text x={0} y={-22} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill="#ffffff">PP + VOX</text>
        <text x={0} y={40} textAnchor="middle" fontFamily={HEAD} fontSize={42} fill="#3fae49">{f >= abT ? 'MÁS DE 176' : '...'}</text>
      </g>
    </svg>
  );
};

/* ===================== SEMANAL 29-11: UNA SEMANA DE TENSIÓN EN ORMUZ ===================== */
export const OrmuzSemanaScene: React.FC<P> = ({ f, T, seg }) => {
  const orT = wordAt(seg, 'ormuz'), irT = wordAt(seg, 'iran'), peT = wordAt(seg, 'petroleros'), miT = wordAt(seg, 'minas');
  const siT = wordAt(seg, 'sin'), amT = wordAt(seg, 'amenaza'), blT = wordAt(seg, 'bloqueo'), brT = wordAt(seg, 'brent'), noT = wordAt(seg, 'noventa');
  const days = ['LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB', 'DOM'];
  const hit = [false, true, true, false, false, false, true];
  const cal = lerp(f, [orT - 4, miT + 10], [0, 7], null);
  const ph2 = lerp(f, [brT - 8, brT + 2], [0, 1], null);
  const price = lerp(f, [brT, noT + 30], [86, 93.4]);
  const series = [86.2, 88.1, 90.4, 91.9, 92.6, 93.4];
  const chartP = lerp(f, [brT, noT + 30], [0, 1]);
  const cx0 = 170, cw = 740, cy0 = 590, chh = 260, mn = 85, mx = 95;
  const pt = (i: number, v: number) => [cx0 + (i / (series.length - 1)) * cw, cy0 + chh - ((v - mn) / (mx - mn)) * chh];
  const nShown = chartP * (series.length - 1);
  let d = '';
  for (let i = 0; i <= Math.floor(nShown); i++) { const [x, y] = pt(i, series[i]); d += `${i ? ' L' : 'M'}${x} ${y}`; }
  const k = Math.floor(nShown);
  if (k < series.length - 1) { const a = pt(k, series[k]), b = pt(k + 1, series[k + 1]), fr = nShown - k; d += ` L${a[0] + (b[0] - a[0]) * fr} ${a[1] + (b[1] - a[1]) * fr}`; }
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="os-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14050a" /><stop offset="0.42" stopColor="#3a1016" /><stop offset="0.48" stopColor="#0c2236" /><stop offset="1" stopColor="#02060c" />
        </linearGradient>
        <radialGradient id="os-boom"><stop offset="0" stopColor="#fff2b0" /><stop offset="0.4" stopColor="#ff8a1f" /><stop offset="1" stopColor="#ff3b1f" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#os-bg)" />
      <Particles T={T} n={34} color="#ff9a6a" seed={4411} speed={0.06} size={2} op={0.35} />
      {/* olas */}
      {Array.from({ length: 9 }).map((_, i) => {
        const y = 830 + i * 26;
        let dd = `M-20 ${y}`;
        for (let x = -20; x <= 1100; x += 40) dd += ` L${x} ${y + Math.sin(x * 0.014 + T * 0.07 + i) * (3 + i * 0.7)}`;
        return <path key={i} d={dd} fill="none" stroke="#ff8a5a" strokeOpacity={0.08 + i * 0.012} strokeWidth={3} />;
      })}
      {/* fase 1: el calendario de la semana con los petroleros */}
      <g opacity={1 - ph2 * 0.9}>
        <g transform={`translate(0 ${(1 - pop(f, orT - 6, 12)) * -60})`} opacity={pop(f, orT - 6, 12)}>
          {days.map((dname, i) => {
            const on = cal > i;
            const x = 105 + i * 145;
            return (
              <g key={dname} transform={`translate(${x} 520)`}>
                <rect x={-60} y={-44} width={120} height={88} rx={14} fill={on && hit[i] ? '#e3122b' : on ? '#2a3248' : '#141a2a'} stroke={OUT} strokeWidth={5} />
                <text x={0} y={-8} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill="#ffffff">{dname}</text>
                <text x={0} y={30} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={22} fill={hit[i] && on ? '#ffe14d' : '#8a93a8'}>{hit[i] && on ? '¡MINAS!' : `${23 + i}`}</text>
              </g>
            );
          })}
        </g>
        <g transform="translate(940 640)" opacity={pop(f, irT - 2, 10)}><IranFlag x={-60} y={-36} w={120} h={72} /></g>
        <text x={940} y={710} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill="#e9dcb8" opacity={pop(f, irT, 10)}>IRÁN</text>
        {[[230, 820, 0.85, 0], [560, 760, 0.7, 4], [850, 840, 0.75, 8]].map(([x, y, s, dl], i) => {
          const burn = lerp(f, [miT + dl, miT + dl + 12], [0, 1]);
          return (
            <g key={i}>
              <Tanker x={x} y={y + Math.sin(T * 0.08 + i) * 4} s={s * pop(f, peT - 4 + dl, 12)} burn={burn} T={T + i * 9} flip={i === 1} />
              <Mine x={x + 60} y={y + 56} s={0.7 * pop(f, peT + dl, 12) * (1 - burn)} T={T} />
              <circle cx={x + 40} cy={y + 20} r={140 * burn} fill="url(#os-boom)" opacity={1 - burn * 0.75} />
            </g>
          );
        })}
        <Stamp x={540} y={940} text="SIN VERIFICAR" s={pop(f, siT - 2, 9)} color="#ffb020" size={40} rot={-4} />
        <g opacity={pop(f, amT - 2, 10)}>
          <path d="M60 680 L1020 680" stroke="#7fd6ff" strokeWidth={5} strokeDasharray="22 14" opacity={0.7} />
          <g transform="translate(120 655)"><USFlag x={-40} y={-24} w={70} h={42} /></g>
          <text x={540} y={668} textAnchor="middle" fontFamily={HEAD} fontSize={28} fill="#7fd6ff" stroke={OUT} strokeWidth={5} paintOrder="stroke" opacity={pop(f, blT - 2, 10)}>BLOQUEO NAVAL DE EE. UU.</text>
        </g>
      </g>
      {/* fase 2: el Brent sube */}
      <g opacity={ph2}>
        <rect x={110} y={560} width={860} height={330} rx={24} fill="#0a0f1f" stroke="#ffb020" strokeWidth={5} opacity={0.92} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${cx0} ${cy0 + 40 + i * 70} L${cx0 + cw} ${cy0 + 40 + i * 70}`} stroke="#ffffff" strokeOpacity={0.1} strokeWidth={2} />)}
        <path d={d} fill="none" stroke="#ffb020" strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />
        <g transform="translate(300 620)"><Barrel x={0} y={0} s={0.55} /></g>
        <text x={420} y={636} fontFamily={HEAD} fontSize={42} fill="#ffffff">BRENT</text>
        <text x={930} y={640} textAnchor="end" fontFamily={HEAD} fontSize={72} fill="#ffb020">{`${price.toFixed(1).replace('.', ',')} $`}</text>
        <Pill x={540} y={945} text="▲ MÁS DE 93 $ EL BARRIL" s={pop(f, noT, 10)} bg="#ffb020" color={OUT} size={40} />
      </g>
    </svg>
  );
};

/* ===================== SEMANAL 29-11: TRUMP Y LOS ARANCELES ===================== */
const Container: React.FC<{ x: number; y: number; w: number; c: string; label: string; s: number; shake?: number }> = ({ x, y, w, c, label, s, shake = 0 }) => (
  <g transform={`translate(${x + shake} ${y}) scale(${s})`} opacity={Math.min(1, s * 1.4)}>
    <rect x={-w / 2} y={-46} width={w} height={92} rx={6} fill={c} stroke={OUT} strokeWidth={5} />
    {Array.from({ length: Math.floor(w / 26) }).map((_, i) => <path key={i} d={`M${-w / 2 + 14 + i * 26} -38 L${-w / 2 + 14 + i * 26} 38`} stroke={OUT} strokeOpacity={0.3} strokeWidth={4} />)}
    <rect x={-w / 2 + 16} y={-20} width={w - 32} height={40} rx={6} fill="rgba(5,8,15,0.65)" />
    <text x={0} y={12} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill="#ffffff" letterSpacing={2}>{label}</text>
  </g>
);
export const ArancelSemanaScene: React.FC<P> = ({ f, T, seg }) => {
  const trT = wordAt(seg, 'trump'), arT = wordAt(seg, 'aranceles'), chT = wordAt(seg, 'china'), unT = wordAt(seg, 'union');
  const doT = wordAt(seg, 'doce'), ibT = wordAt(seg, 'ibex'), caT = wordAt(seg, 'cae'), naT = wordAt(seg, 'nasdaq'), cuT = wordAt(seg, 'cuatro');
  const maT = wordAt(seg, 'maletin'), tiT = wordAt(seg, 'tiembla');
  const ph2 = lerp(f, [ibT - 8, ibT + 2], [0, 1], null);
  const crane = lerp(f, [trT, arT + 20], [0, 1]);
  const shk = (t0: number) => (f > t0 && f < t0 + 12 ? Math.sin((f - t0) * 2.4) * 8 : 0);
  const tremble = f >= tiT - 4 ? Math.sin(f * 2.2) * 5 : 0;
  const ib = lerp(f, [caT, caT + 30], [0, -2]), nq = lerp(f, [cuT - 6, cuT + 24], [0, -4]);
  const bar = (v: number, x: number, label: string, s: number, c: string) => (
    <g transform={`translate(${x} 640) scale(${s})`} opacity={Math.min(1, s * 1.4)}>
      <rect x={-150} y={-90} width={300} height={290} rx={22} fill="#0a0f1f" stroke={c} strokeWidth={6} />
      <text x={0} y={-44} textAnchor="middle" fontFamily={HEAD} fontSize={44} fill="#ffffff">{label}</text>
      <rect x={-60} y={0} width={120} height={-v * 42} fill={c} stroke={OUT} strokeWidth={4} />
      <path d="M-100 0 L100 0" stroke="#ffffff" strokeWidth={4} />
      <text x={0} y={180} textAnchor="middle" fontFamily={HEAD} fontSize={52} fill={c}>{`▼ ${Math.abs(v).toFixed(v > -1 ? 1 : 0).replace('.', ',')}%`}</text>
    </g>
  );
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="as-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff9a5a" /><stop offset="0.35" stopColor="#ffcf8a" /><stop offset="0.36" stopColor="#3f4a5e" /><stop offset="1" stopColor="#151a26" />
        </linearGradient>
        <linearGradient id="as-bg2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14060a" /><stop offset="0.5" stopColor="#3a0f1c" /><stop offset="1" stopColor="#07030a" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#as-bg)" />
      {/* fase 1: el puerto y los contenedores */}
      <g opacity={1 - ph2}>
        {/* grúa portuaria */}
        <g opacity={0.95}>
          <path d="M120 960 L170 520 L210 520 L250 960" fill="none" stroke="#e3122b" strokeWidth={14} />
          <path d="M140 520 L1000 520" stroke="#e3122b" strokeWidth={18} />
          <path d="M170 600 L230 520 M200 700 L240 600" stroke="#e3122b" strokeWidth={8} />
          {(() => { const cx = lerp(crane, [0, 1], [900, 540]); return (
            <g>
              <rect x={cx - 30} y={506} width={60} height={30} fill="#2a2f40" stroke={OUT} strokeWidth={4} />
              <path d={`M${cx} 536 L${cx} 590`} stroke={OUT} strokeWidth={4} />
              <Container x={cx} y={636} w={300} c="#1f6fe0" label="ARANCELES" s={pop(f, trT - 4, 12)} shake={tremble} />
            </g>
          ); })()}
        </g>
        <g transform="translate(860 600)" opacity={pop(f, trT - 2, 10)}><USFlag x={-70} y={-42} w={140} h={84} /></g>
        <Container x={240} y={830} w={260} c="#d62b1e" label="CHINA" s={pop(f, chT - 2, 10)} shake={shk(chT) + tremble} />
        <Container x={540} y={830} w={260} c="#1a3fa0" label="UNIÓN EUROPEA" s={pop(f, unT - 2, 10)} shake={shk(unT) + tremble} />
        <Container x={840} y={830} w={260} c="#2f8a4a" label="+12 PAÍSES" s={pop(f, doT - 2, 10)} shake={shk(doT) + tremble} />
        <g transform="translate(190 760)"><ChinaFlag x={0} y={0} w={60} h={40} /></g>
        <g transform="translate(490 760)" opacity={pop(f, unT, 10)}><EUFlag x={0} y={0} w={60} h={40} /></g>
        <Stamp x={240} y={900} text="TASA" s={pop(f, chT + 6, 8)} color="#ffc400" size={34} rot={-10} />
        <Stamp x={540} y={900} text="TASA" s={pop(f, unT + 6, 8)} color="#ffc400" size={34} rot={6} />
        <Stamp x={840} y={900} text="TASA" s={pop(f, doT + 6, 8)} color="#ffc400" size={34} rot={-6} />
      </g>
      {/* fase 2: las bolsas caen */}
      <g opacity={ph2}>
        <rect width={1080} height={1920} fill="url(#as-bg2)" />
        <g opacity={0.22}>
          {[0, 1, 2].map((r) => (
            <text key={r} x={-((T * (2 + r)) % 600)} y={500 + r * 230} fontFamily={HEAD} fontSize={36} fill={r === 1 ? '#ff4d6a' : '#ffffff'} letterSpacing={4}>
              {'IBEX ▼ 2%   NASDAQ ▼ 4%   BANCA ▼ 4,19%   18.635 PTS   '.repeat(4)}
            </text>
          ))}
        </g>
        {bar(ib, 330, 'IBEX 35', pop(f, ibT - 3, 10), '#ff3b4e')}
        {bar(nq, 750, 'NASDAQ', pop(f, naT - 3, 10), '#ff7a2f')}
        <Pill x={330} y={505} text="EN UN DÍA" s={pop(f, caT + 6, 10)} bg="#ffffff" color={OUT} size={30} />
        <g transform={`translate(${540 + tremble * 2} 940) scale(${pop(f, maT - 2, 10)})`}>
          <rect x={-90} y={-50} width={180} height={110} rx={14} fill="#6b3e1f" stroke={OUT} strokeWidth={6} />
          <path d="M-36 -50 L-36 -76 L36 -76 L36 -50" fill="none" stroke={OUT} strokeWidth={8} />
          <rect x={-14} y={-10} width={28} height={20} fill="#ffcc1f" stroke={OUT} strokeWidth={3} />
          {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 110} -20 l${sd * 20} -10 M${sd * 112} 10 l${sd * 22} 0`} stroke="#ffffff" strokeWidth={5} opacity={f >= tiT ? 1 : 0} />)}
        </g>
      </g>
    </svg>
  );
};

/* ===================== SEMANAL 29-11: EL PETROLERO MED EMRE ===================== */
export const MedEmreSemanaScene: React.FC<P> = ({ f, T, seg }) => {
  const ibT = wordAt(seg, 'ibiza'), vuT = wordAt(seg, 'vuelca'), meT = wordAt(seg, 'med'), siT = wordAt(seg, 'siete');
  const muT = wordAt(seg, 'muere'), diT = wordAt(seg, 'diecisiete'), reT = wordAt(seg, 'remolcan'), caT = wordAt(seg, 'cartagena');
  const mrT = wordAt(seg, 'murcia'), trT = wordAt(seg, 'tribunales'), frT = wordAt(seg, 'frenarlo');
  const ph2 = lerp(f, [reT - 8, reT + 2], [0, 1], null);
  const roll = lerp(f, [vuT - 2, vuT + 22], [0, 1]);
  const tank = lerp(f, [siT - 2, siT + 24], [0, 7000]);
  const prog = lerp(f, [reT, frT + 40], [0, 0.75], null);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="ms-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a3a5e" /><stop offset="0.38" stopColor="#c78a6a" /><stop offset="0.42" stopColor="#173e60" /><stop offset="1" stopColor="#041424" />
        </linearGradient>
        <radialGradient id="ms-oil"><stop offset="0" stopColor="#1a1426" stopOpacity="0.85" /><stop offset="0.6" stopColor="#5a3a7a" stopOpacity="0.35" /><stop offset="1" stopColor="#2a1f3a" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ms-bg)" />
      {/* silueta de Ibiza al fondo */}
      <path d="M640 760 Q 700 700 780 712 Q 860 690 940 730 L1000 760 Z" fill="#3a3550" opacity={pop(f, ibT - 4, 14) * 0.9} />
      <text x={830} y={700} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill="#ffe2c8" opacity={pop(f, ibT, 12) * (1 - ph2)}>IBIZA · 25 MILLAS</text>
      {Array.from({ length: 10 }).map((_, i) => {
        const y = 790 + i * 24;
        let d = `M-20 ${y}`;
        for (let x = -20; x <= 1100; x += 40) d += ` L${x} ${y + Math.sin(x * 0.015 + T * 0.08 + i) * (4 + i * 0.8)}`;
        return <path key={i} d={d} fill="none" stroke="#ffffff" strokeOpacity={0.1 + i * 0.015} strokeWidth={3} />;
      })}
      {/* fase 1: el vuelco */}
      <g opacity={1 - ph2 * 0.85}>
        <ellipse cx={420} cy={850} rx={330 * roll} ry={50 * roll} fill="url(#ms-oil)" />
        <g transform={`translate(420 ${830 + Math.sin(T * 0.08) * 4}) rotate(${roll * 165}) scale(${1.25 * pop(f, meT - 6, 12)})`}>
          <Tanker x={0} y={-20} s={1} burn={0} T={T} />
        </g>
        <g transform="translate(110 540)" opacity={pop(f, meT, 10)}><MaltaFlag x={0} y={0} w={90} h={60} /><text x={110} y={42} fontFamily={HEAD} fontSize={30} fill="#ffffff" stroke={OUT} strokeWidth={5} paintOrder="stroke">BANDERA DE MALTA</text></g>
        <Pill x={330} y={940} text={`${fmtThousands(tank)} T DE GASÓLEO`} s={pop(f, siT - 3, 10)} bg="#ffb020" color={OUT} size={36} />
        {/* tripulación: 17, uno fallecido */}
        <g transform="translate(780 560)" opacity={pop(f, muT - 4, 12)}>
          <rect x={-200} y={-50} width={400} height={150} rx={20} fill="rgba(5,8,15,0.8)" stroke="#ffffff" strokeWidth={4} />
          {Array.from({ length: 17 }).map((_, i) => {
            const cx = -170 + (i % 9) * 42, cy = -12 + Math.floor(i / 9) * 56;
            const lost = i === 16;
            return (
              <g key={i} opacity={pop(f, diT - 4 + i * 0.6, 12)}>
                <circle cx={cx} cy={cy} r={11} fill={lost ? '#5a6070' : '#ffffff'} />
                <path d={`M${cx - 14} ${cy + 34} Q ${cx} ${cy + 6} ${cx + 14} ${cy + 34} Z`} fill={lost ? '#5a6070' : '#ff8a1f'} />
              </g>
            );
          })}
          <text x={110} y={86} textAnchor="middle" fontFamily={HEAD} fontSize={26} fill="#ffffff" opacity={pop(f, diT, 10)}>17 TRIPULANTES · 1 MUERTO</text>
        </g>
      </g>
      {/* fase 2: remolque a Cartagena y recurso de Murcia */}
      <g opacity={ph2}>
        <g transform="translate(540 650)">
          <rect x={-420} y={-150} width={840} height={300} rx={24} fill="#0b1830" stroke="#7fd6ff" strokeWidth={4} opacity={0.95} />
          <path d="M-420 -150 L-250 -150 Q -200 -80 -230 -20 Q -260 40 -300 80 Q -350 130 -420 140 Z" fill="#e9dcb8" stroke={OUT} strokeWidth={4} />
          <circle cx={-290} cy={70} r={12} fill="#ffcc1f" stroke={OUT} strokeWidth={3} />
          <text x={-250} y={124} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill="#ffcc1f" opacity={pop(f, caT - 3, 10)}>CARTAGENA</text>
          <text x={-330} y={-100} textAnchor="middle" fontFamily={HEAD} fontSize={26} fill="#5a4a2a" opacity={pop(f, mrT - 3, 10)}>MURCIA</text>
          <path d="M250 -60 Q 290 -90 330 -60 Q 340 -24 296 -16 Q 250 -24 250 -60 Z" fill="#e9dcb8" stroke={OUT} strokeWidth={4} />
          <text x={292} y={20} textAnchor="middle" fontFamily={HEAD} fontSize={26} fill="#ffffff">IBIZA</text>
          <path d="M240 -40 Q 0 -10 -280 66" fill="none" stroke="#ffffff" strokeWidth={4} strokeDasharray="10 9" />
          {(() => {
            const t = prog;
            const px = (1 - t) * (1 - t) * 240 + 2 * (1 - t) * t * 0 + t * t * -280;
            const py = (1 - t) * (1 - t) * -40 + 2 * (1 - t) * t * -10 + t * t * 66;
            return (
              <g>
                <CapsizedHull x={px + 40} y={py - 6} s={0.38} T={T} />
                <path d={`M${px + 4} ${py - 8} L${px - 30} ${py - 6}`} stroke="#ffcc1f" strokeWidth={3} />
                <Salvamar x={px - 58} y={py - 8} s={0.3} T={T} />
              </g>
            );
          })()}
        </g>
        <g transform={`translate(800 880) scale(${pop(f, trT - 3, 10)})`}>
          <rect x={-150} y={-46} width={300} height={92} rx={16} fill="#ffffff" stroke={OUT} strokeWidth={5} />
          <text x={0} y={-6} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill={OUT}>RECURSO</text>
          <text x={0} y={30} textAnchor="middle" fontFamily={BODY} fontWeight={900} fontSize={20} fill="#5a6488">TSJ DE MADRID</text>
        </g>
        <Stamp x={300} y={900} text="MURCIA: NO" s={pop(f, frT - 4, 9)} color="#c4001f" size={42} />
      </g>
    </svg>
  );
};

/* ===================== SEMANAL 29-11: TRAGEDIA DEL CAYUCO EN EL HIERRO ===================== */
export const CayucoSemanaScene: React.FC<P> = ({ f, T, seg }) => {
  const trT = wordAt(seg, 'tragedia'), hiT = wordAt(seg, 'hierro'), diT = wordAt(seg, 'diez'), muT = wordAt(seg, 'mueren');
  const caT = wordAt(seg, 'cayuco'), ocT = wordAt(seg, 'ochenta'), suT = wordAt(seg, 'supervivientes'), reT = wordAt(seg, 'restinga');
  const dead = lerp(f, [diT - 2, diT + 18], [0, 10]);
  const surv = lerp(f, [ocT - 2, ocT + 26], [0, 84]);
  const arrive = lerp(f, [caT - 4, reT + 30], [0, 1]);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="cs-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#020611" /><stop offset="0.45" stopColor="#0a1a34" /><stop offset="0.47" stopColor="#06182c" /><stop offset="1" stopColor="#01050c" />
        </linearGradient>
        <radialGradient id="cs-moon"><stop offset="0" stopColor="#f4f1e0" /><stop offset="0.25" stopColor="#f4f1e0" stopOpacity="0.4" /><stop offset="1" stopColor="#f4f1e0" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#cs-bg)" />
      {Array.from({ length: 50 }).map((_, i) => <circle key={i} cx={rnd(i + 51) * 1080} cy={470 + rnd(i * 7 + 3) * 300} r={1 + rnd(i) * 2} fill="#ffffff" opacity={0.25 + 0.5 * Math.abs(Math.sin(T * 0.04 + i))} />)}
      <circle cx={960} cy={700} r={110} fill="url(#cs-moon)" opacity={pop(f, trT - 6, 20)} />
      <circle cx={960} cy={700} r={30} fill="#f4f1e0" opacity={0.9 * pop(f, trT - 6, 20)} />
      {/* reflejo de la luna */}
      {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={930 - i * 6 + Math.sin(T * 0.1 + i) * 10} y={830 + i * 22} width={60 + i * 12} height={4} fill="#f4f1e0" opacity={0.25 - i * 0.025} />)}
      {/* isla de El Hierro y La Restinga */}
      <g opacity={pop(f, hiT - 4, 14)}>
        <path d="M60 812 Q 140 690 260 700 Q 360 680 420 760 L470 812 Z" fill="#141c2c" stroke="#2a3a58" strokeWidth={4} />
        <text x={250} y={760} textAnchor="middle" fontFamily={HEAD} fontSize={36} fill="#c9d4ea">EL HIERRO</text>
        <circle cx={420} cy={800} r={10} fill="#ffcc1f" opacity={0.6 + 0.4 * Math.sin(T * 0.3)} />
        <text x={430} y={850} textAnchor="middle" fontFamily={HEAD} fontSize={26} fill="#ffcc1f" opacity={pop(f, reT - 3, 10)}>LA RESTINGA</text>
      </g>
      {Array.from({ length: 9 }).map((_, i) => {
        const y = 830 + i * 24;
        let d = `M-20 ${y}`;
        for (let x = -20; x <= 1100; x += 40) d += ` L${x} ${y + Math.sin(x * 0.015 + T * 0.06 + i) * (3 + i * 0.6)}`;
        return <path key={i} d={d} fill="none" stroke="#7fa8d8" strokeOpacity={0.06 + i * 0.012} strokeWidth={3} />;
      })}
      {/* cayuco escoltado por Salvamento Marítimo */}
      <g opacity={pop(f, caT - 4, 12)}>
        <Cayuco x={lerp(arrive, [0, 1], [900, 600])} y={880 + Math.sin(T * 0.1) * 4} s={2.2} r={Math.sin(T * 0.07) * 2} />
        <Salvamar x={lerp(arrive, [0, 1], [1040, 760])} y={860 + Math.sin(T * 0.12 + 1) * 4} s={0.8} T={T} />
      </g>
      {/* cifras, en tono sobrio */}
      <g transform={`translate(290 560) scale(${pop(f, diT - 3, 12)})`}>
        <rect x={-190} y={-70} width={380} height={140} rx={20} fill="rgba(5,8,15,0.85)" stroke="#c9d4ea" strokeWidth={4} />
        <text x={-80} y={34} textAnchor="middle" fontFamily={HEAD} fontSize={96} fill="#ffffff">{Math.round(dead)}</text>
        <text x={60} y={-4} textAnchor="start" fontFamily={HEAD} fontSize={36} fill="#c9d4ea">{'MUERTOS'}</text>
        <text x={60} y={36} textAnchor="start" fontFamily={BODY} fontWeight={900} fontSize={22} fill="#8a93a8">AL MENOS</text>
      </g>
      <g transform={`translate(790 560) scale(${pop(f, ocT - 3, 12) * 0.95})`}>
        <rect x={-210} y={-50} width={420} height={100} rx={20} fill="rgba(5,8,15,0.85)" stroke="#ffcc1f" strokeWidth={4} />
        <text x={-130} y={22} textAnchor="middle" fontFamily={HEAD} fontSize={64} fill="#ffcc1f">{Math.round(surv)}</text>
        <text x={50} y={16} textAnchor="middle" fontFamily={HEAD} fontSize={32} fill="#ffffff" opacity={pop(f, suT - 2, 10)}>SUPERVIVIENTES</text>
      </g>
    </svg>
  );
};

/* ===================== 30-11: EL PP GANA EL 29-N (resultados finales) ===================== */
const RES = { pp: 132, psoe: 116, vox: 52, fa: 10 };
export const VictoriaPPScene: React.FC<P> = ({ f, T, seg }) => {
  const ppT = wordAt(seg, 'pp'), gaT = wordAt(seg, 'gana'), esT = wordAt(seg, 'escanos'), voT = wordAt(seg, 'votos');
  const psT = wordAt(seg, 'psoe'), vxT = wordAt(seg, 'vox'), suT = wordAt(seg, 'suman'), maT = wordAt(seg, 'mayoria');
  const otros = 350 - RES.pp - RES.psoe - RES.vox - RES.fa;
  const blocks: [string, number][] = [['#c2378f', RES.fa], ['#e3122b', RES.psoe], ['#8a93a8', otros], ['#1f6fe0', RES.pp], ['#3fae49', RES.vox]];
  const colorOf: string[] = [];
  blocks.forEach(([c, n]) => { for (let i = 0; i < n; i++) colorOf.push(c); });
  const fill = lerp(f, [ppT, vxT + 16], [0, 350], null);
  const right = lerp(f, [suT - 4, suT + 8], [0, 1], null);
  const idxRight = 350 - RES.pp - RES.vox;
  const cPP = lerp(f, [esT - 24, esT], [0, RES.pp]);
  const cPS = lerp(f, [psT, psT + 26], [0, RES.psoe]);
  const cVX = lerp(f, [vxT, vxT + 24], [0, RES.vox]);
  const cSum = lerp(f, [suT, suT + 26], [0, 184]);
  const confetti = f >= maT ? 1 : 0;
  const bars: [string, string, number, number, number][] = [
    ['PP', '#1f6fe0', cPP, ppT, 0], ['PSOE', '#e3122b', cPS, psT, 1], ['VOX', '#3fae49', cVX, vxT, 2],
  ];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="vp-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#040b2a" /><stop offset="0.5" stopColor="#0b2264" /><stop offset="1" stopColor="#02040f" />
        </linearGradient>
        <radialGradient id="vp-spot"><stop offset="0" stopColor="#9cc8ff" stopOpacity="0.55" /><stop offset="1" stopColor="#9cc8ff" stopOpacity="0" /></radialGradient>
        <linearGradient id="vp-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff4a8" /><stop offset="1" stopColor="#f0b400" /></linearGradient>
        <filter id="vp-glow"><feGaussianBlur stdDeviation="6" /></filter>
      </defs>
      <rect width={1080} height={1920} fill="url(#vp-bg)" />
      {[0, 1, 2, 3].map((i) => {
        const a = -24 + i * 16 + Math.sin(T * 0.025 + i * 1.7) * 12;
        return <path key={i} d="M0 0 L-110 1150 L110 1150 Z" fill="url(#vp-spot)" opacity={0.3} transform={`translate(${140 + i * 270} -20) rotate(${a})`} />;
      })}
      {/* fachada del Congreso al fondo, con columnas */}
      <g opacity={0.16} transform="translate(540 1010)">
        <path d="M-420 -40 L0 -170 L420 -40 Z" fill="#9cb4ff" />
        {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-380 + i * 104} y={-36} width={40} height={300} fill="#9cb4ff" />)}
      </g>
      <Particles T={T} n={40} color="#b8d2ff" seed={3011} speed={0.22} size={3} op={0.45} />
      {/* hemiciclo con el reparto final */}
      <g transform={`translate(540 905) scale(${0.62 + 0.2 * pop(f, ppT - 4, 14)})`} opacity={pop(f, ppT - 4, 14)}>
        <path d="M-380 0 A 380 380 0 0 1 380 0" fill="none" stroke="#24356e" strokeWidth={8} />
        {HEMI.map((p, i) => {
          const on = i < fill;
          const isRight = i >= idxRight;
          const dim = right > 0 && !isRight ? 1 - right * 0.6 : 1;
          const pr = on ? Math.min(1, (fill - i) / 6) : 1;
          const glow = right > 0 && isRight ? 1 + 0.12 * Math.abs(Math.sin(T * 0.2 + i * 0.05)) : 1;
          return <circle key={i} cx={p.x} cy={p.y} r={(on ? 8.5 : 6) * (0.6 + 0.4 * pr) * glow} fill={on ? colorOf[i] : '#1b2550'} opacity={dim} stroke={OUT} strokeWidth={1.5} />;
        })}
        <g opacity={right}>
          <path d="M0 10 L0 -385" stroke="#ffe14d" strokeWidth={6} strokeDasharray="14 10" />
          <path d="M0 -385 A 385 385 0 0 1 385 0" fill="none" stroke="#ffe14d" strokeWidth={10} filter="url(#vp-glow)" opacity={0.85} />
        </g>
        <g transform={`translate(0 -120) scale(${pop(f, suT - 2, 9)})`}>
          <rect x={-170} y={-70} width={340} height={140} rx={24} fill="url(#vp-gold)" stroke={OUT} strokeWidth={6} />
          <text x={0} y={-20} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill={OUT}>PP + VOX</text>
          <text x={0} y={50} textAnchor="middle" fontFamily={HEAD} fontSize={70} fill={OUT}>{Math.round(cSum)}</text>
        </g>
        <text x={0} y={-18} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill="#ffe14d" stroke={OUT} strokeWidth={4} paintOrder="stroke" opacity={pop(f, maT, 10)}>MAYORÍA: 176</text>
      </g>
      {/* marcador de escaños */}
      {bars.map(([n, c, v, t0, i]) => {
        const s = pop(f, t0 - 3, 10);
        const x = 200 + i * 340;
        return (
          <g key={n} transform={`translate(${x} 560) scale(${s * (n === 'PP' && f >= gaT ? 1.04 : 0.94)})`} opacity={Math.min(1, s * 1.5)}>
            <rect x={-140} y={-70} width={280} height={140} rx={22} fill="#0a0f1f" stroke={c} strokeWidth={7} />
            <rect x={-140} y={-70} width={280} height={42} rx={20} fill={c} />
            <rect x={-140} y={-46} width={280} height={18} fill={c} />
            <text x={0} y={-38} textAnchor="middle" fontFamily={HEAD} fontSize={32} fill="#fff">{n}</text>
            <text x={0} y={46} textAnchor="middle" fontFamily={HEAD} fontSize={72} fill="#fff">{Math.round(v)}</text>
            {n === 'PP' && <rect x={-148} y={-78} width={296} height={156} rx={28} fill="none" stroke="#ffe14d" strokeWidth={5} opacity={pop(f, gaT, 10) * (0.5 + 0.5 * Math.abs(Math.sin(T * 0.15)))} />}
          </g>
        );
      })}
      <g transform={`translate(200 680) scale(${pop(f, voT - 6, 10)})`}>
        <rect x={-90} y={-26} width={180} height={52} rx={26} fill="#1f6fe0" stroke={OUT} strokeWidth={4} />
        <text x={0} y={12} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill="#fff">32,5 %</text>
      </g>
      <g transform={`translate(880 680) scale(${pop(f, wordAt(seg, 'sube') - 2, 10)})`}>
        <rect x={-80} y={-26} width={160} height={52} rx={26} fill="#3fae49" stroke={OUT} strokeWidth={4} />
        <text x={0} y={12} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill="#fff">▲ SUBE</text>
      </g>
      {/* confeti azul y dorado en "mayoría absoluta" */}
      {confetti > 0 && Array.from({ length: 46 }).map((_, i) => {
        const t = f - maT;
        const x = rnd(i * 7 + 3) * 1080 + Math.sin(t * 0.1 + i) * 30;
        const y = 470 + ((t * (5 + rnd(i) * 6) + rnd(i * 3) * 120) % 520);
        return <rect key={i} x={x} y={y} width={14} height={8} rx={2} fill={i % 3 ? '#ffe14d' : '#4d9bff'} transform={`rotate(${t * 6 + i * 40} ${x + 7} ${y + 4})`} opacity={0.9} />;
      })}
    </svg>
  );
};

/* ===================== 30-11: NOCHE ELECTORAL (Sánchez reconoce, Feijóo promete, participación) ===================== */
const Balcony: React.FC<{ x: number; y: number; s: number; label: string; c: string; T: number; lit: number }> = ({ x, y, s, label, c, T, lit }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={Math.min(1, s * 1.5)}>
    <rect x={-170} y={-170} width={340} height={300} rx={8} fill="#1a2238" stroke={OUT} strokeWidth={6} />
    {Array.from({ length: 6 }).map((_, i) => (
      <rect key={i} x={-150 + (i % 3) * 104} y={-150 + Math.floor(i / 3) * 90} width={88} height={66} rx={4} fill={lit > 0 ? '#ffd86b' : '#2c3656'} opacity={lit > 0 ? 0.55 + 0.4 * Math.abs(Math.sin(T * 0.05 + i)) : 1} />
    ))}
    <rect x={-190} y={30} width={380} height={22} fill="#3a4466" stroke={OUT} strokeWidth={4} />
    {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-176 + i * 38} y={52} width={8} height={56} fill="#3a4466" />)}
    <rect x={-190} y={104} width={380} height={14} fill="#3a4466" stroke={OUT} strokeWidth={3} />
    <rect x={-130} y={58} width={260} height={46} rx={6} fill={c} stroke={OUT} strokeWidth={4} />
    <text x={0} y={92} textAnchor="middle" fontFamily={HEAD} fontSize={36} fill="#fff" letterSpacing={3}>{label}</text>
  </g>
);
export const NocheElectoralScene: React.FC<P> = ({ f, T, seg }) => {
  const saT = wordAt(seg, 'sanchez'), deT = wordAt(seg, 'derrota'), feT = wordAt(seg, 'felicita'), opT = wordAt(seg, 'oposicion');
  const fe2T = wordAt(seg, 'feijoo', 1), noT = wordAt(seg, 'no'), paT = wordAt(seg, 'participacion'), ocT = wordAt(seg, 'ochenta'), miT = wordAt(seg, 'mil');
  const ph2 = lerp(f, [paT - 8, paT + 4], [0, 1], null);
  const gauge = lerp(f, [ocT - 10, ocT + 20], [0, 79.4]);
  const ang = (v: number) => Math.PI - (v / 100) * Math.PI;
  const R = 230;
  const needle = ang(gauge);
  const rec = ang(79.97);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="ne-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#050716" /><stop offset="0.55" stopColor="#141a3c" /><stop offset="1" stopColor="#03040b" />
        </linearGradient>
        <linearGradient id="ne-arc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4d9bff" /><stop offset="0.7" stopColor="#ffe14d" /><stop offset="1" stopColor="#ff7a3d" /></linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ne-bg)" />
      {/* cielo nocturno de Madrid */}
      {Array.from({ length: 60 }).map((_, i) => <circle key={i} cx={rnd(i + 51) * 1080} cy={460 + rnd(i * 3 + 7) * 300} r={1.5 + rnd(i) * 2} fill="#fff" opacity={0.2 + 0.5 * Math.abs(Math.sin(T * 0.04 + i))} />)}
      <path d="M0 960 L0 880 L60 880 L60 850 L120 850 L120 900 L190 900 L190 830 L240 830 L240 890 L330 890 L330 860 L420 860 L420 905 L520 905 L520 840 L600 840 L600 900 L700 900 L700 850 L790 850 L790 895 L880 895 L880 835 L960 835 L960 890 L1080 890 L1080 960 Z" fill="#0b0f22" opacity={0.9} />
      {/* fase 1: las dos sedes */}
      <g opacity={1 - ph2}>
        <Balcony x={270} y={720} s={pop(f, saT - 4, 12) * 0.8} label="FERRAZ" c="#e3122b" T={T} lit={1} />
        <Balcony x={810} y={720} s={pop(f, feT - 4, 12) * 0.8} label="GÉNOVA" c="#1f6fe0" T={T} lit={1} />
        {/* línea telefónica: felicitación */}
        <g opacity={pop(f, feT, 10)}>
          <path d={`M400 610 Q 540 ${520 + Math.sin(T * 0.2) * 10} 680 610`} fill="none" stroke="#ffe14d" strokeWidth={5} strokeDasharray="12 10" strokeDashoffset={-T * 3} />
          <g transform="translate(540 560)">
            <circle r={36} fill="#ffe14d" stroke={OUT} strokeWidth={5} />
            <path d="M-14 -16 Q -20 0 -6 16 L2 10 L-4 2 L4 -6 L-4 -14 Z" fill={OUT} transform="rotate(-20)" />
          </g>
        </g>
        <Bubble x={300} y={530} s={pop(f, deT, 10) * (1 - pop(f, noT - 4, 10)) * 0.8} lines={['RECONOZCO', 'LA DERROTA']} col="#b8101f" tail={-1} />
        <Bubble x={300} y={530} s={pop(f, opT, 10) * (1 - pop(f, fe2T - 4, 10)) * 0.8 * (f >= opT ? 1 : 0)} lines={['LIDERAREMOS', 'LA OPOSICIÓN']} col="#b8101f" tail={-1} />
        <Bubble x={780} y={530} s={pop(f, noT - 2, 10) * 0.8} lines={['«NO LES VAMOS', 'A FALLAR»']} col="#1857b8" tail={1} />
      </g>
      {/* fase 2: medidor de participación */}
      <g opacity={ph2} transform={`translate(540 880) scale(${0.85 + 0.15 * ph2})`}>
        <path d={`M${-R} 0 A ${R} ${R} 0 0 1 ${R} 0`} fill="none" stroke="#1f2848" strokeWidth={54} />
        <path d={`M${-R} 0 A ${R} ${R} 0 0 1 ${Math.cos(needle) * R} ${-Math.sin(needle) * R}`} fill="none" stroke="url(#ne-arc)" strokeWidth={54} />
        {Array.from({ length: 11 }).map((_, i) => {
          const a = ang(i * 10);
          return <path key={i} d={`M${Math.cos(a) * (R + 34)} ${-Math.sin(a) * (R + 34)} L${Math.cos(a) * (R + 50)} ${-Math.sin(a) * (R + 50)}`} stroke="#8a93a8" strokeWidth={4} />;
        })}
        <g opacity={pop(f, miT - 4, 10)}>
          <path d={`M${Math.cos(rec) * (R - 40)} ${-Math.sin(rec) * (R - 40)} L${Math.cos(rec) * (R + 70)} ${-Math.sin(rec) * (R + 70)}`} stroke="#ff7a3d" strokeWidth={7} />
          <g transform={`translate(${Math.cos(rec) * (R + 40) + 70} ${-Math.sin(rec) * (R + 40) - 70})`}>
            <rect x={-110} y={-34} width={220} height={68} rx={16} fill="#ff7a3d" stroke={OUT} strokeWidth={5} />
            <text x={0} y={-4} textAnchor="middle" fontFamily={HEAD} fontSize={24} fill={OUT}>RÉCORD 1982</text>
            <text x={0} y={26} textAnchor="middle" fontFamily={HEAD} fontSize={26} fill={OUT}>79,97 %</text>
          </g>
        </g>
        <path d={`M0 0 L${Math.cos(needle) * (R - 30)} ${-Math.sin(needle) * (R - 30)}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" />
        <circle r={24} fill="#fff" stroke={OUT} strokeWidth={5} />
        <text x={0} y={-80} textAnchor="middle" fontFamily={HEAD} fontSize={96} fill="#fff" stroke={OUT} strokeWidth={6} paintOrder="stroke">{gauge.toFixed(1).replace('.', ',')}%</text>
        <text x={0} y={-300} textAnchor="middle" fontFamily={HEAD} fontSize={38} fill="#ffe14d" letterSpacing={3}>PARTICIPACIÓN</text>
      </g>
      <Pill x={540} y={510} text="2.ª MÁS ALTA DE LA HISTORIA" s={pop(f, miT + 20, 10) * ph2 * 0.8} bg="#ffe14d" color={OUT} size={40} />
    </svg>
  );
};

/* ===================== 30-11: ORMUZ SEGUIRÁ CERRADO ===================== */
export const OrmuzCerradoScene: React.FC<P> = ({ f, T, seg }) => {
  const irT = wordAt(seg, 'iran'), orT = wordAt(seg, 'ormuz'), ceT = wordAt(seg, 'cerrado'), euT = wordAt(seg, 'estados'), blT = wordAt(seg, 'bloqueo');
  const guT = wordAt(seg, 'guardia'), peT = wordAt(seg, 'petroleros'), miT = wordAt(seg, 'minas'), siT = wordAt(seg, 'sin');
  const gate = lerp(f, [ceT - 4, ceT + 10], [0, 1]);
  const ph2 = lerp(f, [guT - 6, guT + 4], [0, 1], null);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="oc-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b2a44" /><stop offset="1" stopColor="#04101c" /></linearGradient>
        <radialGradient id="oc-boom"><stop offset="0" stopColor="#fff2b0" /><stop offset="0.4" stopColor="#ff8a1f" /><stop offset="1" stopColor="#ff3b1f" stopOpacity="0" /></radialGradient>
        <radialGradient id="oc-red"><stop offset="0" stopColor="#ff2d3b" stopOpacity="0.5" /><stop offset="1" stopColor="#ff2d3b" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="#03070d" />
      <rect y={460} width={1080} height={520} fill="url(#oc-sea)" />
      {/* olas */}
      {Array.from({ length: 10 }).map((_, i) => {
        const y = 500 + i * 48;
        let d = `M-20 ${y}`;
        for (let x = -20; x <= 1100; x += 40) d += ` L${x} ${y + Math.sin(x * 0.015 + T * 0.06 + i) * 4}`;
        return <path key={i} d={d} fill="none" stroke="#5fa8d8" strokeOpacity={0.12} strokeWidth={2} />;
      })}
      {/* costa de Irán (arriba) y de Omán/Musandam (abajo) */}
      <path d="M0 460 L1080 460 L1080 560 Q 900 600 760 590 Q 640 640 560 690 Q 470 640 360 600 Q 200 560 0 590 Z" fill="#c9a86a" stroke={OUT} strokeWidth={5} />
      <path d="M0 460 L1080 460 L1080 520 Q 800 540 560 620 Q 300 520 0 540 Z" fill="#d9bb80" opacity={0.6} />
      <path d="M380 980 Q 470 860 540 780 Q 600 840 700 980 Z" fill="#b89a5e" stroke={OUT} strokeWidth={5} />
      <g transform="translate(150 515)" opacity={pop(f, irT - 2, 10)}><IranFlag x={-55} y={-33} w={110} h={66} /></g>
      <text x={150} y={585} textAnchor="middle" fontFamily={HEAD} fontSize={28} fill={OUT} opacity={pop(f, irT, 10)}>IRÁN</text>
      <text x={540} y={950} textAnchor="middle" fontFamily={HEAD} fontSize={26} fill={OUT} opacity={0.8}>OMÁN</text>
      {/* barrera en el estrecho */}
      <circle cx={540} cy={730} r={200 * gate} fill="url(#oc-red)" opacity={0.6 + 0.4 * Math.abs(Math.sin(T * 0.12))} />
      <g transform={`translate(540 735)`} opacity={pop(f, orT - 2, 10)}>
        <rect x={-14} y={-60} width={28} height={110} fill="#2a2f3a" stroke={OUT} strokeWidth={4} />
        <g transform={`rotate(${-80 + 80 * gate})`}>
          <rect x={0} y={-62} width={260} height={30} rx={6} fill="#ffffff" stroke={OUT} strokeWidth={4} />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={20 + i * 62} y={-62} width={30} height={30} fill="#e3122b" />)}
        </g>
        <g transform="rotate(180)">
          <g transform={`rotate(${80 - 80 * gate})`} >
            <rect x={0} y={32} width={260} height={30} rx={6} fill="#ffffff" stroke={OUT} strokeWidth={4} />
            {[0, 1, 2, 3].map((i) => <rect key={i} x={20 + i * 62} y={32} width={30} height={30} fill="#e3122b" />)}
          </g>
        </g>
      </g>
      <Stamp x={540} y={660} text="CERRADO" s={pop(f, ceT, 9) * (1 - ph2)} color="#e3122b" rot={-6} size={60} />
      {/* bloqueo de EE. UU.: buques de guerra en línea al este */}
      <g opacity={pop(f, euT - 4, 12) * (1 - ph2 * 0.5)}>
        <Warship x={900} y={680 + Math.sin(T * 0.07) * 3} s={0.55} flip />
        <Warship x={960} y={790 + Math.sin(T * 0.07 + 2) * 3} s={0.5} flip />
        <Warship x={880} y={890 + Math.sin(T * 0.07 + 4) * 3} s={0.45} flip />
        <path d={`M820 640 L820 940`} stroke="#4d9bff" strokeWidth={5} strokeDasharray="16 12" strokeDashoffset={T * 2} opacity={pop(f, blT, 10)} />
        <g transform="translate(940 610)"><USFlag x={-45} y={-27} w={90} h={54} /></g>
      </g>
      <Pill x={900} y={950} text="BLOQUEO NAVAL" s={pop(f, blT, 10) * (1 - ph2) * 0.62} bg="#1f4fa0" />
      {/* fase 2: petroleros y minas, sin verificar */}
      <g opacity={ph2}>
        {[[230, 820, 0.62, 0], [700, 870, 0.55, 6]].map(([x, y, s, dl], i) => {
          const burn = lerp(f, [miT + dl, miT + dl + 12], [0, 1]);
          return (
            <g key={i}>
              <Tanker x={x} y={y + Math.sin(T * 0.08 + i) * 4} s={s * pop(f, peT - 4 + dl, 12)} burn={burn} T={T + i * 9} flip={i === 1} />
              <Mine x={x + 50} y={y + 50} s={0.6 * pop(f, peT + dl, 12) * (1 - burn)} T={T} />
              <circle cx={x + 30} cy={y + 10} r={120 * burn} fill="url(#oc-boom)" opacity={1 - burn * 0.75} />
            </g>
          );
        })}
        <Pill x={540} y={530} text="SEGÚN LA GUARDIA REVOLUCIONARIA" s={pop(f, guT, 10) * 0.7} bg="#2a3248" size={38} />
      </g>
      <Stamp x={540} y={680} text="SIN VERIFICAR" s={pop(f, siT, 9)} color="#ff9a1f" rot={5} size={56} />
    </svg>
  );
};

/* ===================== 30-11: EL HIERRO, 219 RESCATADOS Y UN MUERTO ===================== */
export const Hierro219Scene: React.FC<P> = ({ f, T, seg }) => {
  const hiT = wordAt(seg, 'hierro'), saT = wordAt(seg, 'salvamento'), doT = wordAt(seg, 'doscientas'), caT = wordAt(seg, 'cayucos');
  const gaT = wordAt(seg, 'gambia'), seT = wordAt(seg, 'senegal'), muT = wordAt(seg, 'muerto'), unT = wordAt(seg, 'una');
  const cnt = lerp(f, [doT - 2, doT + 30], [0, 219]);
  const route = lerp(f, [gaT - 6, seT + 16], [0, 1]);
  const dimAll = lerp(f, [unT - 4, unT + 12], [0, 1]);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="h9-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#060a18" /><stop offset="0.5" stopColor="#0d1d36" /><stop offset="1" stopColor="#02050c" />
        </linearGradient>
        <radialGradient id="h9-moon"><stop offset="0" stopColor="#f4f1dc" /><stop offset="0.6" stopColor="#c9c6b0" /><stop offset="1" stopColor="#c9c6b0" stopOpacity="0" /></radialGradient>
        <linearGradient id="h9-beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff8c8" stopOpacity="0.55" /><stop offset="1" stopColor="#fff8c8" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#h9-bg)" />
      <circle cx={880} cy={540} r={70} fill="url(#h9-moon)" opacity={0.8} />
      {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={rnd(i + 91) * 1080} cy={470 + rnd(i * 5 + 1) * 230} r={1.3 + rnd(i) * 1.6} fill="#fff" opacity={0.25 + 0.4 * Math.abs(Math.sin(T * 0.05 + i))} />)}
      {/* silueta de El Hierro y La Restinga */}
      <path d="M0 760 Q 120 640 260 690 Q 330 610 420 700 L470 760 Z" fill="#141c2c" stroke="#2a3550" strokeWidth={3} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={300 + i * 26} y={730 - (i % 2) * 8} width={18} height={14} fill="#ffd86b" opacity={0.7} />)}
      <text x={210} y={735} textAnchor="middle" fontFamily={HEAD} fontSize={28} fill="#8ea6d0" opacity={pop(f, hiT, 10)}>LA RESTINGA</text>
      {/* mar */}
      <rect y={760} width={1080} height={220} fill="#081a30" />
      {Array.from({ length: 7 }).map((_, i) => {
        const y = 775 + i * 30;
        let d = `M-20 ${y}`;
        for (let x = -20; x <= 1100; x += 40) d += ` L${x} ${y + Math.sin(x * 0.02 + T * 0.08 + i) * 4}`;
        return <path key={i} d={d} fill="none" stroke="#7fb0e0" strokeOpacity={0.14} strokeWidth={2} />;
      })}
      {/* ruta desde Gambia y Senegal (minimapa) */}
      <g transform="translate(820 640)" opacity={pop(f, gaT - 6, 10) * (1 - dimAll * 0.5)}>
        <rect x={-150} y={-90} width={300} height={180} rx={16} fill="#0a1428" stroke="#3a4a70" strokeWidth={4} opacity={0.9} />
        <circle cx={-110} cy={-60} r={9} fill="#ffe14d" />
        <text x={-92} y={-52} fontFamily={HEAD} fontSize={22} fill="#ffe14d">EL HIERRO</text>
        <circle cx={70} cy={30} r={8} fill="#ff7a3d" opacity={pop(f, seT, 10)} />
        <text x={60} y={62} textAnchor="end" fontFamily={HEAD} fontSize={20} fill="#ffb08a" opacity={pop(f, seT, 10)}>SENEGAL</text>
        <circle cx={100} cy={70} r={8} fill="#ff7a3d" opacity={pop(f, gaT, 10)} />
        <text x={112} y={78} fontFamily={HEAD} fontSize={20} fill="#ffb08a" opacity={pop(f, gaT, 10)}>GAMBIA</text>
        <path d="M100 70 Q 20 -10 -110 -60" fill="none" stroke="#ff7a3d" strokeWidth={4} strokeDasharray="8 8" pathLength={1} strokeDashoffset={0} opacity={route} />
        <path d="M70 30 Q 0 -20 -110 -60" fill="none" stroke="#ff7a3d" strokeWidth={4} strokeDasharray="8 8" opacity={route} />
      </g>
      {/* Salvamar con foco y los dos cayucos */}
      <g opacity={pop(f, saT - 4, 12) * (1 - dimAll * 0.35)}>
        <path d={`M760 860 L330 ${820 + Math.sin(T * 0.05) * 20} L330 ${920 + Math.sin(T * 0.05) * 20} Z`} fill="url(#h9-beam)" transform="scale(-1 1) translate(-1080 0)" opacity={0.7} />
        <Salvamar x={260} y={870 + Math.sin(T * 0.08) * 4} s={0.7} T={T} />
        <g opacity={pop(f, caT - 6, 12)}>
          <Cayuco x={620} y={840 + Math.sin(T * 0.09) * 5} s={2.2} r={Math.sin(T * 0.07) * 3} />
          <Cayuco x={860} y={910 + Math.sin(T * 0.09 + 2) * 5} s={1.9} r={Math.sin(T * 0.07 + 1) * 3} />
          <text x={620} y={800} textAnchor="middle" fontFamily={HEAD} fontSize={26} fill="#fff" opacity={0.85}>131</text>
          <text x={860} y={874} textAnchor="middle" fontFamily={HEAD} fontSize={26} fill="#fff" opacity={0.85}>88</text>
        </g>
      </g>
      {/* contador de rescatados */}
      <Card x={300} y={560} w={380} h={150} s={pop(f, doT - 4, 10) * 0.9} bg="#e3122b">
        <text x={0} y={-24} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill="#fff">RESCATADOS</text>
        <text x={0} y={52} textAnchor="middle" fontFamily={HEAD} fontSize={82} fill="#fff">{Math.round(cnt)}</text>
      </Card>
      {/* un fallecido: lazo negro y vela */}
      <g transform={`translate(540 640) scale(${pop(f, muT - 4, 14)})`} opacity={Math.min(1, pop(f, muT - 4, 14) * 1.5)}>
        <rect x={-170} y={-60} width={340} height={120} rx={20} fill="#0a0d16" stroke="#e8e8e8" strokeWidth={4} />
        <path d="M-120 -30 Q -100 10 -128 40 M-120 -30 Q -140 10 -112 40" stroke="#e8e8e8" strokeWidth={7} fill="none" />
        <text x={30} y={16} textAnchor="middle" fontFamily={HEAD} fontSize={46} fill="#fff">1 FALLECIDO</text>
      </g>
    </svg>
  );
};

/* ===================== 30-11: LA OPEP+ MANTIENE LA PRODUCCIÓN ===================== */
const PumpJack: React.FC<{ x: number; y: number; s: number; T: number; ph: number }> = ({ x, y, s, T, ph }) => {
  const a = Math.sin(T * 0.12 + ph) * 14;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-30 0 L0 -120 L30 0 Z" fill="none" stroke="#2a2f3a" strokeWidth={10} strokeLinejoin="round" />
      <rect x={-90} y={0} width={180} height={16} fill="#2a2f3a" />
      <g transform={`translate(0 -120) rotate(${a})`}>
        <rect x={-120} y={-12} width={220} height={24} rx={6} fill="#ffb21f" stroke={OUT} strokeWidth={4} />
        <path d="M100 -24 Q 140 0 100 24 Z" fill="#ffb21f" stroke={OUT} strokeWidth={4} />
        <rect x={-130} y={-20} width={30} height={40} rx={6} fill="#3a3f4c" stroke={OUT} strokeWidth={3} />
      </g>
      <path d={`M${118 * Math.cos((a * Math.PI) / 180)} ${-120 + 118 * Math.sin((a * Math.PI) / 180)} L118 0`} stroke="#3a3f4c" strokeWidth={4} />
      <circle cx={0} cy={-120} r={10} fill="#3a3f4c" stroke={OUT} strokeWidth={3} />
    </g>
  );
};
export const OpepScene: React.FC<P> = ({ f, T, seg }) => {
  const opT = wordAt(seg, 'opep'), alT = wordAt(seg, 'aliados'), maT = wordAt(seg, 'mantienen'), doT = wordAt(seg, 'dos');
  const prT = wordAt(seg, 'prorrogan'), reT = wordAt(seg, 'recorte'), miT = wordAt(seg, 'millones'), deT = wordAt(seg, 'decidiran'), juT = wordAt(seg, 'junio');
  const valve = lerp(f, [reT - 6, reT + 10], [0, 1]);
  const flow = 1 - valve * 0.6;
  const cnt = lerp(f, [miT - 10, miT + 18], [0, 2]);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="op-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a0f05" /><stop offset="0.45" stopColor="#c2551a" /><stop offset="0.62" stopColor="#ffb35a" /><stop offset="1" stopColor="#1a0a04" />
        </linearGradient>
        <radialGradient id="op-sun"><stop offset="0" stopColor="#fff3c0" /><stop offset="0.5" stopColor="#ffb02e" /><stop offset="1" stopColor="#ff7a1f" stopOpacity="0" /></radialGradient>
        <linearGradient id="op-pipe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9ced8" /><stop offset="0.5" stopColor="#8a93a6" /><stop offset="1" stopColor="#4a5266" /></linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#op-bg)" />
      <circle cx={540} cy={800} r={240} fill="url(#op-sun)" opacity={0.85} />
      {/* dunas */}
      <path d="M0 860 Q 200 800 420 850 Q 640 900 820 840 Q 960 800 1080 830 L1080 980 L0 980 Z" fill="#8a3e12" />
      <path d="M0 900 Q 260 860 520 910 Q 800 950 1080 900 L1080 980 L0 980 Z" fill="#5a260a" />
      <Particles T={T} n={30} color="#ffd9a0" seed={7071} speed={0.12} size={2.5} op={0.4} />
      {/* balancines */}
      <g opacity={pop(f, opT - 4, 12)}>
        <PumpJack x={150} y={880} s={0.8} T={T * flow} ph={0} />
        <PumpJack x={930} y={870} s={0.7} T={T * flow} ph={2} />
      </g>
      {/* rótulo OPEP+ */}
      <g transform={`translate(540 540) scale(${pop(f, opT - 2, 10)})`}>
        <rect x={-200} y={-50} width={400} height={100} rx={24} fill="#0a0f1f" stroke="#ffb21f" strokeWidth={6} />
        <text x={0} y={22} textAnchor="middle" fontFamily={HEAD} fontSize={62} fill="#ffb21f" letterSpacing={4}>OPEP+</text>
      </g>
      <Pill x={540} y={630} text="Y SUS ALIADOS" s={pop(f, alT, 10) * 0.6} bg="#2a3248" />
      {/* tubería con válvula y barriles */}
      <g opacity={pop(f, maT - 4, 12)}>
        <rect x={250} y={735} width={580} height={46} rx={10} fill="url(#op-pipe)" stroke={OUT} strokeWidth={5} />
        <g transform="translate(540 758)">
          <rect x={-40} y={-44} width={80} height={88} rx={10} fill="#6a7486" stroke={OUT} strokeWidth={5} />
          <rect x={-6} y={-90} width={12} height={46} fill="#3a3f4c" />
          <g transform={`translate(0 -96) scale(${1 - valve * 0.75} 1)`}>
            <ellipse rx={70} ry={14} fill="#e3122b" stroke={OUT} strokeWidth={5} />
            <circle r={12} fill="#3a3f4c" stroke={OUT} strokeWidth={3} />
          </g>
        </g>
        {/* chorro de crudo que sale del extremo */}
        <path d={`M830 758 Q ${870 + 20 * flow} 770 ${880 + 10 * flow} ${820 + 60 * flow}`} stroke="#151515" strokeWidth={22 * flow} fill="none" strokeLinecap="round" />
      </g>
      <g opacity={pop(f, maT, 10)}>
        <Barrel x={300} y={880} s={1.1} /><Barrel x={370} y={890} s={1.1} /><Barrel x={335} y={820} s={1.1} />
        <Barrel x={720} y={895} s={1.1} /><Barrel x={790} y={885} s={1.1} />
      </g>
      {/* tarjeta del recorte */}
      <Card x={300} y={640} w={360} h={120} s={pop(f, reT, 10) * 0.85} bg="#e3122b">
        <text x={0} y={-14} textAnchor="middle" fontFamily={HEAD} fontSize={28} fill="#fff">RECORTE PRORROGADO</text>
        <text x={0} y={38} textAnchor="middle" fontFamily={HEAD} fontSize={44} fill="#fff">{`-${cnt.toFixed(cnt >= 2 ? 0 : 1).replace('.', ',')} M BARRILES/DÍA`}</text>
      </Card>
      {/* calendario: decidirán en junio */}
      <g transform={`translate(820 640) scale(${pop(f, deT, 10) * 0.85})`} opacity={Math.min(1, pop(f, deT, 10) * 1.5)}>
        <rect x={-120} y={-80} width={240} height={160} rx={18} fill="#fff" stroke={OUT} strokeWidth={6} />
        <rect x={-120} y={-80} width={240} height={50} rx={18} fill="#1f6fe0" />
        <rect x={-120} y={-50} width={240} height={20} fill="#1f6fe0" />
        <circle cx={-60} cy={-80} r={8} fill={OUT} /><circle cx={60} cy={-80} r={8} fill={OUT} />
        <text x={0} y={-44} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill="#fff">2027</text>
        <text x={0} y={46} textAnchor="middle" fontFamily={HEAD} fontSize={58} fill={OUT}>{f >= juT ? 'JUNIO' : '¿...?'}</text>
      </g>
    </svg>
  );
};

/* ===================== 01-12: SÁNCHEZ DIMITE COMO LÍDER DEL PSOE ===================== */
const Mic: React.FC<{ x: number; y: number; r: number; c: string }> = ({ x, y, r, c }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d="M0 0 L0 -70" stroke="#2a2f3a" strokeWidth={6} />
    <rect x={-12} y={-104} width={24} height={40} rx={11} fill="#1a1d26" stroke={OUT} strokeWidth={3} />
    <rect x={-16} y={-72} width={32} height={18} rx={4} fill={c} stroke={OUT} strokeWidth={3} />
  </g>
);
export const SanchezDimiteScene: React.FC<P> = ({ f, T, seg }) => {
  const diT = wordAt(seg, 'dimite'), liT = wordAt(seg, 'lider'), peT = wordAt(seg, 'perder'), miT = wordAt(seg, 'militante');
  const noT = wordAt(seg, 'no'), acT = wordAt(seg, 'acta'), geT = wordAt(seg, 'gestora'), seT = wordAt(seg, 'seguira');
  const fuT = wordAt(seg, 'funciones'), inT = wordAt(seg, 'investidura'), feT = wordAt(seg, 'feijoo');
  const ph1 = lerp(f, [noT - 6, noT + 2], [1, 0], null);
  const ph2 = lerp(f, [noT - 4, noT + 4], [0, 1], null) * lerp(f, [seT - 6, seT + 2], [1, 0], null);
  const ph3 = lerp(f, [seT - 4, seT + 4], [0, 1], null);
  const plate = lerp(f, [diT, diT + 14], [0, 1]);
  const flashes = Array.from({ length: 10 }).map((_, i) => (Math.floor(T / 3 + i * 7) % 11 === 0 ? 1 : 0));
  const prog = lerp(f, [fuT, inT + 10], [0, 1]);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="sd-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c1224" /><stop offset="0.5" stopColor="#1b2440" /><stop offset="1" stopColor="#060912" /></linearGradient>
        <radialGradient id="sd-spot"><stop offset="0" stopColor="#fff6da" stopOpacity="0.55" /><stop offset="1" stopColor="#fff6da" stopOpacity="0" /></radialGradient>
        <linearGradient id="sd-wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5a3a22" /><stop offset="0.5" stopColor="#8a5a34" /><stop offset="1" stopColor="#4a2e1a" /></linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#sd-bg)" />
      {/* fase 1: sala de prensa con atril vacío y placa que se descuelga */}
      <g opacity={ph1}>
        <rect x={60} y={480} width={960} height={470} rx={24} fill="#1d2a4a" stroke="#2f3f66" strokeWidth={4} />
        {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={80 + i * 160} y={500} width={140} height={430} fill="#22325a" opacity={0.5} />)}
        <ellipse cx={540} cy={720} rx={320} ry={260} fill="url(#sd-spot)" />
        {/* placa de la puerta */}
        <g transform={`translate(${540 + plate * 40} ${560 + plate * plate * 420}) rotate(${plate * 28})`} opacity={1 - lerp(f, [diT + 10, diT + 18], [0, 1])}>
          <rect x={-230} y={-40} width={460} height={80} rx={10} fill="#d8c38a" stroke={OUT} strokeWidth={5} />
          <text x={0} y={14} textAnchor="middle" fontFamily={HEAD} fontSize={38} fill="#3a2a10">SECRETARÍA GENERAL</text>
        </g>
        {/* atril con micrófonos */}
        <g transform={`translate(540 790) scale(${pop(f, 0, 12)})`}>
          <Mic x={-50} y={-70} r={-14} c="#e3122b" /><Mic x={0} y={-74} r={0} c="#1f6fe0" /><Mic x={50} y={-70} r={14} c="#ffd23f" />
          <Mic x={-90} y={-62} r={-24} c="#2fb36a" /><Mic x={90} y={-62} r={24} c="#ff7a1f" />
          <path d="M-150 -70 L150 -70 L120 160 L-120 160 Z" fill="url(#sd-wood)" stroke={OUT} strokeWidth={6} />
          <rect x={-110} y={-30} width={220} height={60} rx={8} fill="#0c1224" opacity={0.6} />
          <text x={0} y={12} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill="#e8e8e8">FERRAZ</text>
        </g>
        {/* flashes de cámaras */}
        {flashes.map((on, i) => on ? <circle key={i} cx={100 + rnd(i + 40) * 880} cy={880 + rnd(i * 3) * 60} r={26} fill="#fff" opacity={0.9} /> : null)}
        <Pill x={540} y={530} text="DIMITE COMO LÍDER DEL PSOE" s={pop(f, liT, 10) * 0.75} bg="#e3122b" size={40} />
        <Pill x={300} y={900} text="TRAS PERDER EL 29-N" s={pop(f, peT, 10) * 0.6} bg="#2a3248" />
        {/* carné de militante */}
        <g transform={`translate(790 820) rotate(6) scale(${pop(f, miT - 2, 10) * 0.9})`} opacity={Math.min(1, pop(f, miT - 2, 10) * 1.5)}>
          <rect x={-150} y={-90} width={300} height={180} rx={18} fill="#ffffff" stroke={OUT} strokeWidth={6} />
          <rect x={-150} y={-90} width={300} height={50} rx={18} fill="#e3122b" />
          <rect x={-150} y={-60} width={300} height={20} fill="#e3122b" />
          <text x={0} y={-52} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill="#fff">CARNÉ</text>
          <rect x={-128} y={-20} width={80} height={90} rx={8} fill="#c9ced8" stroke={OUT} strokeWidth={3} />
          <circle cx={-88} cy={10} r={18} fill="#8a93a6" /><path d="M-118 66 Q -88 30 -58 66 Z" fill="#8a93a6" />
          <text x={50} y={20} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill={OUT}>MILITANTE</text>
          <text x={50} y={58} textAnchor="middle" fontFamily={HEAD} fontSize={28} fill="#e3122b">"UNO MÁS"</text>
        </g>
      </g>
      {/* fase 2: acta de diputado y gestora */}
      <g opacity={ph2}>
        <g transform={`translate(320 720) rotate(-5) scale(${pop(f, acT - 4, 10)})`}>
          <rect x={-190} y={-210} width={380} height={420} rx={10} fill="#f8f2e0" stroke={OUT} strokeWidth={6} />
          <text x={0} y={-140} textAnchor="middle" fontFamily={HEAD} fontSize={46} fill="#7a1020">ACTA</text>
          <text x={0} y={-94} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill={OUT}>DE DIPUTADO</text>
          {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={-150} y={-50 + i * 36} width={i % 2 ? 240 : 300} height={10} rx={5} fill="#c8bfa6" />)}
          <circle cx={110} cy={160} r={34} fill="#c8a030" stroke={OUT} strokeWidth={4} />
        </g>
        <Stamp x={330} y={720} text="NO LA RECOGE" s={pop(f, acT + 10, 9)} color="#e3122b" rot={-14} size={48} />
        {/* gestora: mesa con sillas vacías */}
        <g transform={`translate(780 760) scale(${pop(f, geT - 4, 11)})`}>
          <ellipse cx={0} cy={40} rx={200} ry={70} fill="#5a3a22" stroke={OUT} strokeWidth={6} />
          <ellipse cx={0} cy={30} rx={200} ry={70} fill="#8a5a34" stroke={OUT} strokeWidth={6} />
          {[-150, -60, 60, 150].map((x, i) => (
            <g key={i} transform={`translate(${x} ${-30 + Math.abs(x) * 0.1})`}>
              <rect x={-30} y={-60} width={60} height={70} rx={10} fill="#2a3248" stroke={OUT} strokeWidth={4} />
            </g>
          ))}
          {[-100, 0, 100].map((x, i) => <rect key={i} x={x - 22} y={10} width={44} height={30} rx={4} fill="#ffffff" stroke={OUT} strokeWidth={3} />)}
        </g>
        <Pill x={780} y={560} text="GESTORA" s={pop(f, geT, 10) * 0.9} bg="#1f6fe0" size={54} />
        <Pill x={780} y={910} text="HASTA UN CONGRESO" s={pop(f, geT + 10, 10) * 0.55} bg="#2a3248" />
      </g>
      {/* fase 3: en funciones hasta la investidura */}
      <g opacity={ph3}>
        {/* Congreso de los Diputados */}
        <g transform={`translate(540 760) scale(${0.9 + 0.1 * pop(f, seT - 4, 12)})`}>
          <rect x={-340} y={60} width={680} height={40} fill="#c9b38a" stroke={OUT} strokeWidth={5} />
          <rect x={-300} y={-110} width={600} height={170} fill="#e6d5b0" stroke={OUT} strokeWidth={5} />
          {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={-250 + i * 92} y={-100} width={34} height={160} fill="#f4e8cc" stroke={OUT} strokeWidth={3} />)}
          <path d="M-320 -110 L0 -220 L320 -110 Z" fill="#d9c69c" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
          <circle cx={0} cy={-150} r={26} fill="#c8a030" stroke={OUT} strokeWidth={4} />
          {/* leones */}
          {[-1, 1].map((sd) => (
            <g key={sd} transform={`translate(${sd * 280} 40) scale(${sd} 1)`}>
              <rect x={-40} y={0} width={80} height={24} fill="#8a8f99" stroke={OUT} strokeWidth={3} />
              <path d="M-34 0 Q -30 -40 0 -44 Q 30 -40 34 0 Z" fill="#6a6f79" stroke={OUT} strokeWidth={3} />
            </g>
          ))}
          <g transform="translate(0 -250)"><SpainFlag x={-40} y={-26} w={80} h={52} /></g>
        </g>
        {/* barra de progreso: en funciones → investidura */}
        <g transform="translate(540 905)">
          <rect x={-380} y={-18} width={760} height={36} rx={18} fill="#0c1224" stroke="#3a4a70" strokeWidth={4} />
          <rect x={-376} y={-14} width={752 * prog} height={28} rx={14} fill="#ffd23f" />
        </g>
        <Pill x={270} y={530} text="EN FUNCIONES" s={pop(f, fuT - 2, 10) * 0.7} bg="#ff7a1f" />
        <Pill x={790} y={530} text="INVESTIDURA" s={pop(f, inT, 10) * 0.7} bg="#1f6fe0" />
        <Pill x={790} y={610} text="FEIJÓO" s={pop(f, feT, 10) * 0.7} bg="#2a3248" />
      </g>
    </svg>
  );
};

/* ===================== 01-12: EE. UU. DESTRUYE UN DRON NAVAL IRANÍ EN ORMUZ ===================== */
const SeaDrone: React.FC<{ x: number; y: number; s: number; T: number; mines: number }> = ({ x, y, s, T, mines }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* estela */}
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M-110 ${10 + i * 2} L${-200 - i * 70} ${-10 - i * 14} M-110 ${18 + i * 2} L${-200 - i * 70} ${36 + i * 14}`} stroke="#bfe4ff" strokeWidth={6 - i} opacity={0.5 - i * 0.1} />)}
    <path d="M-110 0 L90 -14 L140 8 L90 30 L-110 26 Z" fill="#4a5362" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-40} y={-30} width={60} height={22} rx={6} fill="#2a2f3a" stroke={OUT} strokeWidth={4} />
    <path d="M-10 -30 L-10 -60" stroke="#2a2f3a" strokeWidth={4} />
    <circle cx={-10} cy={-62} r={5} fill="#ff3b4e" opacity={0.5 + 0.5 * Math.sin(T * 0.5)} />
    {mines > 0 && [0, 1, 2].map((i) => <g key={i} transform={`translate(${-90 + i * 36} -8) scale(0.5)`} opacity={mines}><Mine x={0} y={0} s={1} T={T} /></g>)}
  </g>
);
export const DronGolfoScene: React.FC<P> = ({ f, T, seg }) => {
  const orT = wordAt(seg, 'ormuz'), esT = wordAt(seg, 'estados'), deT = wordAt(seg, 'destruye'), drT = wordAt(seg, 'dron');
  const miT = wordAt(seg, 'minas'), anT = wordAt(seg, 'antes'), irT = wordAt(seg, 'iran', 1), neT = wordAt(seg, 'negociaciones'), avT = wordAt(seg, 'avanzan');
  const boom = lerp(f, [deT + 6, deT + 26], [0, 1]);
  const missile = lerp(f, [deT - 8, deT + 6], [0, 1], null);
  const dx = lerp(f, [0, deT + 6], [200, 560], null);
  const ph2 = lerp(f, [irT - 8, irT + 2], [0, 1], null);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="dg-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a2238" /><stop offset="1" stopColor="#020a14" /></linearGradient>
        <radialGradient id="dg-boom"><stop offset="0" stopColor="#fff6c8" /><stop offset="0.35" stopColor="#ffb02e" /><stop offset="0.7" stopColor="#ff3b1f" stopOpacity="0.7" /><stop offset="1" stopColor="#ff3b1f" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="#02060c" />
      <rect y={460} width={1080} height={520} fill="url(#dg-sea)" />
      {Array.from({ length: 11 }).map((_, i) => {
        const y = 490 + i * 46;
        let d = `M-20 ${y}`;
        for (let x = -20; x <= 1100; x += 40) d += ` L${x} ${y + Math.sin(x * 0.014 + T * 0.07 + i) * 4}`;
        return <path key={i} d={d} fill="none" stroke="#6fb2e8" strokeOpacity={0.12} strokeWidth={2} />;
      })}
      {/* costas */}
      <path d="M0 460 L1080 460 L1080 520 Q 760 560 520 540 Q 260 520 0 560 Z" fill="#b89a5e" stroke={OUT} strokeWidth={5} opacity={0.85} />
      <path d="M640 980 Q 720 880 820 860 Q 940 860 1080 900 L1080 980 Z" fill="#a88a52" stroke={OUT} strokeWidth={5} opacity={0.85} />
      <text x={150} y={510} fontFamily={HEAD} fontSize={26} fill={OUT} opacity={0.8}>IRÁN</text>
      <text x={880} y={950} fontFamily={HEAD} fontSize={26} fill={OUT} opacity={0.8}>OMÁN</text>
      <Pill x={540} y={600} text="ESTRECHO DE ORMUZ" s={pop(f, orT, 10) * 0.6 * (1 - ph2)} bg="#2a3248" />
      <g opacity={1 - ph2 * 0.75}>
        {/* dron naval iraní */}
        <g opacity={1 - boom}>
          <SeaDrone x={dx} y={800 + Math.sin(T * 0.12) * 4} s={0.9} T={T} mines={pop(f, miT - 4, 10)} />
        </g>
        <g transform={`translate(${dx - 20} 690)`} opacity={pop(f, drT, 10) * (1 - boom)}>
          <IranFlag x={-40} y={-24} w={80} h={48} />
        </g>
        {/* avión estadounidense y munición guiada */}
        <g opacity={pop(f, esT - 4, 12)}>
          <g transform={`translate(${lerp(f, [esT - 4, deT + 40], [1200, -300], null)} 560) scale(-0.35 0.35)`}><Jet x={0} y={0} r={0} /></g>
          <g transform="translate(940 650)"><USFlag x={-45} y={-27} w={90} h={54} /></g>
        </g>
        {missile > 0 && missile < 1 && (
          <g>
            <path d={`M760 560 L${760 + (dx - 760) * missile} ${560 + 240 * missile}`} stroke="#ffd9a0" strokeWidth={4} strokeDasharray="10 8" opacity={0.8} />
            <Missile x={760 + (dx - 760) * missile} y={560 + 240 * missile} r={180 - Math.atan2(240, 760 - dx) * 57.3} s={0.9} />
          </g>
        )}
        <circle cx={dx} cy={800} r={230 * boom} fill="url(#dg-boom)" opacity={boom > 0 ? 1 - boom * 0.7 : 0} />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return <rect key={i} x={dx + Math.cos(a) * 260 * boom} y={800 + Math.sin(a) * 160 * boom - 120 * boom * Math.sin(boom * Math.PI)} width={14} height={8} fill="#4a5362" opacity={boom > 0 ? 1 - boom : 0} transform={`rotate(${i * 40 + f * 6} ${dx + Math.cos(a) * 260 * boom} ${800 + Math.sin(a) * 160 * boom})`} />;
        })}
        <Stamp x={540} y={700} text="DESTRUIDO" s={pop(f, deT + 12, 9) * (1 - ph2)} color="#e3122b" rot={-6} size={64} />
        <Pill x={330} y={910} text="ANTES DE SOLTAR LAS MINAS" s={pop(f, anT, 10) * 0.6 * (1 - ph2)} bg="#1f4fa0" />
      </g>
      {/* fase 2: negociaciones atascadas */}
      <g opacity={ph2}>
        <rect x={140} y={560} width={800} height={360} rx={30} fill="#0c1426" stroke="#3a4a70" strokeWidth={5} opacity={0.92} />
        <g transform="translate(290 650)"><USFlag x={-70} y={-42} w={140} h={84} /></g>
        <g transform="translate(790 650)"><IranFlag x={-70} y={-42} w={140} h={84} /></g>
        <text x={540} y={666} textAnchor="middle" fontFamily={HEAD} fontSize={50} fill="#9fb3d8">VS</text>
        <text x={540} y={770} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill="#ffffff" opacity={pop(f, neT, 10)}>NEGOCIACIONES</text>
        <rect x={240} y={810} width={600} height={40} rx={20} fill="#1d2640" stroke="#3a4a70" strokeWidth={4} opacity={pop(f, neT, 10)} />
        <rect x={244} y={814} width={60 + Math.sin(T * 0.3) * 6} height={32} rx={16} fill="#ff9a1f" opacity={pop(f, neT, 10)} />
      </g>
      <Stamp x={540} y={830} text="SIN AVANCES" s={pop(f, avT, 9)} color="#ff9a1f" rot={5} size={56} />
    </svg>
  );
};

/* ===================== 01-12: APAGONES EN UCRANIA POR ATAQUES A SUBESTACIONES ===================== */
const Substation: React.FC<{ x: number; y: number; s: number; hit: number; T: number }> = ({ x, y, s, hit, T }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={40} width={300} height={16} fill="#3a3f4c" />
    {[-90, 0, 90].map((dx, i) => (
      <g key={i} transform={`translate(${dx} 0)`}>
        <rect x={-34} y={-40} width={68} height={80} rx={6} fill={hit > 0.5 ? '#2a2a2a' : '#7a8496'} stroke={OUT} strokeWidth={4} />
        {[0, 1, 2].map((k) => <rect key={k} x={-30 + k * 22} y={-34} width={12} height={68} fill={hit > 0.5 ? '#1a1a1a' : '#5a6478'} />)}
        {[-18, 0, 18].map((k) => <g key={k}><rect x={k - 4} y={-76} width={8} height={36} fill="#c9a86a" stroke={OUT} strokeWidth={2} /><circle cx={k} cy={-78} r={5} fill="#d8dde6" /></g>)}
      </g>
    ))}
    {hit < 0.5 && [0, 1, 2].map((i) => <path key={i} d={`M${-90 + i * 90} -80 l -10 20 l 12 0 l -10 22`} stroke="#7fe9ff" strokeWidth={3} fill="none" opacity={Math.abs(Math.sin(T * 0.6 + i))} />)}
  </g>
);
export const ApagonUcraniaScene: React.FC<P> = ({ f, T, seg }) => {
  const ruT = wordAt(seg, 'rusia'), drT = wordAt(seg, 'drones'), suT = wordAt(seg, 'subestaciones'), seT = wordAt(seg, 'seis');
  const ucT = wordAt(seg, 'ucrania'), coT = wordAt(seg, 'cortes'), nuT = wordAt(seg, 'nueve'), zaT = wordAt(seg, 'zaporiyia'), heT = wordAt(seg, 'heridos');
  const hit = lerp(f, [suT + 4, suT + 16], [0, 1]);
  const dark = lerp(f, [coT - 2, nuT + 10], [0, 1], null);
  const ph2 = lerp(f, [zaT - 6, zaT + 2], [0, 1], null);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="ua-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#060a18" /><stop offset="0.6" stopColor="#14203a" /><stop offset="1" stopColor="#04060c" /></linearGradient>
        <radialGradient id="ua-boom"><stop offset="0" stopColor="#fff2b0" /><stop offset="0.4" stopColor="#ff8a1f" /><stop offset="1" stopColor="#ff3b1f" stopOpacity="0" /></radialGradient>
        <radialGradient id="ua-glow"><stop offset="0" stopColor="#ffd86b" stopOpacity="0.35" /><stop offset="1" stopColor="#ffd86b" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ua-sky)" />
      {Array.from({ length: 50 }).map((_, i) => <circle key={i} cx={rnd(i + 11) * 1080} cy={470 + rnd(i * 7 + 3) * 200} r={1.2 + rnd(i) * 1.5} fill="#fff" opacity={0.2 + 0.4 * Math.abs(Math.sin(T * 0.05 + i))} />)}
      {/* nieve ligera: invierno */}
      <Particles T={T} n={40} color="#ffffff" seed={4401} speed={-0.8} size={2.5} op={0.35} />
      <g opacity={1 - ph2 * 0.8}>
        {/* ciudad con ventanas que se apagan */}
        <ellipse cx={540} cy={900} rx={520} ry={120} fill="url(#ua-glow)" opacity={1 - dark} />
        {Array.from({ length: 12 }).map((_, i) => {
          const w = 70 + rnd(i + 3) * 40, h = 120 + rnd(i * 9) * 180, x = 10 + i * 90;
          return (
            <g key={i}>
              <rect x={x} y={960 - h} width={w} height={h} fill="#141b2c" stroke="#0a0e18" strokeWidth={3} />
              {Array.from({ length: Math.floor(h / 34) }).map((_, r) => [0, 1, 2].map((c) => {
                const off = rnd(i * 31 + r * 7 + c) < 0.25;
                const goOff = rnd(i * 13 + r + c * 5) < dark + 0.05;
                return <rect key={`${r}-${c}`} x={x + 10 + c * (w - 20) / 3} y={960 - h + 14 + r * 34} width={(w - 20) / 3 - 8} height={16} fill="#ffd86b" opacity={off || goOff ? 0.05 : 0.85} />;
              }))}
            </g>
          );
        })}
        {/* torres eléctricas y cables */}
        {[160, 920].map((x, i) => (
          <g key={i} transform={`translate(${x} 560)`}>
            <path d="M-30 200 L0 0 L30 200 M-20 130 L20 130 M-12 70 L12 70 M-50 30 L50 30" stroke="#5a6478" strokeWidth={6} fill="none" />
          </g>
        ))}
        <path d="M110 590 Q 540 680 970 590" stroke="#5a6478" strokeWidth={3} fill="none" />
        <path d="M110 590 Q 330 660 470 700" stroke="#7fe9ff" strokeWidth={3} fill="none" opacity={(1 - hit) * 0.7} />
        <Substation x={540} y={740} s={0.95 * pop(f, suT - 6, 12)} hit={hit} T={T} />
        {/* drones que llegan desde el este */}
        {Array.from({ length: 6 }).map((_, i) => {
          const st = drT - 10 + i * 3;
          const p = lerp(f, [st, suT + 6 + i * 2], [0, 1], null);
          const x = 1150 - (1150 - (420 + i * 45)) * p, y = 520 + i * 18 + 200 * p * p;
          return p > 0 && p < 1 ? <Drone key={i} x={x} y={y} s={1.6} c="#8a93a8" /> : null;
        })}
        {[0, 1, 2].map((i) => {
          const b = lerp(f, [suT + 4 + i * 4, suT + 24 + i * 4], [0, 1]);
          return <circle key={i} cx={450 + i * 90} cy={700} r={150 * b} fill="url(#ua-boom)" opacity={b > 0 ? 1 - b * 0.8 : 0} />;
        })}
        <g transform="translate(140 520)" opacity={pop(f, ruT, 10)}><RussiaFlag x={-50} y={-30} w={100} h={60} /></g>
        <g transform="translate(940 520)" opacity={pop(f, ucT, 10)}><UkraineFlag x={-50} y={-30} w={100} h={60} /></g>
      </g>
      {/* tarjetas: 6 regiones atacadas / 9 sin luz */}
      <Card x={290} y={560} w={300} h={120} s={pop(f, seT, 10) * 0.85 * (1 - ph2)} bg="#e3122b">
        <text x={0} y={-12} textAnchor="middle" fontFamily={HEAD} fontSize={52} fill="#fff">6 REGIONES</text>
        <text x={0} y={36} textAnchor="middle" fontFamily={HEAD} fontSize={28} fill="#fff">ATACADAS</text>
      </Card>
      <Card x={790} y={560} w={300} h={120} s={pop(f, nuT, 10) * 0.85 * (1 - ph2)} bg="#0c1224">
        <text x={0} y={-12} textAnchor="middle" fontFamily={HEAD} fontSize={52} fill="#ffd23f">9 REGIONES</text>
        <text x={0} y={36} textAnchor="middle" fontFamily={HEAD} fontSize={28} fill="#fff">CON CORTES DE LUZ</text>
      </Card>
      {/* fase 2: Zaporiyia, nueve heridos */}
      <g opacity={ph2}>
        <g transform="translate(540 600)">
          <rect x={-260} y={-60} width={520} height={110} rx={20} fill="#0c1224" stroke="#ffd23f" strokeWidth={5} />
          <text x={0} y={18} textAnchor="middle" fontFamily={HEAD} fontSize={62} fill="#ffd23f">ZAPORIYIA</text>
        </g>
        <g transform={`translate(540 800) scale(${pop(f, heT - 4, 12)})`}>
          <rect x={-200} y={-80} width={400} height={160} rx={24} fill="#ffffff" stroke={OUT} strokeWidth={6} />
          <g transform="translate(-120 0)"><rect x={-16} y={-50} width={32} height={100} fill="#e3122b" /><rect x={-50} y={-16} width={100} height={32} fill="#e3122b" /></g>
          <text x={60} y={0} textAnchor="middle" fontFamily={HEAD} fontSize={86} fill={OUT}>9</text>
          <text x={60} y={56} textAnchor="middle" fontFamily={HEAD} fontSize={36} fill="#e3122b">HERIDOS</text>
        </g>
      </g>
    </svg>
  );
};

/* ===================== 01-12: SARKOZY, CINCO AÑOS EN APELACIÓN ===================== */
export const SarkozyScene: React.FC<P> = ({ f, T, seg }) => {
  const frT = wordAt(seg, 'francia'), coT = wordAt(seg, 'confirma'), ciT = wordAt(seg, 'cinco'), saT = wordAt(seg, 'sarkozy');
  const liT = wordAt(seg, 'libia'), caT = wordAt(seg, 'campana'), doT = wordAt(seg, 'dos'), voT = wordAt(seg, 'votar');
  const prT = wordAt(seg, 'prision'), reT = wordAt(seg, 'recurrira');
  const ph1 = lerp(f, [voT - 6, voT + 2], [1, 0], null);
  const ph2 = lerp(f, [voT - 4, voT + 4], [0, 1], null);
  const strike = Math.max(0, Math.sin(Math.min(Math.PI, Math.max(0, (f - coT + 2) / 7) * Math.PI)));
  const money = lerp(f, [liT - 4, caT + 10], [0, 1]);
  const doorOpen = lerp(f, [prT, prT + 14], [0, 1]);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="sk-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141022" /><stop offset="0.5" stopColor="#2a2240" /><stop offset="1" stopColor="#08060e" /></linearGradient>
        <linearGradient id="sk-stone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8e0cc" /><stop offset="1" stopColor="#b8ad94" /></linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#sk-bg)" />
      {/* torre Eiffel al fondo */}
      <g transform="translate(940 960)" opacity={0.35}>
        <path d="M-70 0 Q -30 -120 -14 -330 L14 -330 Q 30 -120 70 0 L44 0 Q 0 -70 -44 0 Z" fill="#c9b38a" />
        <path d="M-40 -110 L40 -110 M-24 -220 L24 -220" stroke="#c9b38a" strokeWidth={8} />
        <path d="M0 -330 L0 -380" stroke="#c9b38a" strokeWidth={6} />
      </g>
      <g opacity={ph1}>
        {/* Palacio de Justicia */}
        <g transform={`translate(330 760) scale(${0.85 + 0.15 * pop(f, frT - 4, 12)})`}>
          <rect x={-260} y={-120} width={520} height={250} fill="url(#sk-stone)" stroke={OUT} strokeWidth={5} />
          <path d="M-280 -120 L0 -230 L280 -120 Z" fill="#d8ceb4" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
          {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={-220 + i * 82} y={-110} width={30} height={230} fill="#f4eedf" stroke={OUT} strokeWidth={3} />)}
          <rect x={-60} y={30} width={120} height={100} rx={60} fill="#2a2240" stroke={OUT} strokeWidth={4} />
          <rect x={-300} y={130} width={600} height={30} fill="#b8ad94" stroke={OUT} strokeWidth={4} />
          <text x={0} y={-150} textAnchor="middle" fontFamily={HEAD} fontSize={22} fill={OUT}>COUR D'APPEL</text>
          <g transform="translate(0 -270)"><path d="M0 0 L0 -60" stroke="#c9ced8" strokeWidth={5} /><g transform={`skewY(${Math.sin(T * 0.15) * 4})`}><FranceFlag x={0} y={-60} w={80} h={50} /></g></g>
        </g>
        {/* mazo */}
        <g transform={`translate(780 640) rotate(${-40 + strike * 50})`} opacity={pop(f, coT - 6, 10)}>
          <rect x={-10} y={0} width={20} height={150} rx={8} fill="#8a5a34" stroke={OUT} strokeWidth={4} />
          <rect x={-60} y={-40} width={120} height={50} rx={14} fill="#6a4024" stroke={OUT} strokeWidth={5} />
        </g>
        <rect x={700} y={770} width={170} height={30} rx={8} fill="#5a3a22" stroke={OUT} strokeWidth={4} opacity={pop(f, coT - 6, 10)} />
        {strike > 0.8 && <circle cx={790} cy={770} r={80} fill="none" stroke="#ffd23f" strokeWidth={6} opacity={0.7} />}
        <Card x={790} y={540} w={330} h={120} s={pop(f, ciT, 10) * 0.9} bg="#e3122b">
          <text x={0} y={22} textAnchor="middle" fontFamily={HEAD} fontSize={64} fill="#fff">5 AÑOS</text>
        </Card>
        <Pill x={330} y={530} text="NICOLAS SARKOZY" s={pop(f, saT, 10) * 0.7} bg="#2a3248" />
        {/* financiación libia → campaña 2007 */}
        <g opacity={pop(f, liT - 4, 10)}>
          <g transform="translate(760 880)">
            <rect x={-110} y={-36} width={220} height={72} rx={14} fill="#0c1224" stroke="#2fb36a" strokeWidth={4} />
            <text x={0} y={14} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill="#2fb36a">LIBIA → 2007</text>
          </g>
          {[0, 1, 2, 3].map((i) => {
            const p = (money * 1.6 + i * 0.25) % 1;
            return <text key={i} x={620 - p * 200} y={860 - Math.sin(p * Math.PI) * 50} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill="#7dffb0" opacity={money > 0 ? Math.sin(p * Math.PI) : 0}>€</text>;
          })}
        </g>
        <Pill x={540} y={930} text={doT < 9999 && f >= doT ? 'CAMPAÑA DE 2007' : 'FINANCIACIÓN LIBIA'} s={pop(f, caT, 10) * 0.55} bg="#1f6fe0" />
      </g>
      {/* fase 2: sin voto, no entra en prisión, recurre */}
      <g opacity={ph2}>
        <g transform={`translate(290 720) scale(${pop(f, voT - 4, 11)})`}>
          <rect x={-130} y={-80} width={260} height={190} rx={14} fill="#dfe6f1" stroke={OUT} strokeWidth={6} opacity={0.9} />
          <rect x={-70} y={-86} width={140} height={14} rx={6} fill={OUT} />
          <rect x={-40} y={-150} width={80} height={110} fill="#ffffff" stroke={OUT} strokeWidth={4} transform="rotate(-6)" />
          <text x={0} y={60} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill="#1f4fa0">2027</text>
          <path d="M-110 -100 L110 120 M110 -100 L-110 120" stroke="#e3122b" strokeWidth={18} strokeLinecap="round" opacity={pop(f, voT + 6, 10)} />
        </g>
        <Pill x={290} y={900} text="SIN VOTO EN LAS PRESIDENCIALES" s={pop(f, voT + 4, 10) * 0.5} bg="#e3122b" />
        {/* celda con la puerta abierta */}
        <g transform={`translate(780 720) scale(${pop(f, prT - 8, 11)})`}>
          <rect x={-140} y={-150} width={280} height={300} rx={8} fill="#1a1d26" stroke={OUT} strokeWidth={6} />
          <g transform={`translate(-130 0) scale(${1 - doorOpen * 0.85} 1)`}>
            <rect x={0} y={-140} width={260} height={280} fill="none" />
            {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={10 + i * 38} y={-140} width={12} height={280} fill="#9aa3b4" stroke={OUT} strokeWidth={2} />)}
            <rect x={0} y={-140} width={260} height={16} fill="#9aa3b4" stroke={OUT} strokeWidth={3} />
            <rect x={0} y={124} width={260} height={16} fill="#9aa3b4" stroke={OUT} strokeWidth={3} />
          </g>
        </g>
        <Pill x={780} y={540} text="POR AHORA, NO" s={pop(f, prT + 4, 10) * 0.65} bg="#2a3248" />
      </g>
      <Stamp x={540} y={680} text="RECURRIRÁ" s={pop(f, reT, 9)} color="#ff9a1f" rot={-5} size={64} />
    </svg>
  );
};

/* ===================== 01-12: EL IBEX, PLANO TRAS EL 29-N ===================== */
export const IbexPlanoScene: React.FC<P> = ({ f, T, seg }) => {
  const boT = wordAt(seg, 'bolsa'), inT = wordAt(seg, 'inmuta'), ibT = wordAt(seg, 'ibex'), plT = wordAt(seg, 'plano');
  const diT = wordAt(seg, 'diecinueve'), puT = wordAt(seg, 'puig'), suT = wordAt(seg, 'sube'), ciT = wordAt(seg, 'cinco'), sgT = wordAt(seg, 'sigueme');
  const draw = lerp(f, [boT - 4, plT + 6], [0, 1], null);
  const cnt = lerp(f, [diT - 4, diT + 26], [0, 19384]);
  const bar = lerp(f, [suT - 2, ciT + 14], [0, 1]);
  const bubble = Math.sin(T * 0.08) * 6 * (1 - lerp(f, [plT - 4, plT + 8], [0, 1]));
  // gráfico: arranca subiendo (apertura +1,5 %) y se aplana
  const pts: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const x = 120 + i * 9.6;
    if (i / 60 > draw) break;
    const base = i < 12 ? -i * 7 : -84 + (i - 12) * 1.7;
    const y = 760 + base + Math.sin(i * 1.7) * 6;
    pts.push(`${x},${Math.min(760, y)}`);
  }
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="ib-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#04121a" /><stop offset="0.5" stopColor="#0b2a33" /><stop offset="1" stopColor="#020a0e" /></linearGradient>
        <linearGradient id="ib-bar" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#1f9d55" /><stop offset="1" stopColor="#7dffb0" /></linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ib-bg)" />
      {/* cinta de cotizaciones */}
      <g opacity={0.8}>
        <rect y={466} width={1080} height={44} fill="#0a1a22" />
        <text x={1080 - ((T * 4) % 2200)} y={498} fontFamily={HEAD} fontSize={28} fill="#7dffb0" letterSpacing={2}>
          PUIG +5,61 %   ·   REPSOL +2,63 %   ·   INDRA +2,06 %   ·   IBEX 35 +0,04 %   ·   PUIG +5,61 %   ·   REPSOL +2,63 %   ·   INDRA +2,06 %   ·   IBEX 35 +0,04 %
        </text>
      </g>
      {/* panel con el gráfico */}
      <g opacity={pop(f, 0, 12)}>
        <rect x={90} y={530} width={640} height={300} rx={20} fill="#081820" stroke="#1f4a55" strokeWidth={4} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M110 ${580 + i * 60} L710 ${580 + i * 60}`} stroke="#14343e" strokeWidth={2} />)}
        <path d="M110 760 L710 760" stroke="#3a6a76" strokeWidth={2} strokeDasharray="8 8" />
        {pts.length > 1 && <polyline points={pts.join(' ')} fill="none" stroke="#7dffb0" strokeWidth={6} strokeLinejoin="round" />}
        <text x={120} y={572} fontFamily={HEAD} fontSize={30} fill="#9fd8e0" opacity={pop(f, ibT, 10)}>IBEX 35</text>
        <text x={700} y={572} textAnchor="end" fontFamily={HEAD} fontSize={30} fill="#7dffb0" opacity={pop(f, plT, 10)}>+0,04 %</text>
      </g>
      {/* nivel de burbuja: plano */}
      <g transform={`translate(410 900) scale(${pop(f, inT - 2, 10)})`}>
        <rect x={-260} y={-34} width={520} height={68} rx={14} fill="#ffd23f" stroke={OUT} strokeWidth={5} />
        <rect x={-80} y={-20} width={160} height={40} rx={20} fill="#c8f7c5" stroke={OUT} strokeWidth={4} />
        <path d="M-24 -20 L-24 20 M24 -20 L24 20" stroke={OUT} strokeWidth={3} />
        <ellipse cx={bubble} cy={0} rx={18} ry={12} fill="#ffffff" opacity={0.9} />
        <text x={-170} y={12} textAnchor="middle" fontFamily={HEAD} fontSize={28} fill={OUT}>PLANO</text>
        <text x={170} y={12} textAnchor="middle" fontFamily={HEAD} fontSize={28} fill={OUT}>29-N</text>
      </g>
      {/* contador de puntos */}
      <g transform={`translate(410 680) scale(${pop(f, diT - 4, 10)})`} opacity={Math.min(1, pop(f, diT - 4, 10) * 1.5)}>
        <rect x={-190} y={-50} width={380} height={100} rx={20} fill="#0c1224" stroke="#7dffb0" strokeWidth={4} opacity={0.92} />
        <text x={0} y={22} textAnchor="middle" fontFamily={HEAD} fontSize={60} fill="#ffffff">{fmtCount(cnt)}</text>
      </g>
      {/* barra de Puig */}
      <g transform="translate(880 860)" opacity={pop(f, puT - 4, 10)}>
        <rect x={-70} y={-300 * bar} width={140} height={300 * bar} rx={10} fill="url(#ib-bar)" stroke={OUT} strokeWidth={5} />
        <rect x={-90} y={0} width={180} height={50} rx={10} fill="#0c1224" stroke="#7dffb0" strokeWidth={3} />
        <text x={0} y={36} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill="#ffffff">PUIG</text>
        <text x={0} y={-300 * bar - 16} textAnchor="middle" fontFamily={HEAD} fontSize={44} fill="#7dffb0" opacity={bar}>{`+${(5.61 * bar).toFixed(2).replace('.', ',')} %`}</text>
      </g>
      <Pill x={540} y={950} text="¡SÍGUEME!" s={pop(f, sgT, 9) * 0.7} bg="#ff2d55" />
    </svg>
  );
};

/* ===================== 02-12: NAUFRAGIO FRENTE A MAURITANIA RUMBO A CANARIAS ===================== */
const SenegalFlag: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g>
    <rect x={x} y={y} width={w / 3} height={h} fill="#00853f" />
    <rect x={x + w / 3} y={y} width={w / 3} height={h} fill="#fdef42" />
    <rect x={x + (2 * w) / 3} y={y} width={w / 3} height={h} fill="#e31b23" />
    <polygon points={star(x + w / 2, y + h / 2, h * 0.2)} fill="#00853f" />
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={OUT} strokeWidth={4} />
  </g>
);
const MauritaniaFlag: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill="#00a95c" />
    <rect x={x} y={y} width={w} height={h * 0.15} fill="#d01c1f" />
    <rect x={x} y={y + h * 0.85} width={w} height={h * 0.15} fill="#d01c1f" />
    <path d={`M${x + w * 0.32} ${y + h * 0.42} A ${w * 0.18} ${w * 0.18} 0 0 0 ${x + w * 0.68} ${y + h * 0.42} A ${w * 0.15} ${w * 0.13} 0 0 1 ${x + w * 0.32} ${y + h * 0.42} Z`} fill="#ffd700" />
    <polygon points={star(x + w / 2, y + h * 0.36, h * 0.09)} fill="#ffd700" />
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={OUT} strokeWidth={4} />
  </g>
);
export const NaufragioMauritaniaScene: React.FC<P> = ({ f, T, seg }) => {
  const caT = wordAt(seg, 'canarias'), ciT = wordAt(seg, 'cien'), muT = wordAt(seg, 'mueren'), naT = wordAt(seg, 'naufragar');
  const maT = wordAt(seg, 'mauritania'), haT = wordAt(seg, 'habia'), seT = wordAt(seg, 'senegal'), trT = wordAt(seg, 'trescientas');
  const reT = wordAt(seg, 'rescatadas'), ci2T = wordAt(seg, 'cien', 1), deT = wordAt(seg, 'decenas'), dsT = wordAt(seg, 'desaparecidos');
  const ph1 = lerp(f, [haT - 8, haT], [1, 0], null);
  const ph2 = lerp(f, [haT - 6, haT + 4], [0, 1], null);
  const route = lerp(f, [caT - 4, caT + 30], [0, 1]);
  const cnt = lerp(f, [ciT - 2, ciT + 26], [0, 100]);
  const ppl = lerp(f, [trT - 2, trT + 24], [0, 300]);
  const resc = lerp(f, [ci2T - 2, ci2T + 22], [0, 100]);
  // ruta Senegal → Mauritania (naufragio) → Canarias en coordenadas del mapa
  const P0 = [700, 900], P1 = [660, 720], P2 = [420, 520];
  const bez = (t: number) => {
    const a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, c = t * t;
    return [a * P0[0] + b * 760 + c * P2[0], a * P0[1] + b * 700 + c * P2[1]];
  };
  const cut = 0.48; // punto del naufragio en la ruta
  const boatT = Math.min(route, cut);
  const [bx, by] = bez(boatT);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="nm-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#040814" /><stop offset="0.5" stopColor="#0b1a30" /><stop offset="1" stopColor="#02040a" /></linearGradient>
        <linearGradient id="nm-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0d2a4a" /><stop offset="1" stopColor="#04101e" /></linearGradient>
        <radialGradient id="nm-pulse"><stop offset="0" stopColor="#ff3b3b" stopOpacity="0.9" /><stop offset="1" stopColor="#ff3b3b" stopOpacity="0" /></radialGradient>
        <linearGradient id="nm-beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff8c8" stopOpacity="0.5" /><stop offset="1" stopColor="#fff8c8" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#nm-bg)" />
      {/* ===== fase 1: mapa de la ruta atlántica ===== */}
      <g opacity={ph1}>
        <rect x={40} y={470} width={1000} height={490} rx={28} fill="url(#nm-sea)" stroke="#2a4a74" strokeWidth={5} />
        {/* cuadrícula de latitud/longitud */}
        {Array.from({ length: 9 }).map((_, i) => <path key={'v' + i} d={`M${140 + i * 100} 475 L${140 + i * 100} 955`} stroke="#4d7ab0" strokeOpacity={0.12} strokeWidth={2} />)}
        {Array.from({ length: 4 }).map((_, i) => <path key={'h' + i} d={`M45 ${560 + i * 100} L1035 ${560 + i * 100}`} stroke="#4d7ab0" strokeOpacity={0.12} strokeWidth={2} />)}
        {/* costa africana */}
        <path d="M1040 475 L560 475 Q 590 520 600 560 Q 640 610 650 660 Q 690 690 700 730 Q 720 790 740 840 Q 730 900 760 955 L1040 955 Z" fill="#c9a46a" stroke={OUT} strokeWidth={5} />
        <path d="M1040 475 L600 475 Q 620 520 640 560 Q 680 610 690 660 Q 730 690 740 730 Q 760 790 780 840 Q 770 900 800 955 L1040 955 Z" fill="#b38d55" opacity={0.6} />
        {/* Canarias */}
        {[[300, 520, 22], [360, 530, 18], [420, 520, 26], [480, 512, 20], [530, 505, 16], [250, 540, 12], [220, 560, 9]].map(([x, y, r], i) => (
          <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.6} fill="#e3c88e" stroke={OUT} strokeWidth={3} opacity={pop(f, caT - 6 + i, 12)} />
        ))}
        <text x={370} y={588} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill="#ffe7a8" opacity={pop(f, caT, 10)}>CANARIAS</text>
        <text x={900} y={640} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill={OUT} opacity={pop(f, maT, 10)}>MAURITANIA</text>
        <text x={900} y={880} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill={OUT} opacity={pop(f, caT, 10)}>SENEGAL</text>
        <g transform="translate(900 680)" opacity={pop(f, maT, 10)}><MauritaniaFlag x={-36} y={-22} w={72} h={44} /></g>
        <g transform="translate(900 920)" opacity={pop(f, caT, 10)}><SenegalFlag x={-36} y={-22} w={72} h={44} /></g>
        {/* ruta discontinua: se corta en el naufragio */}
        <path d={`M${P0[0]} ${P0[1]} Q 760 700 ${P2[0]} ${P2[1]}`} fill="none" stroke="#ff9a5a" strokeWidth={5} strokeDasharray="14 12" pathLength={1000} strokeDashoffset={0} opacity={0.25 * route} />
        {Array.from({ length: 30 }).map((_, i) => {
          const t = i / 30;
          if (t > boatT) return null;
          const [x, y] = bez(t);
          return <circle key={i} cx={x} cy={y} r={5} fill="#ff9a5a" />;
        })}
        {/* cayuco en camino */}
        <Cayuco x={bx} y={by} s={1.3} r={-30} />
        {/* punto del naufragio, frente a Nuadibú */}
        {f >= naT && (() => {
          const [nx, ny] = bez(cut);
          const pl = (T % 30) / 30;
          return (
            <g>
              <circle cx={nx} cy={ny} r={30 + pl * 70} fill="url(#nm-pulse)" opacity={1 - pl} />
              <g transform={`translate(${nx} ${ny}) scale(${pop(f, naT, 9)})`}>
                <path d="M-22 -22 L22 22 M22 -22 L-22 22" stroke="#ff3b3b" strokeWidth={10} strokeLinecap="round" />
              </g>
              <Pill x={nx - 60} y={ny - 80} text="NAUFRAGIO" s={pop(f, naT + 4, 10) * 0.7} bg="#e3122b" />
              <text x={nx + 30} y={ny + 60} fontFamily={HEAD} fontSize={26} fill="#fff" opacity={pop(f, maT, 10) * 0.85}>NUADIBÚ</text>
            </g>
          );
        })()}
        {/* contador de víctimas, sobrio */}
        <Card x={250} y={790} w={340} h={170} s={pop(f, ciT - 4, 12) * 0.9} bg="#0a0d16">
          <text x={0} y={-30} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill="#d8d8d8">AL MENOS</text>
          <text x={0} y={44} textAnchor="middle" fontFamily={HEAD} fontSize={82} fill="#ffffff">{Math.round(cnt)}</text>
          <text x={0} y={74} textAnchor="middle" fontFamily={HEAD} fontSize={24} fill="#ff8a8a" opacity={pop(f, muT, 10)}>MUERTOS</text>
        </Card>
      </g>
      {/* ===== fase 2: el mar de noche, cifras del rescate ===== */}
      <g opacity={ph2}>
        <rect y={470} width={1080} height={510} fill="url(#nm-sea)" />
        {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={rnd(i + 301) * 1080} cy={480 + rnd(i * 5 + 2) * 120} r={1.2 + rnd(i) * 1.4} fill="#fff" opacity={0.2 + 0.4 * Math.abs(Math.sin(T * 0.05 + i))} />)}
        {Array.from({ length: 9 }).map((_, i) => {
          const y = 640 + i * 38;
          let d = `M-20 ${y}`;
          for (let x = -20; x <= 1100; x += 40) d += ` L${x} ${y + Math.sin(x * 0.018 + T * 0.07 + i) * (5 + i)}`;
          return <path key={i} d={d} fill="none" stroke="#7fb0e0" strokeOpacity={0.16} strokeWidth={2} />;
        })}
        {/* cayuco volcado */}
        <g transform={`translate(560 ${800 + Math.sin(T * 0.06) * 6}) rotate(${172 + Math.sin(T * 0.05) * 3}) scale(3.2)`}>
          <path d="M-50 -6 Q 0 4 50 -6 L40 14 Q 0 22 -40 14 Z" fill="#c98a33" stroke={OUT} strokeWidth={2} />
          <path d="M-44 0 L44 0" stroke="#2a6bd8" strokeWidth={2} />
        </g>
        {/* chalecos y restos flotando */}
        {Array.from({ length: 8 }).map((_, i) => (
          <rect key={i} x={180 + i * 100 + Math.sin(T * 0.04 + i) * 10} y={880 + rnd(i + 5) * 50 + Math.sin(T * 0.08 + i) * 4} width={26} height={14} rx={4} fill={i % 3 ? '#ff7a1f' : '#c9ced8'} opacity={0.75} />
        ))}
        {/* foco de rescate */}
        <path d={`M1080 600 L${560 + Math.sin(T * 0.04) * 80} 760 L${600 + Math.sin(T * 0.04) * 80} 880 Z`} fill="url(#nm-beam)" transform="scale(-1 1) translate(-1080 0)" opacity={0.35} />
        {/* tarjetas: a bordo, rescatados, desaparecidos */}
        <Card x={190} y={570} w={300} h={140} s={pop(f, trT - 4, 11) * 0.9} bg="#2a3248">
          <text x={0} y={-22} textAnchor="middle" fontFamily={HEAD} fontSize={26} fill="#cfd8ea">A BORDO</text>
          <text x={0} y={44} textAnchor="middle" fontFamily={HEAD} fontSize={64} fill="#fff">{`≈${Math.round(ppl)}`}</text>
        </Card>
        <Card x={540} y={570} w={300} h={140} s={pop(f, reT - 6, 11) * 0.9} bg="#1f6fe0">
          <text x={0} y={-22} textAnchor="middle" fontFamily={HEAD} fontSize={26} fill="#e6f0ff">RESCATADOS</text>
          <text x={0} y={44} textAnchor="middle" fontFamily={HEAD} fontSize={64} fill="#fff">{`+${Math.round(resc)}`}</text>
        </Card>
        <Card x={890} y={570} w={300} h={140} s={pop(f, deT - 2, 11) * 0.9} bg="#0a0d16">
          <text x={0} y={-22} textAnchor="middle" fontFamily={HEAD} fontSize={26} fill="#d8d8d8">DESAPARECIDOS</text>
          <text x={0} y={44} textAnchor="middle" fontFamily={HEAD} fontSize={56} fill="#fff">DECENAS</text>
        </Card>
        <g transform="translate(540 940)" opacity={pop(f, seT, 10)}>
          <g transform="translate(-150 0)"><SenegalFlag x={-36} y={-22} w={72} h={44} /></g>
          <path d="M-90 0 L90 0" stroke="#ff9a5a" strokeWidth={5} strokeDasharray="10 8" />
          <path d="M80 -10 L96 0 L80 10" fill="none" stroke="#ff9a5a" strokeWidth={5} />
          <text x={170} y={12} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill="#ffe7a8">CANARIAS</text>
        </g>
        {/* lazo negro de luto */}
        <g transform={`translate(960 860) scale(${pop(f, dsT, 14) * 0.9})`}>
          <circle r={50} fill="#0a0d16" stroke="#e8e8e8" strokeWidth={4} />
          <path d="M0 -26 Q 20 6 -8 34 M0 -26 Q -20 6 8 34" stroke="#e8e8e8" strokeWidth={7} fill="none" />
        </g>
      </g>
    </svg>
  );
};

/* ===================== 02-12: FEIJÓO PRESENTA ONCE PRIORIDADES; PP + VOX; GESTORA DEL PSOE ===================== */
const PlanTile: React.FC<{ x: number; y: number; s: number; label: string; kind: string; col: string }> = ({ x, y, s, label, kind, col }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={Math.min(1, s * 1.5)}>
    <rect x={-105} y={-70} width={210} height={150} rx={20} fill="#ffffff" stroke={OUT} strokeWidth={5} />
    <rect x={-105} y={40} width={210} height={40} rx={0} fill={col} />
    <rect x={-105} y={-70} width={210} height={150} rx={20} fill="none" stroke={OUT} strokeWidth={5} />
    <text x={0} y={70} textAnchor="middle" fontFamily={HEAD} fontSize={label.length > 10 ? 24 : 28} fill="#fff">{label}</text>
    <g transform="translate(0 -14)">
      {kind === 'house' && (<g><path d="M-40 0 L0 -36 L40 0 Z" fill="#e3122b" stroke={OUT} strokeWidth={4} /><rect x={-30} y={0} width={60} height={42} fill="#ffd23f" stroke={OUT} strokeWidth={4} /><rect x={-8} y={16} width={16} height={26} fill="#5a3a22" /></g>)}
      {kind === 'passport' && (<g><rect x={-28} y={-38} width={56} height={76} rx={6} fill="#7a1020" stroke={OUT} strokeWidth={4} /><circle cx={0} cy={-6} r={14} fill="none" stroke="#ffd23f" strokeWidth={4} /><rect x={-16} y={18} width={32} height={6} fill="#ffd23f" /></g>)}
      {kind === 'piggy' && (<g><ellipse cx={0} cy={6} rx={40} ry={30} fill="#ff9fb3" stroke={OUT} strokeWidth={4} /><circle cx={28} cy={-2} r={4} fill={OUT} /><rect x={-8} y={-26} width={16} height={5} fill={OUT} /><rect x={-26} y={30} width={10} height={12} fill="#ff9fb3" stroke={OUT} strokeWidth={3} /><rect x={14} y={30} width={10} height={12} fill="#ff9fb3" stroke={OUT} strokeWidth={3} /><circle cx={0} cy={-44} r={12} fill="#ffd23f" stroke={OUT} strokeWidth={3} /></g>)}
      {kind === 'tax' && (<g><circle r={36} fill="#2fb36a" stroke={OUT} strokeWidth={4} /><text x={0} y={18} textAnchor="middle" fontFamily={HEAD} fontSize={50} fill="#fff">%</text><path d="M30 -30 L44 -12 L50 -36 Z" fill="#fff" stroke={OUT} strokeWidth={3} transform="rotate(180 40 -24)" /></g>)}
    </g>
  </g>
);
export const FeijooPlanScene: React.FC<P> = ({ f, T, seg }) => {
  const feT = wordAt(seg, 'feijoo'), onT = wordAt(seg, 'once'), prT = wordAt(seg, 'prioridades'), goT = wordAt(seg, 'gobernar');
  const viT = wordAt(seg, 'vivienda'), inT = wordAt(seg, 'inmigracion'), peT = wordAt(seg, 'pensiones'), imT = wordAt(seg, 'impuestos');
  const reT = wordAt(seg, 'recuerda'), voT = wordAt(seg, 'vox'), ppT = wordAt(seg, 'pp'), seT = wordAt(seg, 'setenta'), diT = wordAt(seg, 'diputados'), caT = wordAt(seg, 'cambio');
  const psT = wordAt(seg, 'psoe'), saT = wordAt(seg, 'sabado'), geT = wordAt(seg, 'gestora'), snT = wordAt(seg, 'sanchez');
  const ph1 = lerp(f, [reT - 8, reT], [1, 0], null);
  const ph2 = lerp(f, [reT - 6, reT + 4], [0, 1], null) * lerp(f, [psT - 8, psT], [1, 0], null);
  const ph3 = lerp(f, [psT - 6, psT + 4], [0, 1], null);
  const eleven = Math.round(lerp(f, [onT - 2, onT + 14], [0, 11]));
  const unroll = lerp(f, [feT, onT + 6], [0, 1]);
  const pct = lerp(f, [seT - 2, seT + 26], [0, 72]);
  // hemiciclo de 186 escaños del "cambio": 134 PP + 52 Vox
  const seats: { x: number; y: number; i: number }[] = [];
  const rows = [30, 34, 38, 42, 42];
  let k = 0;
  rows.forEach((n, r) => {
    const R = 150 + r * 46;
    for (let j = 0; j < n; j++) { const a = Math.PI - (j / (n - 1)) * Math.PI; seats.push({ x: Math.cos(a) * R, y: -Math.sin(a) * R, i: k++ }); }
  });
  seats.sort((a, b) => Math.atan2(-a.y, -a.x) - Math.atan2(-b.y, -b.x));
  const fill = lerp(f, [ppT - 6, seT + 30], [0, seats.length], null);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="fp-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a1630" /><stop offset="0.5" stopColor="#13306a" /><stop offset="1" stopColor="#050a18" /></linearGradient>
        <pattern id="fp-grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0 L0 0 0 40" fill="none" stroke="#8fc0ff" strokeOpacity="0.22" strokeWidth="2" /></pattern>
        <linearGradient id="fp-blue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d5fc4" /><stop offset="1" stopColor="#123f8c" /></linearGradient>
        <radialGradient id="fp-spot"><stop offset="0" stopColor="#ffffff" stopOpacity="0.25" /><stop offset="1" stopColor="#ffffff" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#fp-bg)" />
      <Particles T={T} n={26} color="#bcd8ff" seed={8123} speed={0.2} size={2.5} op={0.35} />
      {/* ===== fase 1: el plano del "plan de gobierno" ===== */}
      <g opacity={ph1}>
        {/* plano azul que se desenrolla */}
        <g transform="translate(540 715)">
          <rect x={-470} y={-240} width={940 * unroll} height={480} fill="url(#fp-blue)" stroke={OUT} strokeWidth={6} />
          <rect x={-470} y={-240} width={940 * unroll} height={480} fill="url(#fp-grid)" />
          <rect x={-470 + 940 * unroll - 24} y={-250} width={48} height={500} rx={22} fill="#d7e6ff" stroke={OUT} strokeWidth={5} />
          {/* líneas de cota y esquema de un edificio */}
          <g opacity={lerp(f, [onT, onT + 12], [0, 0.6])} stroke="#dbeaff" strokeWidth={3} fill="none">
            <path d="M-440 200 L440 200" strokeDasharray="12 8" />
            <path d="M-440 190 L-440 210 M440 190 L440 210" />
          </g>
        </g>
        <text x={540} y={530} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill="#e6f0ff" letterSpacing={6} opacity={pop(f, goT - 6, 10)}>PLAN DE GOBIERNO</text>
        {/* el gran 11 */}
        <g transform={`translate(190 640) scale(${pop(f, onT - 2, 9)})`}>
          <circle r={84} fill="#ffd23f" stroke={OUT} strokeWidth={6} />
          <text x={0} y={30} textAnchor="middle" fontFamily={HEAD} fontSize={96} fill={OUT}>{eleven}</text>
          <text x={0} y={120} textAnchor="middle" fontFamily={HEAD} fontSize={28} fill="#fff" opacity={pop(f, prT, 10)}>PRIORIDADES</text>
        </g>
        {/* las cuatro que nombra */}
        <PlanTile x={480} y={650} s={pop(f, viT - 3, 10) * 0.95} label="VIVIENDA" kind="house" col="#e3122b" />
        <PlanTile x={760} y={650} s={pop(f, inT - 3, 10) * 0.95} label="INMIGRACIÓN" kind="passport" col="#7a1020" />
        <PlanTile x={480} y={850} s={pop(f, peT - 3, 10) * 0.95} label="PENSIONES" kind="piggy" col="#e0507a" />
        <PlanTile x={760} y={850} s={pop(f, imT - 3, 10) * 0.95} label="IMPUESTOS" kind="tax" col="#2fb36a" />
        <g transform="translate(190 870)" opacity={pop(f, imT + 10, 10)}>
          <text x={0} y={0} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill="#cfe0ff">+7 MÁS</text>
        </g>
      </g>
      {/* ===== fase 2: el 72 % de los diputados del cambio ===== */}
      <g opacity={ph2}>
        <ellipse cx={540} cy={820} rx={460} ry={300} fill="url(#fp-spot)" />
        <g transform="translate(540 890)">
          {seats.map((s, i) => {
            const on = i < fill;
            const isPP = i < 134;
            return <circle key={i} cx={s.x} cy={s.y} r={on ? 13 : 9} fill={on ? (isPP ? '#1f8fe0' : '#5bbf3a') : '#2a3a60'} stroke={OUT} strokeWidth={2} />;
          })}
          <text x={0} y={-24} textAnchor="middle" fontFamily={HEAD} fontSize={100} fill="#ffffff" stroke={OUT} strokeWidth={6} paintOrder="stroke">{`${Math.round(pct)} %`}</text>
          <text x={0} y={30} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill="#cfe0ff" opacity={pop(f, diT, 10)}>DE LOS DIPUTADOS DEL CAMBIO</text>
        </g>
        <Pill x={250} y={540} text="PP · 134" s={pop(f, ppT, 10) * 0.75} bg="#1f6fe0" />
        <Pill x={830} y={540} text="VOX · 52" s={pop(f, voT, 10) * 0.75} bg="#3fa82a" />
        <Pill x={540} y={950} text="186 ESCAÑOS JUNTOS" s={pop(f, caT, 10) * 0.6} bg="#2a3248" />
      </g>
      {/* ===== fase 3: el PSOE elegirá la gestora el sábado ===== */}
      <g opacity={ph3}>
        {/* fachada de Ferraz */}
        <g transform={`translate(330 760) scale(${0.9 + 0.1 * pop(f, psT - 4, 12)})`}>
          <rect x={-230} y={-260} width={460} height={440} fill="#d9cdb6" stroke={OUT} strokeWidth={6} />
          {Array.from({ length: 4 }).map((_, r) => Array.from({ length: 4 }).map((_, c) => (
            <rect key={`${r}-${c}`} x={-200 + c * 104} y={-230 + r * 90} width={60} height={60} fill={(r + c + Math.floor(T / 40)) % 5 === 0 ? '#ffe08a' : '#30405e'} stroke={OUT} strokeWidth={3} />
          )))}
          <rect x={-60} y={100} width={120} height={80} fill="#5a3a22" stroke={OUT} strokeWidth={5} />
          <rect x={-120} y={-300} width={240} height={50} rx={8} fill="#e3122b" stroke={OUT} strokeWidth={5} />
          <text x={0} y={-264} textAnchor="middle" fontFamily={HEAD} fontSize={36} fill="#fff">PSOE</text>
        </g>
        {/* calendario: sábado */}
        <g transform={`translate(800 650) scale(${pop(f, saT - 2, 10)})`} opacity={Math.min(1, pop(f, saT - 2, 10) * 1.5)}>
          <rect x={-130} y={-100} width={260} height={200} rx={20} fill="#fff" stroke={OUT} strokeWidth={6} />
          <rect x={-130} y={-100} width={260} height={60} rx={20} fill="#e3122b" />
          <rect x={-130} y={-60} width={260} height={20} fill="#e3122b" />
          <circle cx={-70} cy={-100} r={9} fill={OUT} /><circle cx={70} cy={-100} r={9} fill={OUT} />
          <text x={0} y={-56} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill="#fff">SÁBADO</text>
          <text x={0} y={46} textAnchor="middle" fontFamily={HEAD} fontSize={88} fill={OUT}>5</text>
          <text x={0} y={86} textAnchor="middle" fontFamily={HEAD} fontSize={28} fill="#7a1020">DICIEMBRE</text>
        </g>
        <Pill x={800} y={830} text="COMITÉ FEDERAL" s={pop(f, saT + 6, 10) * 0.6} bg="#2a3248" />
        <Pill x={800} y={920} text="GESTORA" s={pop(f, geT, 10) * 0.85} bg="#e3122b" size={52} />
        <Pill x={330} y={530} text="RELEVO DE SÁNCHEZ" s={pop(f, snT, 10) * 0.65} bg="#7a1020" />
      </g>
    </svg>
  );
};

/* ===================== 02-12: ATAQUE RUSO A PLENA LUZ DEL DÍA SOBRE KIEV ===================== */
export const KievDiaScene: React.FC<P> = ({ f, T, seg }) => {
  const atT = wordAt(seg, 'ataque'), plT = wordAt(seg, 'plena'), diT = wordAt(seg, 'dia'), cuT = wordAt(seg, 'cuarenta'), miT = wordAt(seg, 'misiles');
  const ciT = wordAt(seg, 'cien'), drT = wordAt(seg, 'drones'), kiT = wordAt(seg, 'kiev'), coT = wordAt(seg, 'cinco'), muT = wordAt(seg, 'muertos');
  const trT = wordAt(seg, 'treinta'), heT = wordAt(seg, 'heridos'), chT = wordAt(seg, 'cherkasi'), alT = wordAt(seg, 'alcanza'), puT = wordAt(seg, 'puente'), dnT = wordAt(seg, 'dnieper');
  const ph1 = lerp(f, [chT - 10, chT - 2], [1, 0], null);
  const ph2 = lerp(f, [chT - 8, chT], [0, 1], null);
  const nMis = Math.round(lerp(f, [cuT - 2, cuT + 18], [0, 40]));
  const nDr = Math.round(lerp(f, [ciT - 2, ciT + 18], [0, 100]));
  const hitB = lerp(f, [alT, alT + 14], [0, 1]);
  const smoke = lerp(f, [kiT - 10, kiT + 20], [0, 1]);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="kd-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5c6a80" /><stop offset="0.55" stopColor="#a9b4c4" /><stop offset="1" stopColor="#3a4250" /></linearGradient>
        <radialGradient id="kd-boom"><stop offset="0" stopColor="#fff6c8" /><stop offset="0.35" stopColor="#ffb02e" /><stop offset="0.7" stopColor="#ff3b1f" stopOpacity="0.7" /><stop offset="1" stopColor="#ff3b1f" stopOpacity="0" /></radialGradient>
        <linearGradient id="kd-river" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a7894" /><stop offset="1" stopColor="#2a3c52" /></linearGradient>
        <radialGradient id="kd-gold"><stop offset="0" stopColor="#fff3a0" /><stop offset="1" stopColor="#d4a017" /></radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="#1a1f28" />
      <rect y={460} width={1080} height={520} fill="url(#kd-sky)" />
      {/* sol pálido de invierno: es de día */}
      <circle cx={860} cy={540} r={50} fill="#fff7dc" opacity={0.7 * pop(f, diT - 6, 12)} />
      <circle cx={860} cy={540} r={90} fill="#fff7dc" opacity={0.15 * pop(f, diT - 6, 12)} />
      {/* ===== fase 1: Kiev bajo misiles y drones ===== */}
      <g opacity={ph1}>
        {/* horizonte de Kiev: bloques y cúpulas doradas */}
        <g>
          {[[40, 120, 230], [150, 90, 280], [250, 130, 200], [690, 110, 260], [810, 140, 220], [940, 100, 300]].map(([x, w, h], i) => (
            <g key={i}>
              <rect x={x} y={980 - h} width={w} height={h} fill="#4a5262" stroke={OUT} strokeWidth={4} />
              {Array.from({ length: Math.floor(h / 40) }).map((_, r) => Array.from({ length: Math.floor(w / 30) }).map((_, c) => (
                <rect key={`${r}-${c}`} x={x + 8 + c * 30} y={980 - h + 12 + r * 40} width={16} height={20} fill="#2a303c" />
              )))}
            </g>
          ))}
          {/* catedral con cúpulas */}
          <g transform="translate(520 980)">
            <rect x={-150} y={-180} width={300} height={180} fill="#e8e2d2" stroke={OUT} strokeWidth={5} />
            {[-100, 0, 100].map((x, i) => (
              <g key={i} transform={`translate(${x} ${i === 1 ? -260 : -210})`}>
                <rect x={-26} y={0} width={52} height={i === 1 ? 80 : 30} fill="#e8e2d2" stroke={OUT} strokeWidth={4} />
                <path d="M-34 4 Q -34 -50 0 -70 Q 34 -50 34 4 Z" fill="url(#kd-gold)" stroke={OUT} strokeWidth={4} />
                <path d="M0 -70 L0 -100 M-12 -88 L12 -88" stroke="#d4a017" strokeWidth={5} />
              </g>
            ))}
            <rect x={-30} y={-90} width={60} height={90} rx={30} fill="#7a5a32" stroke={OUT} strokeWidth={4} />
          </g>
        </g>
        {/* columnas de humo tras los impactos */}
        {[[200, 700], [760, 720], [900, 680]].map(([x, y], i) => (
          <g key={i} opacity={smoke}>
            {Array.from({ length: 6 }).map((_, k) => {
              const g = ((T * 0.8 + k * 20 + i * 13) % 120) / 120;
              return <circle key={k} cx={x + Math.sin(g * 6 + i) * 20 + g * 40} cy={y + 120 - g * 260} r={30 + g * 50} fill="#2a2d33" opacity={0.6 * (1 - g)} />;
            })}
            <circle cx={x} cy={y + 130} r={28} fill="url(#kd-boom)" opacity={0.6 + 0.3 * Math.sin(T * 0.6 + i)} />
          </g>
        ))}
        {/* misiles y drones cruzando el cielo */}
        {Array.from({ length: 6 }).map((_, i) => {
          const st = miT - 6 + i * 6;
          const p = ((f - st) % 46) / 46;
          if (f < st) return null;
          const x = 1150 - p * 1300, y = 500 + i * 28 + p * 200;
          return <Missile key={i} x={x} y={y} r={170} s={0.7} />;
        })}
        {Array.from({ length: 14 }).map((_, i) => {
          if (f < drT - 4 + i) return null;
          const x = ((1150 - (f - drT) * (4 + rnd(i) * 3) - i * 70) % 1300 + 1300) % 1300 - 100;
          return <Drone key={i} x={x} y={520 + rnd(i + 3) * 150 + Math.sin(T * 0.2 + i) * 6} s={0.9} />;
        })}
        {/* contadores */}
        <Card x={250} y={560} w={330} h={130} s={pop(f, cuT - 4, 11) * 0.85} bg="#0a0d16">
          <text x={0} y={-18} textAnchor="middle" fontFamily={HEAD} fontSize={26} fill="#ffb08a">MISILES</text>
          <text x={0} y={46} textAnchor="middle" fontFamily={HEAD} fontSize={64} fill="#fff">{nMis}</text>
        </Card>
        <Card x={830} y={560} w={330} h={130} s={pop(f, ciT - 4, 11) * 0.85} bg="#0a0d16">
          <text x={0} y={-18} textAnchor="middle" fontFamily={HEAD} fontSize={26} fill="#ffb08a">DRONES</text>
          <text x={0} y={46} textAnchor="middle" fontFamily={HEAD} fontSize={64} fill="#fff">{`≈${nDr}`}</text>
        </Card>
        <Pill x={540} y={700} text="A PLENA LUZ DEL DÍA" s={pop(f, plT, 10) * 0.7 * (1 - lerp(f, [kiT - 6, kiT], [0, 1]))} bg="#e3122b" />
        {/* víctimas en Kiev */}
        <g transform={`translate(540 720) scale(${pop(f, kiT - 2, 10)})`} opacity={Math.min(1, pop(f, kiT - 2, 10) * 1.5)}>
          <rect x={-300} y={-70} width={600} height={140} rx={24} fill="#0a0d16" stroke="#e8e8e8" strokeWidth={4} opacity={0.92} />
          <text x={-150} y={-20} textAnchor="middle" fontFamily={HEAD} fontSize={26} fill="#d8d8d8">MUERTOS</text>
          <text x={-150} y={44} textAnchor="middle" fontFamily={HEAD} fontSize={60} fill="#fff" opacity={pop(f, coT, 10)}>5</text>
          <path d="M0 -50 L0 50" stroke="#3a4050" strokeWidth={4} />
          <text x={150} y={-20} textAnchor="middle" fontFamily={HEAD} fontSize={26} fill="#d8d8d8">HERIDOS</text>
          <text x={150} y={44} textAnchor="middle" fontFamily={HEAD} fontSize={60} fill="#fff" opacity={pop(f, trT, 10)}>35</text>
        </g>
        <g transform="translate(90 500)" opacity={pop(f, kiT, 10)}><UkraineFlag x={-40} y={-24} w={80} h={48} /></g>
      </g>
      {/* ===== fase 2: el puente de Cherkasi sobre el Dniéper ===== */}
      <g opacity={ph2}>
        <path d="M0 760 Q 300 740 540 760 Q 800 780 1080 750 L1080 980 L0 980 Z" fill="url(#kd-river)" />
        {Array.from({ length: 6 }).map((_, i) => {
          const y = 800 + i * 30;
          let d = `M-20 ${y}`;
          for (let x = -20; x <= 1100; x += 40) d += ` L${x} ${y + Math.sin(x * 0.02 + T * 0.06 + i) * 3}`;
          return <path key={i} d={d} fill="none" stroke="#c9dcef" strokeOpacity={0.2} strokeWidth={2} />;
        })}
        {/* orillas con árboles nevados */}
        <path d="M0 700 L180 700 L200 770 L0 790 Z" fill="#6a705e" stroke={OUT} strokeWidth={4} />
        <path d="M1080 700 L900 700 L880 770 L1080 780 Z" fill="#6a705e" stroke={OUT} strokeWidth={4} />
        {/* el puente, con el tramo central roto */}
        <g>
          {[160, 340, 540, 740, 920].map((x, i) => <rect key={i} x={x - 16} y={700} width={32} height={120} fill="#8a8f99" stroke={OUT} strokeWidth={4} />)}
          <rect x={140} y={680} width={360 - hitB * 30} height={30} fill="#b9bec8" stroke={OUT} strokeWidth={4} />
          <rect x={580 + hitB * 30} y={680} width={360 - hitB * 30} height={30} fill="#b9bec8" stroke={OUT} strokeWidth={4} />
          <g transform={`translate(540 ${695 + hitB * 120}) rotate(${hitB * 24})`} opacity={1 - hitB * 0.4}>
            <rect x={-60} y={-15} width={120} height={30} fill="#9aa0aa" stroke={OUT} strokeWidth={4} />
          </g>
          {/* coches detenidos */}
          {[220, 300, 650, 760].map((x, i) => <rect key={i} x={x} y={664} width={50} height={20} rx={6} fill={['#e3122b', '#1f6fe0', '#ffd23f', '#2fb36a'][i]} stroke={OUT} strokeWidth={3} />)}
        </g>
        {/* misil e impacto */}
        {f >= alT - 14 && f < alT && <Missile x={lerp(f, [alT - 14, alT], [1000, 540], null)} y={lerp(f, [alT - 14, alT], [480, 690], null)} r={155} s={0.9} />}
        <circle cx={540} cy={690} r={260 * hitB} fill="url(#kd-boom)" opacity={hitB > 0 ? 1 - hitB * 0.75 : 0} />
        {hitB > 0 && Array.from({ length: 5 }).map((_, k) => {
          const g = ((T * 0.7 + k * 24) % 120) / 120;
          return <circle key={k} cx={540 + Math.sin(g * 5 + k) * 30} cy={690 - g * 220} r={30 + g * 50} fill="#2a2d33" opacity={0.55 * (1 - g) * hitB} />;
        })}
        <Pill x={540} y={530} text="CHERKASI" s={pop(f, chT, 10) * 0.8} bg="#2a3248" />
        <Pill x={300} y={900} text="ÚNICO PUENTE" s={pop(f, puT - 4, 10) * 0.7} bg="#e3122b" />
        <Pill x={780} y={900} text="RÍO DNIÉPER" s={pop(f, dnT, 10) * 0.7} bg="#1f4fa0" />
        <g transform="translate(990 530)" opacity={pop(f, chT, 10)}><UkraineFlag x={-40} y={-24} w={80} h={48} /></g>
      </g>
    </svg>
  );
};

/* ===================== 02-12: IRÁN DICE QUE TRES PETROLEROS CHOCAN CON MINAS; BRENT +4,6 %; IBEX +0,39 % ===================== */
export const BrentOrmuzScene: React.FC<P> = ({ f, T, seg }) => {
  const irT = wordAt(seg, 'iran'), trT = wordAt(seg, 'tres'), peT = wordAt(seg, 'petroleros'), miT = wordAt(seg, 'minas'), orT = wordAt(seg, 'ormuz');
  const naT = wordAt(seg, 'nadie'), coT = wordAt(seg, 'confirmado'), brT = wordAt(seg, 'brent'), suT = wordAt(seg, 'sube'), ciT = wordAt(seg, 'cinco');
  const noT = wordAt(seg, 'noventa'), meT = wordAt(seg, 'medio'), ibT = wordAt(seg, 'ibex'), gaT = wordAt(seg, 'gana'), cuT = wordAt(seg, 'cuatro', 1), sgT = wordAt(seg, 'sigueme');
  const ph1 = lerp(f, [brT - 8, brT], [1, 0], null);
  const ph2 = lerp(f, [brT - 6, brT + 2], [0, 1], null) * lerp(f, [ibT - 8, ibT], [1, 0], null);
  const ph3 = lerp(f, [ibT - 6, ibT + 2], [0, 1], null);
  const price = lerp(f, [suT, meT + 8], [90.3, 94.5]);
  const pctB = lerp(f, [ciT - 4, ciT + 16], [0, 4.6]);
  const ibex = lerp(f, [ibT - 2, cuT + 10], [19394.1, 19469.3]);
  const pctI = lerp(f, [gaT, cuT + 6], [0, 0.39]);
  const chart = lerp(f, [suT - 4, meT], [0, 1], null);
  const pts = Array.from({ length: 24 }).map((_, i) => {
    const t = i / 23;
    return [300 + t * 600, 900 - t * t * 300 - Math.sin(i * 1.7) * 18 * (1 - t)];
  });
  const shown = pts.slice(0, Math.max(2, Math.ceil(chart * pts.length)));
  const ipts = Array.from({ length: 30 }).map((_, i) => [140 + i * (800 / 29), 860 - Math.sin(i * 0.9) * 26 - i * 2.4 + rnd(i) * 14]);
  const ishown = ipts.slice(0, Math.max(2, Math.ceil(lerp(f, [ibT - 2, cuT + 6], [0, 1], null) * ipts.length)));
  const fmt = (v: number, d: number) => v.toFixed(d).replace('.', ',');
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="bo-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a2238" /><stop offset="1" stopColor="#020a14" /></linearGradient>
        <radialGradient id="bo-boom"><stop offset="0" stopColor="#fff6c8" /><stop offset="0.35" stopColor="#ffb02e" /><stop offset="0.7" stopColor="#ff3b1f" stopOpacity="0.7" /><stop offset="1" stopColor="#ff3b1f" stopOpacity="0" /></radialGradient>
        <linearGradient id="bo-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#140a04" /><stop offset="0.5" stopColor="#3a1c08" /><stop offset="1" stopColor="#0a0502" /></linearGradient>
        <linearGradient id="bo-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb21f" stopOpacity="0.5" /><stop offset="1" stopColor="#ffb21f" stopOpacity="0" /></linearGradient>
        <linearGradient id="bo-mkt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#061a14" /><stop offset="1" stopColor="#020806" /></linearGradient>
        <linearGradient id="bo-iarea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2fe08a" stopOpacity="0.4" /><stop offset="1" stopColor="#2fe08a" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="#02060c" />
      {/* ===== fase 1: Ormuz, tres petroleros según Irán ===== */}
      <g opacity={ph1}>
        <rect y={460} width={1080} height={520} fill="url(#bo-sea)" />
        {Array.from({ length: 11 }).map((_, i) => {
          const y = 490 + i * 46;
          let d = `M-20 ${y}`;
          for (let x = -20; x <= 1100; x += 40) d += ` L${x} ${y + Math.sin(x * 0.014 + T * 0.07 + i) * 4}`;
          return <path key={i} d={d} fill="none" stroke="#6fb2e8" strokeOpacity={0.12} strokeWidth={2} />;
        })}
        <path d="M0 460 L1080 460 L1080 520 Q 760 560 520 540 Q 260 520 0 560 Z" fill="#b89a5e" stroke={OUT} strokeWidth={5} opacity={0.85} />
        <path d="M640 980 Q 720 880 820 860 Q 940 860 1080 900 L1080 980 Z" fill="#a88a52" stroke={OUT} strokeWidth={5} opacity={0.85} />
        <text x={150} y={510} fontFamily={HEAD} fontSize={26} fill={OUT} opacity={0.8}>IRÁN</text>
        <text x={880} y={950} fontFamily={HEAD} fontSize={26} fill={OUT} opacity={0.8}>OMÁN</text>
        <g transform="translate(90 610)" opacity={pop(f, irT, 10)}><IranFlag x={-45} y={-27} w={90} h={54} /></g>
        {[[260, 700, 0.55, 0], [620, 760, 0.55, 5], [380, 880, 0.5, 10]].map(([x, y, s, dl], i) => {
          const burn = lerp(f, [miT + dl, miT + dl + 12], [0, 1]);
          return (
            <g key={i}>
              <Tanker x={x} y={y + Math.sin(T * 0.08 + i) * 4} s={s * pop(f, peT - 6 + dl, 12)} burn={burn} T={T + i * 9} flip={i === 1} />
              <Mine x={x + 50} y={y + 50} s={0.55 * pop(f, peT + dl, 12) * (1 - burn)} T={T} />
              <circle cx={x + 30} cy={y + 10} r={110 * burn} fill="url(#bo-boom)" opacity={1 - burn * 0.75} />
            </g>
          );
        })}
        <Pill x={680} y={600} text="SEGÚN IRÁN" s={pop(f, irT + 4, 10) * 0.7} bg="#2a3248" />
        <g transform={`translate(880 700) scale(${pop(f, trT, 9)})`}>
          <circle r={56} fill="#ff9a1f" stroke={OUT} strokeWidth={5} />
          <text x={0} y={24} textAnchor="middle" fontFamily={HEAD} fontSize={66} fill={OUT}>3</text>
        </g>
        <Pill x={540} y={950} text="ESTRECHO DE ORMUZ" s={pop(f, orT, 10) * 0.55} bg="#1f4fa0" />
        <Stamp x={540} y={680} text="SIN CONFIRMAR" s={pop(f, naT, 9)} color="#ff9a1f" rot={5} size={58} />
      </g>
      {/* ===== fase 2: el Brent se dispara ===== */}
      <g opacity={ph2}>
        <rect y={460} width={1080} height={520} fill="url(#bo-bg)" />
        {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M120 ${560 + i * 70} L960 ${560 + i * 70}`} stroke="#ffcf8a" strokeOpacity={0.1} strokeWidth={2} />)}
        {/* barriles de fondo */}
        <g opacity={0.9}>
          <Barrel x={120} y={930} s={1.2} /><Barrel x={200} y={940} s={1.2} /><Barrel x={160} y={870} s={1.2} />
          <Barrel x={930} y={935} s={1.2} /><Barrel x={1000} y={940} s={1.2} />
        </g>
        <path d={`M${shown.map((p) => p.join(' ')).join(' L')} L${shown[shown.length - 1][0]} 940 L300 940 Z`} fill="url(#bo-area)" />
        <path d={`M${shown.map((p) => p.join(' ')).join(' L')}`} fill="none" stroke="#ffb21f" strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />
        {(() => { const p = shown[shown.length - 1]; return <circle cx={p[0]} cy={p[1]} r={14 + 4 * Math.sin(T * 0.4)} fill="#fff3c0" stroke={OUT} strokeWidth={4} />; })()}
        <g transform={`translate(540 560) scale(${pop(f, brT - 2, 10)})`}>
          <rect x={-240} y={-56} width={480} height={112} rx={26} fill="#0a0f1f" stroke="#ffb21f" strokeWidth={6} />
          <text x={-120} y={22} textAnchor="middle" fontFamily={HEAD} fontSize={52} fill="#ffb21f">BRENT</text>
          <text x={100} y={24} textAnchor="middle" fontFamily={HEAD} fontSize={62} fill="#ffffff">{`${fmt(price, 1)} $`}</text>
        </g>
        <g transform={`translate(330 690) scale(${pop(f, ciT - 4, 9)})`}>
          <rect x={-130} y={-46} width={260} height={92} rx={22} fill="#e3122b" stroke={OUT} strokeWidth={5} />
          <path d="M-96 18 L-70 -18 L-44 18 Z" fill="#fff" />
          <text x={30} y={22} textAnchor="middle" fontFamily={HEAD} fontSize={56} fill="#fff">{`+${fmt(pctB, 1)} %`}</text>
        </g>
        <Pill x={760} y={940} text="POR BARRIL" s={pop(f, noT, 10) * 0.55} bg="#2a3248" />
      </g>
      {/* ===== fase 3: el Ibex aguanta y sube ===== */}
      <g opacity={ph3}>
        <rect y={460} width={1080} height={520} fill="url(#bo-mkt)" />
        {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M120 ${580 + i * 60} L960 ${580 + i * 60}`} stroke="#6affb0" strokeOpacity={0.08} strokeWidth={2} />)}
        {/* teletipo */}
        <g>
          <rect y={470} width={1080} height={46} fill="#0b2a1e" />
          <text x={1080 - ((f * 6) % 1800)} y={503} fontFamily={HEAD} fontSize={28} fill="#7dffb6" letterSpacing={2}>
            IBEX 35 ▲ 0,39 %   ·   ACS ▲ 2,86 %   ·   ARCELORMITTAL ▲ 2,70 %   ·   INDRA ▲ 2,63 %   ·   GRIFOLS ▼ 5,64 %
          </text>
        </g>
        <path d={`M${ishown.map((p) => p.join(' ')).join(' L')} L${ishown[ishown.length - 1][0]} 940 L140 940 Z`} fill="url(#bo-iarea)" />
        <path d={`M${ishown.map((p) => p.join(' ')).join(' L')}`} fill="none" stroke="#2fe08a" strokeWidth={8} strokeLinejoin="round" />
        <g transform={`translate(540 640) scale(${pop(f, ibT - 2, 10)})`}>
          <rect x={-300} y={-70} width={600} height={140} rx={28} fill="#0a1f16" stroke="#2fe08a" strokeWidth={6} />
          <text x={-150} y={-12} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill="#2fe08a">IBEX 35</text>
          <text x={-150} y={44} textAnchor="middle" fontFamily={HEAD} fontSize={44} fill="#ffffff">{fmtCount(ibex)}</text>
          <path d="M20 -46 L20 46" stroke="#1f4a36" strokeWidth={4} />
          <path d="M44 18 L68 -14 L92 18 Z" fill="#2fe08a" />
          <text x={180} y={22} textAnchor="middle" fontFamily={HEAD} fontSize={50} fill="#2fe08a">{`+${fmt(pctI, 2)} %`}</text>
        </g>
        <g transform="translate(910 840)" opacity={pop(f, ibT + 6, 10)}><SpainFlag x={-50} y={-32} w={100} h={64} /></g>
        <Pill x={540} y={790} text="SÍGUEME PARA MÁS" s={pop(f, sgT, 9) * 0.8} bg="#ff2d55" size={48} />
      </g>
    </svg>
  );
};

/* ===================== 03-12: OLA DE ATAQUES RUSOS (24 MUERTOS), JÁRKOV Y EMBAJADA ALEMANA EN KIEV ===================== */
export const GermanyFlag: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g>
    <rect x={x} y={y} width={w} height={h / 3} fill="#111111" />
    <rect x={x} y={y + h / 3} width={w} height={h / 3} fill="#dd0000" />
    <rect x={x} y={y + (2 * h) / 3} width={w} height={h / 3} fill="#ffce00" />
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={OUT} strokeWidth={5} />
  </g>
);
const Bus: React.FC<{ x: number; y: number; s: number; T: number; burn: number; c: string; i: number }> = ({ x, y, s, T, burn, c, i }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-80} width={240} height={90} rx={14} fill={burn > 0.5 ? '#2a2a30' : c} stroke={OUT} strokeWidth={5} />
    {[-96, -50, -4, 42].map((wx) => <rect key={wx} x={wx} y={-68} width={38} height={34} rx={4} fill={burn > 0.5 ? (Math.sin(T * 0.7 + wx) > 0 ? '#ff8a1f' : '#3a2a1a') : '#bfe6ff'} stroke={OUT} strokeWidth={3} />)}
    <rect x={88} y={-68} width={24} height={70} rx={3} fill={burn > 0.5 ? '#1c1c22' : '#e8ecf4'} stroke={OUT} strokeWidth={3} />
    <rect x={-120} y={-22} width={240} height={8} fill={burn > 0.5 ? '#141418' : '#ffffff'} opacity={0.6} />
    <circle cx={-70} cy={12} r={16} fill={OUT} /><circle cx={70} cy={12} r={16} fill={OUT} />
    {burn > 0 && <Flame x={-20} y={-80} s={0.55 * burn} T={T + i * 11} />}
    {burn > 0 && [0, 1, 2].map((k) => {
      const g = ((T * 0.8 + k * 26 + i * 9) % 80) / 80;
      return <circle key={k} cx={-10 + Math.sin(g * 5 + k + i) * 24} cy={-120 - g * 160} r={20 + g * 36} fill="#2c2f36" opacity={0.6 * (1 - g) * burn} />;
    })}
  </g>
);
export const EmbajadaKievScene: React.FC<P> = ({ f, T, seg }) => {
  const nuT = wordAt(seg, 'nueva'), olT = wordAt(seg, 'ola'), ucT = wordAt(seg, 'ucrania'), veT = wordAt(seg, 'veinticuatro'), muT = wordAt(seg, 'muertos');
  const noT = wordAt(seg, 'noventa'), heT = wordAt(seg, 'heridos'), jaT = wordAt(seg, 'jarkov'), esT = wordAt(seg, 'estacion'), auT = wordAt(seg, 'autobuses');
  const kiT = wordAt(seg, 'kiev'), drT = wordAt(seg, 'dron'), caT = wordAt(seg, 'cae'), emT = wordAt(seg, 'embajada'), alT = wordAt(seg, 'alemana');
  const ph1 = lerp(f, [jaT - 8, jaT], [1, 0], null);
  const ph2 = lerp(f, [jaT - 6, jaT + 2], [0, 1], null) * lerp(f, [kiT - 8, kiT], [1, 0], null);
  const ph3 = lerp(f, [kiT - 6, kiT + 2], [0, 1], null);
  const dead = lerp(f, [veT - 2, veT + 18], [0, 24]);
  const hurt = lerp(f, [noT - 2, noT + 18], [0, 90]);
  const busBurn = lerp(f, [esT, esT + 16], [0, 1]);
  const droneP = lerp(f, [drT - 4, caT + 6], [0, 1], null);
  const crash = lerp(f, [caT + 4, caT + 16], [0, 1]);
  // mapa de Ucrania simplificado
  const UA = 'M150 620 L260 560 L380 545 L470 520 L560 530 L650 505 L760 520 L860 560 L940 600 L960 680 L900 740 L820 760 L760 820 L660 840 L600 900 L520 880 L470 820 L380 800 L300 760 L200 740 L140 690 Z';
  const cities: [number, number, string, number][] = [[520, 610, 'KIEV', olT + 6], [790, 620, 'JÁRKOV', olT + 12], [760, 760, 'ZAPORIYIA', olT + 18], [650, 640, 'POLTAVA', olT + 22], [530, 545, 'CHERNÍGOV', olT + 26]];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="ek-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c1424" /><stop offset="1" stopColor="#04070e" /></linearGradient>
        <radialGradient id="ek-boom"><stop offset="0" stopColor="#fff6c8" /><stop offset="0.35" stopColor="#ffb02e" /><stop offset="0.7" stopColor="#ff3b1f" stopOpacity="0.7" /><stop offset="1" stopColor="#ff3b1f" stopOpacity="0" /></radialGradient>
        <linearGradient id="ek-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a5a74" /><stop offset="1" stopColor="#a6b0c0" /></linearGradient>
        <linearGradient id="ek-sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a2438" /><stop offset="1" stopColor="#5a6478" /></linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="#05080f" />
      {/* ===== fase 1: mapa con la ola de ataques ===== */}
      <g opacity={ph1}>
        <rect y={460} width={1080} height={520} fill="url(#ek-bg)" />
        {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M0 ${470 + i * 52} L1080 ${470 + i * 52}`} stroke="#3a5a8a" strokeOpacity={0.12} strokeWidth={2} />)}
        <path d={UA} fill="#1f3a64" stroke="#ffd700" strokeWidth={5} opacity={pop(f, nuT, 12)} />
        <path d={UA} fill="none" stroke="#0057b7" strokeWidth={14} opacity={0.25 * pop(f, nuT, 12)} />
        {/* trayectorias desde el este */}
        {cities.map(([cx, cy, , st], i) => {
          const p = lerp(f, [st - 10, st], [0, 1], null);
          return f >= st - 10 && f < st ? <Missile key={i} x={1100 - (1100 - cx) * p} y={500 + (cy - 500) * p} r={160 + i * 4} s={0.6} /> : null;
        })}
        {cities.map(([cx, cy, name, st], i) => {
          const s = pop(f, st, 10);
          const pulse = 1 + 0.25 * Math.sin(T * 0.3 + i);
          return (
            <g key={name} opacity={Math.min(1, s * 1.5)}>
              <circle cx={cx} cy={cy} r={60 * s * pulse} fill="url(#ek-boom)" opacity={0.7} />
              <circle cx={cx} cy={cy} r={12 * s} fill="#ff3b1f" stroke="#fff" strokeWidth={3} />
              <text x={cx} y={cy - 26} textAnchor="middle" fontFamily={HEAD} fontSize={26} fill="#ffffff" stroke={OUT} strokeWidth={5} paintOrder="stroke">{name}</text>
            </g>
          );
        })}
        <g transform="translate(90 520)" opacity={pop(f, ucT, 10)}><UkraineFlag x={-45} y={-27} w={90} h={54} /></g>
        <Pill x={830} y={520} text="+ OTRAS DIEZ REGIONES" s={pop(f, ucT + 6, 10) * 0.5} bg="#2a3248" />
        <g transform={`translate(540 905) scale(${pop(f, veT - 4, 10)})`} opacity={Math.min(1, pop(f, veT - 4, 10) * 1.5)}>
          <rect x={-320} y={-62} width={640} height={124} rx={24} fill="#0a0d16" stroke="#e8e8e8" strokeWidth={4} opacity={0.94} />
          <text x={-160} y={-16} textAnchor="middle" fontFamily={HEAD} fontSize={26} fill="#d8d8d8">MUERTOS</text>
          <text x={-160} y={42} textAnchor="middle" fontFamily={HEAD} fontSize={58} fill="#fff">{`${Math.round(dead)}`}</text>
          <path d="M0 -44 L0 44" stroke="#3a4050" strokeWidth={4} />
          <text x={160} y={-16} textAnchor="middle" fontFamily={HEAD} fontSize={26} fill="#d8d8d8">HERIDOS</text>
          <text x={160} y={42} textAnchor="middle" fontFamily={HEAD} fontSize={58} fill="#fff" opacity={pop(f, noT - 2, 10)}>{`+${Math.round(hurt)}`}</text>
        </g>
        <Pill x={540} y={820} text="AL MENOS" s={pop(f, veT - 6, 10) * 0.5 * (1 - lerp(f, [heT + 10, heT + 16], [0, 1]))} bg="#e3122b" />
      </g>
      {/* ===== fase 2: estación central de autobuses de Járkov ===== */}
      <g opacity={ph2}>
        <rect y={460} width={1080} height={520} fill="url(#ek-sky)" />
        {/* edificios de fondo */}
        {[[30, 160, 260], [200, 120, 200], [760, 140, 240], [910, 140, 300]].map(([x, w, h], i) => (
          <g key={i}>
            <rect x={x} y={880 - h} width={w} height={h} fill="#6a7282" stroke={OUT} strokeWidth={4} />
            {Array.from({ length: Math.floor(h / 44) }).map((_, r) => Array.from({ length: Math.floor(w / 34) }).map((_, c) => (
              <rect key={`${r}-${c}`} x={x + 10 + c * 34} y={880 - h + 14 + r * 44} width={18} height={22} fill={rnd(i * 50 + r * 7 + c) > 0.7 ? '#1c2230' : '#3a4252'} />
            )))}
          </g>
        ))}
        {/* edificio de la estación con marquesina */}
        <g>
          <rect x={300} y={640} width={460} height={240} fill="#c9c2b0" stroke={OUT} strokeWidth={5} />
          <rect x={300} y={640} width={460} height={50} fill="#8a8272" stroke={OUT} strokeWidth={5} />
          <text x={530} y={678} textAnchor="middle" fontFamily={HEAD} fontSize={32} fill="#fff">АВТОВОКЗАЛ</text>
          {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={320 + i * 72} y={710} width={52} height={70} fill={busBurn > 0.4 && i > 1 && i < 5 ? '#1c1c22' : '#9fc8e8'} stroke={OUT} strokeWidth={3} />)}
          <path d="M260 800 L800 800 L780 830 L280 830 Z" fill="#5a5f6a" stroke={OUT} strokeWidth={4} />
        </g>
        <rect y={880} width={1080} height={100} fill="#3a3d44" />
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={40 + i * 180} y={925} width={90} height={8} fill="#d8d8d8" opacity={0.6} />)}
        {/* autobuses alcanzados */}
        <Bus x={200} y={900} s={0.85} T={T} burn={busBurn} c="#1f6fe0" i={0} />
        <Bus x={540} y={910} s={0.9} T={T} burn={lerp(f, [esT + 6, esT + 20], [0, 1])} c="#ffd23f" i={1} />
        <Bus x={870} y={900} s={0.85} T={T} burn={lerp(f, [esT + 10, esT + 24], [0, 1])} c="#2fb36a" i={2} />
        {f >= esT - 12 && f < esT && <Missile x={lerp(f, [esT - 12, esT], [1100, 540], null)} y={lerp(f, [esT - 12, esT], [480, 760], null)} r={150} s={0.9} />}
        <circle cx={540} cy={760} r={300 * busBurn} fill="url(#ek-boom)" opacity={busBurn > 0 ? 1 - busBurn * 0.8 : 0} />
        <Pill x={540} y={540} text="JÁRKOV" s={pop(f, jaT, 10) * 0.85} bg="#2a3248" />
        <Pill x={540} y={610} text="ESTACIÓN CENTRAL DE AUTOBUSES" s={pop(f, esT, 10) * 0.6} bg="#e3122b" />
        <g transform="translate(990 520)" opacity={pop(f, jaT, 10)}><UkraineFlag x={-40} y={-24} w={80} h={48} /></g>
      </g>
      {/* ===== fase 3: un dron cae frente a la embajada alemana en Kiev ===== */}
      <g opacity={ph3}>
        <rect y={460} width={1080} height={520} fill="url(#ek-sky2)" />
        {/* edificio de la embajada */}
        <g>
          <rect x={250} y={600} width={580} height={300} fill="#e8e2d2" stroke={OUT} strokeWidth={6} />
          <path d="M230 600 L540 520 L850 600 Z" fill="#cfc8b6" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
          {[300, 390, 480, 570, 660, 750].map((x, i) => (
            <g key={x}>
              <rect x={x} y={640} width={50} height={80} fill={crash > 0.3 && i > 1 && i < 5 ? '#1c2230' : '#9fc8e8'} stroke={OUT} strokeWidth={4} />
              {crash > 0.3 && i > 1 && i < 5 && <path d={`M${x + 6} ${650} L${x + 26} ${680} L${x + 14} ${700} M${x + 26} ${680} L${x + 44} ${666}`} stroke="#d8eaff" strokeWidth={3} fill="none" />}
              <rect x={x} y={760} width={50} height={80} fill="#9fc8e8" stroke={OUT} strokeWidth={4} />
            </g>
          ))}
          <rect x={500} y={800} width={80} height={100} rx={8} fill="#6b4a2a" stroke={OUT} strokeWidth={5} />
          {/* mástil y bandera alemana ondeando */}
          <path d="M540 520 L540 440" stroke={OUT} strokeWidth={6} />
          <g transform={`translate(544 444) skewY(${Math.sin(T * 0.2) * 4})`} opacity={pop(f, alT - 2, 10)}><GermanyFlag x={0} y={0} w={110} h={66} /></g>
          <rect x={360} y={850} width={360} height={36} rx={6} fill="#2a2f3a" stroke={OUT} strokeWidth={4} opacity={pop(f, emT, 10)} />
          <text x={540} y={877} textAnchor="middle" fontFamily={HEAD} fontSize={26} fill="#ffffff" opacity={pop(f, emT, 10)}>BOTSCHAFT · EMBAJADA</text>
        </g>
        <rect y={900} width={1080} height={80} fill="#3a3d44" />
        {/* coches en llamas cerca */}
        <CarBurnt x={180} y={930} s={0.8} T={T} burn={crash} c="#1f6fe0" i={0} />
        <CarBurnt x={920} y={930} s={0.8} T={T} burn={lerp(f, [caT + 10, caT + 22], [0, 1])} c="#e3122b" i={1} />
        {/* el dron cayendo */}
        {crash < 0.05 && <Drone x={lerp(droneP, [0, 1], [1150, 640])} y={lerp(droneP, [0, 1], [500, 920], (t) => t * t)} s={1.8} />}
        <circle cx={640} cy={920} r={240 * crash} fill="url(#ek-boom)" opacity={crash > 0 ? 1 - crash * 0.8 : 0} />
        {crash > 0 && Array.from({ length: 5 }).map((_, k) => {
          const g = ((T * 0.7 + k * 24) % 120) / 120;
          return <circle key={k} cx={640 + Math.sin(g * 5 + k) * 30} cy={900 - g * 300} r={28 + g * 60} fill="#2a2d33" opacity={0.55 * (1 - g) * crash} />;
        })}
        <Pill x={200} y={520} text="KIEV" s={pop(f, kiT, 10) * 0.8} bg="#2a3248" />
        <Pill x={830} y={970} text="DAÑOS LEVES" s={pop(f, alT + 8, 10) * 0.5} bg="#2a3248" />
        <g transform="translate(990 520)" opacity={pop(f, kiT, 10)}><UkraineFlag x={-40} y={-24} w={80} h={48} /></g>
      </g>
    </svg>
  );
};

/* ===================== 03-12: MUERE WARREN BUFFETT A LOS 96 AÑOS ===================== */
export const BuffettScene: React.FC<P> = ({ f, T, seg }) => {
  const muT = wordAt(seg, 'muere'), waT = wordAt(seg, 'warren'), inT = wordAt(seg, 'inversor'), noT = wordAt(seg, 'noventa'), anT = wordAt(seg, 'anos');
  const toT = wordAt(seg, 'tomo'), beT = wordAt(seg, 'berkshire'), miT = wordAt(seg, 'mil'), seT = wordAt(seg, 'sesenta'), coT = wordAt(seg, 'convirtio'), giT = wordAt(seg, 'gigante');
  const ph1 = lerp(f, [toT - 8, toT], [1, 0], null);
  const ph2 = lerp(f, [toT - 6, toT + 2], [0, 1], null);
  const age = lerp(f, [noT - 2, anT + 6], [0, 96]);
  const grow = lerp(f, [coT - 4, giT + 14], [0, 1], null);
  const bars = Array.from({ length: 12 }).map((_, i) => Math.pow(1.48, i));
  const maxB = bars[bars.length - 1];
  const year = Math.round(lerp(f, [coT - 4, giT + 14], [1965, 2026], null));
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <radialGradient id="bf-bg" cx="50%" cy="45%" r="70%"><stop offset="0" stopColor="#2a2418" /><stop offset="1" stopColor="#07060a" /></radialGradient>
        <linearGradient id="bf-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9a0" /><stop offset="1" stopColor="#c8961e" /></linearGradient>
        <radialGradient id="bf-glow"><stop offset="0" stopColor="#ffd77a" stopOpacity="0.5" /><stop offset="1" stopColor="#ffd77a" stopOpacity="0" /></radialGradient>
        <linearGradient id="bf-chart" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1a12" /><stop offset="1" stopColor="#020604" /></linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="#05060a" />
      {/* ===== fase 1: tarjeta en memoria ===== */}
      <g opacity={ph1}>
        <rect y={460} width={1080} height={520} fill="url(#bf-bg)" />
        <Particles T={T} n={30} color="#ffd77a" seed={71} speed={0.3} size={3} op={0.35} />
        {/* velas a los lados */}
        {[150, 930].map((x, i) => (
          <g key={x} opacity={pop(f, muT + 4, 12)}>
            <circle cx={x} cy={760} r={90} fill="url(#bf-glow)" opacity={0.7 + 0.2 * Math.sin(T * 0.4 + i)} />
            <rect x={x - 22} y={780} width={44} height={150} rx={6} fill="#f4efe0" stroke={OUT} strokeWidth={4} />
            <path d={`M${x} 780 L${x} 768`} stroke={OUT} strokeWidth={3} />
            <path d={`M${x} 772 Q ${x - 14 + Math.sin(T * 0.6 + i) * 3} 750 ${x} 726 Q ${x + 14 + Math.sin(T * 0.6 + i) * 3} 750 ${x} 772 Z`} fill="#ffb21f" />
            <path d={`M${x} 768 Q ${x - 6} 756 ${x} 744 Q ${x + 6} 756 ${x} 768 Z`} fill="#fff3c0" />
          </g>
        ))}
        <g transform={`translate(540 700) scale(${pop(f, waT - 4, 12)})`} opacity={Math.min(1, pop(f, waT - 4, 12) * 1.5)}>
          <rect x={-330} y={-190} width={660} height={380} rx={28} fill="#0d0c10" stroke="url(#bf-gold)" strokeWidth={8} />
          <rect x={-306} y={-166} width={612} height={332} rx={18} fill="none" stroke="#c8961e" strokeWidth={2} opacity={0.6} />
          {/* gafas redondas, su seña de identidad */}
          <g transform="translate(0 -110)" stroke="#ffe9a0" strokeWidth={6} fill="none">
            <circle cx={-46} cy={0} r={34} /><circle cx={46} cy={0} r={34} />
            <path d="M-12 -4 Q 0 -14 12 -4 M-80 -6 L-110 -16 M80 -6 L110 -16" />
          </g>
          <text x={0} y={-20} textAnchor="middle" fontFamily={HEAD} fontSize={78} fill="url(#bf-gold)" letterSpacing={4}>WARREN BUFFETT</text>
          <text x={0} y={40} textAnchor="middle" fontFamily={HEAD} fontSize={44} fill="#e8e2d0" letterSpacing={6}>1930 — 2026</text>
          <path d="M-200 72 L200 72" stroke="#c8961e" strokeWidth={3} />
          <text x={0} y={130} textAnchor="middle" fontFamily={HEAD} fontSize={64} fill="#ffffff" opacity={pop(f, noT - 2, 10)}>{`${Math.round(age)} AÑOS`}</text>
        </g>
        <Pill x={540} y={940} text="EL INVERSOR MÁS FAMOSO" s={pop(f, inT, 10) * 0.6} bg="#2a2418" color="#ffe9a0" />
      </g>
      {/* ===== fase 2: Berkshire Hathaway, de 1965 a gigante ===== */}
      <g opacity={ph2}>
        <rect y={460} width={1080} height={520} fill="url(#bf-chart)" />
        {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M110 ${560 + i * 60} L970 ${560 + i * 60}`} stroke="#6affb0" strokeOpacity={0.08} strokeWidth={2} />)}
        <g transform={`translate(540 540) scale(${pop(f, beT - 2, 10)})`}>
          <rect x={-330} y={-46} width={660} height={92} rx={22} fill="#0a1f16" stroke="#2fe08a" strokeWidth={5} />
          <text x={0} y={20} textAnchor="middle" fontFamily={HEAD} fontSize={52} fill="#ffffff" letterSpacing={3}>BERKSHIRE HATHAWAY</text>
        </g>
        {bars.map((b, i) => {
          const show = lerp(grow, [i / bars.length, (i + 1) / bars.length], [0, 1], null);
          const h = (b / maxB) * 290 * show + 6;
          const x = 150 + i * 66;
          return <rect key={i} x={x} y={920 - h} width={46} height={h} rx={6} fill={i === bars.length - 1 ? 'url(#bf-gold)' : '#2fe08a'} stroke={OUT} strokeWidth={3} opacity={0.35 + 0.65 * Math.min(1, show * 2)} />;
        })}
        <path d="M120 922 L960 922" stroke="#9adfbe" strokeWidth={4} />
        <g transform={`translate(190 650) scale(${pop(f, miT, 9)})`}>
          <rect x={-90} y={-40} width={180} height={80} rx={18} fill="#ffd23f" stroke={OUT} strokeWidth={5} />
          <text x={0} y={20} textAnchor="middle" fontFamily={HEAD} fontSize={52} fill={OUT}>{f >= coT - 4 ? year : 1965}</text>
        </g>
        <BigText x={760} y={700} text="GIGANTE" s={pop(f, giT, 8)} size={96} fill="#ffe9a0" rot={-6} />
        <Pill x={240} y={960} text="DESDE 1965" s={pop(f, seT + 6, 10) * 0.5} bg="#2a3248" />
      </g>
    </svg>
  );
};

/* ===================== 03-12: INCENDIO MORTAL EN UNA VIVIENDA DE SANT BOI ===================== */
export const SantBoiScene: React.FC<P> = ({ f, T, seg }) => {
  const cuT = wordAt(seg, 'cuatro'), muT = wordAt(seg, 'muertos'), diT = wordAt(seg, 'diez'), heT = wordAt(seg, 'heridos'), inT = wordAt(seg, 'incendio');
  const saT = wordAt(seg, 'sant'), baT = wordAt(seg, 'barcelona'), fuT = wordAt(seg, 'fuego'), maT = wordAt(seg, 'madrugada'), plT = wordAt(seg, 'planta');
  const grT = wordAt(seg, 'grave');
  const fire = lerp(f, [0, 20], [0.4, 1]) * lerp(f, [grT, grT + 30], [1, 0.6]);
  const siren = Math.sin(T * 0.8) > 0;
  const truck = lerp(f, [inT - 10, inT + 10], [-300, 0]);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="sb-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#060a1c" /><stop offset="1" stopColor="#24203a" /></linearGradient>
        <radialGradient id="sb-glow"><stop offset="0" stopColor="#ff9a2e" stopOpacity="0.8" /><stop offset="1" stopColor="#ff5a1f" stopOpacity="0" /></radialGradient>
        <radialGradient id="sb-blue"><stop offset="0" stopColor="#3aa0ff" stopOpacity="0.7" /><stop offset="1" stopColor="#3aa0ff" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="#04060e" />
      <rect y={460} width={1080} height={520} fill="url(#sb-sky)" />
      {/* luna y estrellas: de madrugada */}
      <circle cx={900} cy={540} r={40} fill="#f4f0d8" opacity={0.85} />
      <circle cx={916} cy={530} r={36} fill="#0a0e22" opacity={0.85} />
      {Array.from({ length: 18 }).map((_, i) => <circle key={i} cx={rnd(i + 3) * 1080} cy={480 + rnd(i + 9) * 140} r={2} fill="#ffffff" opacity={0.3 + 0.5 * Math.abs(Math.sin(T * 0.07 + i))} />)}
      {/* bloque de dos plantas tipo "casas baratas" */}
      <g>
        <rect x={250} y={620} width={580} height={300} fill="#b8a88a" stroke={OUT} strokeWidth={6} />
        <rect x={240} y={604} width={600} height={22} fill="#8a7a60" stroke={OUT} strokeWidth={5} />
        <path d="M250 770 L830 770" stroke={OUT} strokeWidth={4} opacity={0.6} />
        {/* planta superior */}
        {[300, 460, 620, 740].map((x) => <rect key={x} x={x} y={650} width={70} height={90} fill="#2a2a3a" stroke={OUT} strokeWidth={4} />)}
        {/* planta baja: ventanas con rejas y fuego */}
        {[300, 460, 740].map((x, i) => {
          const burning = i < 2;
          return (
            <g key={x}>
              <rect x={x} y={800} width={70} height={90} fill={burning ? '#ff8a1f' : '#2a2a3a'} stroke={OUT} strokeWidth={4} opacity={burning ? 0.6 + 0.4 * fire * Math.abs(Math.sin(T * 0.5 + i)) : 1} />
              {[0, 1, 2, 3].map((k) => <path key={k} d={`M${x + 10 + k * 17} 800 L${x + 10 + k * 17} 890`} stroke="#1a1a20" strokeWidth={5} />)}
              {burning && <Flame x={x + 35} y={800} s={0.6 * fire} T={T + i * 7} />}
            </g>
          );
        })}
        <rect x={600} y={800} width={70} height={120} fill="#5a3a22" stroke={OUT} strokeWidth={4} />
        <circle cx={380} cy={800} r={240 * fire} fill="url(#sb-glow)" opacity={0.7} />
        {/* humo saliendo */}
        {Array.from({ length: 7 }).map((_, k) => {
          const g = ((T * 0.6 + k * 17) % 120) / 120;
          return <circle key={k} cx={380 + Math.sin(g * 4 + k) * 40 + g * 60} cy={780 - g * 320} r={30 + g * 70} fill="#2a2b33" opacity={0.6 * (1 - g)} />;
        })}
      </g>
      <rect y={920} width={1080} height={60} fill="#22242c" />
      {/* camión de bomberos con escalera */}
      <g transform={`translate(${880 + truck} 900)`} opacity={pop(f, inT - 10, 12)}>
        <rect x={-130} y={-80} width={260} height={90} rx={12} fill="#d4261c" stroke={OUT} strokeWidth={5} />
        <rect x={60} y={-110} width={70} height={40} rx={8} fill="#d4261c" stroke={OUT} strokeWidth={5} />
        <rect x={72} y={-104} width={46} height={26} fill="#9fc8e8" stroke={OUT} strokeWidth={3} />
        <path d="M-120 -88 L40 -160" stroke="#d8d8d8" strokeWidth={14} />
        <path d="M-120 -88 L40 -160" stroke={OUT} strokeWidth={3} strokeDasharray="6 14" />
        <rect x={-110} y={-50} width={200} height={10} fill="#ffd23f" />
        <rect x={80} y={-122} width={30} height={12} rx={4} fill={siren ? '#3aa0ff' : '#1a4a8a'} />
        <circle cx={-80} cy={14} r={20} fill={OUT} /><circle cx={80} cy={14} r={20} fill={OUT} />
        {siren && <circle cx={95} cy={-116} r={90} fill="url(#sb-blue)" />}
      </g>
      {/* datos */}
      <Card x={250} y={540} w={330} h={120} s={pop(f, cuT - 2, 11) * 0.85} bg="#0a0d16">
        <text x={0} y={-14} textAnchor="middle" fontFamily={HEAD} fontSize={26} fill="#d8d8d8">MUERTOS</text>
        <text x={0} y={44} textAnchor="middle" fontFamily={HEAD} fontSize={60} fill="#fff">4</text>
      </Card>
      <Card x={830} y={540} w={330} h={120} s={pop(f, diT - 2, 11) * 0.85} bg="#0a0d16">
        <text x={0} y={-14} textAnchor="middle" fontFamily={HEAD} fontSize={26} fill="#d8d8d8">HERIDOS</text>
        <text x={0} y={44} textAnchor="middle" fontFamily={HEAD} fontSize={60} fill="#fff">+10</text>
      </Card>
      <Pill x={540} y={690} text="SANT BOI DE LLOBREGAT" s={pop(f, saT, 10) * 0.6 * (1 - lerp(f, [maT - 6, maT], [0, 1]))} bg="#2a3248" />
      <Pill x={540} y={690} text="MADRUGADA · 4:00" s={pop(f, maT, 10) * 0.6 * (1 - lerp(f, [grT - 6, grT - 2], [0, 1]))} bg="#2a3248" />
      <Pill x={330} y={950} text="PLANTA BAJA" s={pop(f, plT + 2, 10) * 0.55} bg="#e3122b" />
      <Pill x={540} y={600} text="1 HERIDO GRAVE" s={pop(f, grT - 2, 10) * 0.6} bg="#e3122b" />
    </svg>
  );
};

/* ===================== 03-12: FRAGATA ESPAÑOLA ABORDA UN PETROLERO DE LA FLOTA FANTASMA RUSA ===================== */
const Frigate: React.FC<{ x: number; y: number; s: number; T: number }> = ({ x, y, s, T }) => (
  <g transform={`translate(${x} ${y + Math.sin(T * 0.1) * 3}) scale(${s})`}>
    <path d="M-220 0 L230 0 L200 46 L-200 46 Z" fill="#7a8496" stroke={OUT} strokeWidth={5} />
    <path d="M-220 0 L230 0 L226 10 L-216 10 Z" fill="#5a6476" />
    <text x={-120} y={34} fontFamily={HEAD} fontSize={30} fill="#ffffff">F-104</text>
    <path d="M-150 0 L-140 -50 L60 -50 L80 0 Z" fill="#8f99ab" stroke={OUT} strokeWidth={4} />
    <rect x={-80} y={-110} width={110} height={60} fill="#a3acbd" stroke={OUT} strokeWidth={4} />
    <rect x={-70} y={-100} width={90} height={14} fill="#2c3242" />
    {/* radar SPY octogonal */}
    <path d="M-40 -110 L-30 -150 L10 -150 L20 -110 Z" fill="#b8c0cf" stroke={OUT} strokeWidth={4} />
    <path d="M-10 -150 L-10 -200 M-26 -186 L6 -186" stroke={OUT} strokeWidth={4} />
    <rect x={-14} y={-214} width={8} height={16} fill="#e3122b" opacity={0.5 + 0.5 * Math.sin(T * 0.5)} />
    {/* cañón de proa */}
    <rect x={120} y={-22} width={50} height={22} rx={8} fill="#8f99ab" stroke={OUT} strokeWidth={4} />
    <path d="M160 -14 L210 -26" stroke={OUT} strokeWidth={6} strokeLinecap="round" />
    {/* hangar y cubierta de vuelo */}
    <rect x={-210} y={-34} width={60} height={34} fill="#a3acbd" stroke={OUT} strokeWidth={4} />
    <g transform="translate(-196 -96)"><SpainFlag x={0} y={0} w={60} h={40} /></g>
    <path d="M-200 -56 L-200 -96" stroke={OUT} strokeWidth={4} />
    {/* estela */}
    <path d={`M-220 30 Q -280 20 -340 34 Q -300 46 -230 44`} fill="#ffffff" opacity={0.5} />
  </g>
);
export const FragataScene: React.FC<P> = ({ f, T, seg }) => {
  const frT = wordAt(seg, 'fragata'), saT = wordAt(seg, 'santa'), abT = wordAt(seg, 'aborda'), maT = wordAt(seg, 'mar'), peT = wordAt(seg, 'petrolero');
  const siT = wordAt(seg, 'sin'), flT = wordAt(seg, 'flota'), ruT = wordAt(seg, 'rusa'), snT = wordAt(seg, 'sancionado'), unT = wordAt(seg, 'union');
  const prT = wordAt(seg, 'primer'), atT = wordAt(seg, 'atalanta');
  const heliX = lerp(f, [abT - 10, abT + 10], [-200, 640]);
  const rope = lerp(f, [abT + 10, abT + 24], [0, 1]);
  const boats = lerp(f, [abT, abT + 30], [0, 1]);
  const ghost = 0.6 + 0.25 * Math.sin(T * 0.15);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="fr-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4b46a" /><stop offset="0.6" stopColor="#f7d9a0" /><stop offset="1" stopColor="#bfe0ee" /></linearGradient>
        <linearGradient id="fr-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f6c96" /><stop offset="1" stopColor="#0a2a44" /></linearGradient>
        <radialGradient id="fr-sun"><stop offset="0" stopColor="#fff3c8" /><stop offset="1" stopColor="#ffb85a" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="#05080f" />
      <rect y={460} width={1080} height={260} fill="url(#fr-sky)" />
      <circle cx={180} cy={600} r={120} fill="url(#fr-sun)" />
      <circle cx={180} cy={600} r={44} fill="#fff3c8" />
      <rect y={700} width={1080} height={280} fill="url(#fr-sea)" />
      {Array.from({ length: 8 }).map((_, i) => {
        const y = 720 + i * 34;
        let d = `M-20 ${y}`;
        for (let x = -20; x <= 1100; x += 40) d += ` L${x} ${y + Math.sin(x * 0.015 + T * 0.08 + i) * 4}`;
        return <path key={i} d={d} fill="none" stroke="#bfe6ff" strokeOpacity={0.18} strokeWidth={2} />;
      })}
      {/* petrolero fantasma, sin bandera */}
      <g opacity={pop(f, peT - 4, 12)}>
        <g opacity={ghost + 0.2}><Tanker x={690} y={760 + Math.sin(T * 0.08) * 3} s={0.95} burn={0} T={T} flip /></g>
        <path d="M800 700 L800 640" stroke={OUT} strokeWidth={4} opacity={pop(f, siT, 10)} />
        <g opacity={pop(f, siT, 10)}>
          <rect x={804} y={640} width={60} height={40} fill="none" stroke="#ffffff" strokeWidth={4} strokeDasharray="8 6" />
          <text x={834} y={671} textAnchor="middle" fontFamily={HEAD} fontSize={30} fill="#ffffff">?</text>
        </g>
        <text x={640} y={790} textAnchor="middle" fontFamily={HEAD} fontSize={24} fill="#ffffff" opacity={0.85}>SOUFIA 1</text>
      </g>
      {/* fragata Santa María */}
      <Frigate x={lerp(f, [frT - 10, frT + 14], [-300, 230])} y={890} s={0.95} T={T} />
      {/* lanchas de abordaje */}
      {[0, 1].map((i) => <FastBoat key={i} x={lerp(boats, [0, 1], [260, 560 + i * 120])} y={900 + i * 26} s={0.8 * Math.min(1, boats * 4)} T={T} />)}
      {/* helicóptero con cuerda */}
      <g opacity={f >= abT - 10 ? 1 : 0}>
        <g transform={`translate(${heliX} 600)`}>
          <g transform="translate(0 0)">
            <path d="M-60 -12 Q -60 -40 -20 -40 L30 -40 Q 60 -36 62 -10 Q 60 14 30 16 L-40 16 Q -60 14 -60 -12 Z" fill="#7a8496" stroke={OUT} strokeWidth={5} />
            <path d="M-60 -10 L-150 -20 L-150 -6 L-60 6 Z" fill="#7a8496" stroke={OUT} strokeWidth={5} />
            <path d="M-150 -32 L-138 -32 L-130 4 L-142 4 Z" fill="#5a6476" stroke={OUT} strokeWidth={4} />
            <path d="M10 -36 Q 34 -34 48 -14 L20 -14 Z" fill="#7fd6ff" stroke={OUT} strokeWidth={4} />
            <path d="M-40 26 L40 26 M-30 16 L-30 26 M24 16 L24 26" stroke={OUT} strokeWidth={5} />
            <rect x={-4} y={-52} width={8} height={12} fill={OUT} />
            <ellipse cx={0} cy={-54} rx={110 * Math.abs(Math.cos(T * 0.9))} ry={6} fill="#c9ced8" stroke={OUT} strokeWidth={3} />
          </g>
          <path d={`M0 26 L0 ${26 + rope * 110}`} stroke="#2a2a2a" strokeWidth={4} />
          {rope > 0.3 && <g transform={`translate(0 ${26 + rope * 100})`}>
            <circle cx={0} cy={-18} r={10} fill="#3a4a3a" stroke={OUT} strokeWidth={3} />
            <rect x={-10} y={-8} width={20} height={26} rx={5} fill="#3a4a3a" stroke={OUT} strokeWidth={3} />
          </g>}
        </g>
      </g>
      {/* rótulos */}
      <Pill x={300} y={945} text="FRAGATA SANTA MARÍA" s={pop(f, saT, 10) * 0.55 * (1 - lerp(f, [maT, maT + 6], [0, 1]))} bg="#c60b1e" />
      <Pill x={300} y={945} text="MAR ARÁBIGO" s={pop(f, maT, 10) * 0.55} bg="#1f4fa0" />
      <Pill x={830} y={610} text="SIN BANDERA" s={pop(f, siT, 10) * 0.55 * (1 - lerp(f, [flT - 4, flT], [0, 1]))} bg="#2a3248" />
      <Pill x={800} y={500} text="FLOTA FANTASMA RUSA" s={pop(f, flT, 10) * 0.55 * (1 - lerp(f, [prT - 6, prT], [0, 1]))} bg="#3a2a5a" />
      <g opacity={pop(f, snT, 10) * (1 - lerp(f, [prT - 6, prT], [0, 1]))}>
        <g transform="translate(400 540)"><EUFlag x={-50} y={-32} w={100} h={64} /></g>
        <text x={400} y={610} textAnchor="middle" fontFamily={HEAD} fontSize={26} fill={OUT}>SANCIONADO</text>
      </g>
      <Stamp x={700} y={560} text="1.er ABORDAJE" s={pop(f, prT, 9)} color="#c60b1e" rot={-6} size={52} />
      <Pill x={700} y={660} text="OPERACIÓN ATALANTA" s={pop(f, atT, 10) * 0.6} bg="#003399" />
    </svg>
  );
};

/* ===================== 03-12: EMPLEO DE NOVIEMBRE: -11.000 AFILIADOS, BAJA EL PARO ===================== */
export const EmpleoNovScene: React.FC<P> = ({ f, T, seg }) => {
  const emT = wordAt(seg, 'empleo'), nvT = wordAt(seg, 'noviembre'), onT = wordAt(seg, 'once'), afT = wordAt(seg, 'afiliados'), hoT = wordAt(seg, 'hosteleria');
  const ciT = wordAt(seg, 'ciento'), puT = wordAt(seg, 'puestos'), peT = wordAt(seg, 'pero'), paT = wordAt(seg, 'paro'), baT = wordAt(seg, 'baja');
  const cuT = wordAt(seg, 'cuatro'), sgT = wordAt(seg, 'sigueme');
  const ph1 = lerp(f, [peT - 8, peT], [1, 0], null);
  const ph2 = lerp(f, [peT - 6, peT + 2], [0, 1], null);
  const afil = lerp(f, [onT - 2, onT + 18], [0, 11036]);
  const hos = lerp(f, [ciT - 2, puT + 10], [0, 126000]);
  const paro = lerp(f, [cuT - 2, cuT + 18], [0, 4234]);
  const stack = lerp(f, [hoT, puT + 10], [0, 1]);
  const line = lerp(f, [baT - 4, cuT + 16], [0, 1], null);
  const pts = Array.from({ length: 16 }).map((_, i) => [160 + i * 50, 640 + (i < 11 ? -i * 6 + Math.sin(i * 1.3) * 10 : -60 + (i - 10) * 34)]);
  const shown = pts.slice(0, Math.max(2, Math.ceil(line * pts.length)));
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="en-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a2a4a" /><stop offset="1" stopColor="#1a1424" /></linearGradient>
        <linearGradient id="en-mkt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a1f2a" /><stop offset="1" stopColor="#030a10" /></linearGradient>
        <linearGradient id="en-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2fe08a" stopOpacity="0.35" /><stop offset="1" stopColor="#2fe08a" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="#05080f" />
      {/* ===== fase 1: la terraza recoge ===== */}
      <g opacity={ph1}>
        <rect y={460} width={1080} height={520} fill="url(#en-bg)" />
        {/* fachada del bar */}
        <g transform="translate(0 120) scale(1 0.86)">
        <rect x={120} y={560} width={840} height={300} fill="#c98a4a" stroke={OUT} strokeWidth={6} />
        <rect x={120} y={540} width={840} height={60} fill="#2a1a10" stroke={OUT} strokeWidth={5} />
        <text x={540} y={584} textAnchor="middle" fontFamily={HEAD} fontSize={40} fill="#ffd23f" letterSpacing={6}>BAR · RESTAURANTE</text>
        {/* toldo a rayas */}
        <path d="M120 600 L960 600 L940 660 L140 660 Z" fill="#e3122b" stroke={OUT} strokeWidth={5} />
        {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${150 + i * 84} 600 L${170 + i * 84} 600 L${174 + i * 82} 660 L${154 + i * 82} 660 Z`} fill="#ffffff" />)}
        <rect x={200} y={690} width={200} height={170} fill="#3a2a1a" stroke={OUT} strokeWidth={5} />
        <rect x={680} y={690} width={200} height={170} fill="#3a2a1a" stroke={OUT} strokeWidth={5} />
        <rect x={470} y={700} width={140} height={160} fill="#5a3a22" stroke={OUT} strokeWidth={5} />
        <g opacity={pop(f, hoT, 10)}>
          <rect x={690} y={710} width={180} height={60} rx={6} fill="#fffbe8" stroke={OUT} strokeWidth={4} transform="rotate(-4 780 740)" />
          <text x={780} y={752} textAnchor="middle" fontFamily={HEAD} fontSize={36} fill="#c4001f" transform="rotate(-4 780 740)">CERRADO</text>
        </g>
        </g>
        {/* sillas que se apilan */}
        {Array.from({ length: 5 }).map((_, i) => {
          const p = lerp(stack, [i / 5, (i + 1) / 5], [0, 1]);
          const x = lerp(p, [0, 1], [160 + i * 170, 430]);
          const y = lerp(p, [0, 1], [930, 930 - i * 22]);
          return (
            <g key={i} transform={`translate(${x} ${y})`}>
              <path d="M-30 0 L-30 -50 L30 -50 L30 0 M-30 -50 L-30 -90 M30 -50 L30 -26" stroke="#9aa3b4" strokeWidth={7} fill="none" strokeLinecap="round" />
              <rect x={-34} y={-56} width={68} height={12} rx={4} fill="#c9ced8" stroke={OUT} strokeWidth={3} />
            </g>
          );
        })}
        <Card x={300} y={520} w={380} h={120} s={pop(f, onT - 4, 11) * 0.85} bg="#0a0d16">
          <text x={0} y={-14} textAnchor="middle" fontFamily={HEAD} fontSize={26} fill="#ffb08a">AFILIADOS</text>
          <text x={0} y={44} textAnchor="middle" fontFamily={HEAD} fontSize={56} fill="#ff5a5a">{`−${fmtCount(afil)}`}</text>
        </Card>
        <Card x={790} y={520} w={380} h={120} s={pop(f, ciT - 4, 11) * 0.85} bg="#0a0d16">
          <text x={0} y={-14} textAnchor="middle" fontFamily={HEAD} fontSize={26} fill="#ffb08a">HOSTELERÍA</text>
          <text x={0} y={44} textAnchor="middle" fontFamily={HEAD} fontSize={56} fill="#ff5a5a">{`−${fmtCount(hos)}`}</text>
        </Card>
        <Pill x={540} y={490} text="NOVIEMBRE" s={pop(f, nvT, 10) * 0.55 * (1 - lerp(f, [onT - 6, onT - 2], [0, 1]))} bg="#2a3248" />
      </g>
      {/* ===== fase 2: pero el paro baja ===== */}
      <g opacity={ph2}>
        <rect y={460} width={1080} height={520} fill="url(#en-mkt)" />
        {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M120 ${560 + i * 60} L960 ${560 + i * 60}`} stroke="#6affb0" strokeOpacity={0.08} strokeWidth={2} />)}
        <path d={`M${shown.map((p) => p.join(' ')).join(' L')} L${shown[shown.length - 1][0]} 940 L160 940 Z`} fill="url(#en-area)" />
        <path d={`M${shown.map((p) => p.join(' ')).join(' L')}`} fill="none" stroke="#2fe08a" strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />
        {(() => { const p = shown[shown.length - 1]; return <circle cx={p[0]} cy={p[1]} r={14 + 4 * Math.sin(T * 0.4)} fill="#d8ffe8" stroke={OUT} strokeWidth={4} />; })()}
        <g transform={`translate(540 560) scale(${pop(f, paT - 2, 10)})`}>
          <rect x={-300} y={-62} width={600} height={124} rx={28} fill="#0a1f16" stroke="#2fe08a" strokeWidth={6} />
          <text x={-150} y={20} textAnchor="middle" fontFamily={HEAD} fontSize={56} fill="#2fe08a">PARO</text>
          <path d="M-10 -40 L-10 40" stroke="#1f4a36" strokeWidth={4} />
          <path d="M24 -16 L48 18 L72 -16 Z" fill="#2fe08a" />
          <text x={180} y={22} textAnchor="middle" fontFamily={HEAD} fontSize={56} fill="#ffffff">{`−${fmtCount(paro)}`}</text>
        </g>
        <g transform="translate(940 860)" opacity={pop(f, paT + 6, 10)}><SpainFlag x={-50} y={-32} w={100} h={64} /></g>
        <Pill x={540} y={900} text="SÍGUEME PARA MÁS" s={pop(f, sgT, 9) * 0.8} bg="#ff2d55" size={48} />
      </g>
    </svg>
  );
};
