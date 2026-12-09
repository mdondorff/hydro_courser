import React, { useId } from 'react';
import type { WatershedLayer } from '../../types/course';

export interface LivingWatershedProps {
  unlockedLayers: WatershedLayer[];
  activeModuleNumber?: number;
  className?: string;
}

interface LayerMeta {
  id: WatershedLayer;
  moduleNumber: number;
  label: string;
  colorClass: string;
}

const LAYER_ORDER: LayerMeta[] = [
  { id: 'cycle', moduleNumber: 1, label: 'Cycle', colorClass: 'bg-[#0E7490] dark:bg-cyan-400' },
  { id: 'precipitation', moduleNumber: 2, label: 'Rain', colorClass: 'bg-[#2563EB] dark:bg-blue-400' },
  { id: 'evapotranspiration', moduleNumber: 3, label: 'ET', colorClass: 'bg-[#0D9488] dark:bg-teal-400' },
  { id: 'infiltration', moduleNumber: 4, label: 'Soil', colorClass: 'bg-[#B45309] dark:bg-amber-400' },
  { id: 'streamflow', moduleNumber: 5, label: 'River', colorClass: 'bg-[#0284C7] dark:bg-sky-400' },
  { id: 'budyko', moduleNumber: 6, label: 'Atlas', colorClass: 'bg-[#2F6F4E] dark:bg-emerald-400' },
];

export const LivingWatershed: React.FC<LivingWatershedProps> = ({
  unlockedLayers,
  activeModuleNumber,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const has = (layer: WatershedLayer) => unlockedLayers.includes(layer);

  const cycleOn = has('cycle');
  const precipOn = has('precipitation');
  const etOn = has('evapotranspiration');
  const infilOn = has('infiltration');
  const streamOn = has('streamflow');
  const budykoOn = has('budyko');

  const count = LAYER_ORDER.filter((l) => unlockedLayers.includes(l.id)).length;
  const allAlive = count === LAYER_ORDER.length;

  return (
    <div
      className={`rounded-2xl border border-[#E2DFD3] dark:border-slate-700/80 bg-[#FAF8F2] dark:bg-slate-900/90 overflow-hidden shadow-sm ${className}`}
    >
      <svg
        viewBox="0 0 420 225"
        role="img"
        aria-label={`Living Watershed illustration with ${count} of 6 hydrological layers unlocked`}
        className="w-full h-auto block select-none"
      >
        <defs>
          {/* Sky gradients */}
          <linearGradient id={`${uid}-sky-light`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={budykoOn ? '#FEF3C7' : '#E0F2FE'} stopOpacity="0.95" />
            <stop offset="60%" stopColor="#F0F9FF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FAF8F2" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id={`${uid}-sky-dark`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={budykoOn ? '#1E3A5F' : '#0F2942'} stopOpacity="0.9" />
            <stop offset="65%" stopColor="#0F172A" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#1E293B" stopOpacity="0.9" />
          </linearGradient>

          {/* Mountain fill gradients */}
          <linearGradient id={`${uid}-mtn-left`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={etOn ? '#3B7A57' : '#CBD5E1'} stopOpacity={etOn ? '0.9' : '0.35'} />
            <stop offset="100%" stopColor={etOn ? '#2F6F4E' : '#94A3B8'} stopOpacity={etOn ? '0.85' : '0.25'} />
          </linearGradient>
          <linearGradient id={`${uid}-mtn-right`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={etOn ? '#4A8B66' : '#CBD5E1'} stopOpacity={etOn ? '0.85' : '0.3'} />
            <stop offset="100%" stopColor={etOn ? '#275D41' : '#94A3B8'} stopOpacity={etOn ? '0.85' : '0.2'} />
          </linearGradient>

          {/* Soil cutaway gradients */}
          <linearGradient id={`${uid}-soil-top`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#92400E" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#B45309" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id={`${uid}-soil-sub`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D97706" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#92400E" stopOpacity="0.65" />
          </linearGradient>
          <linearGradient id={`${uid}-aquifer`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0E7490" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#155E75" stopOpacity="0.9" />
          </linearGradient>

          {/* River gradient */}
          <linearGradient id={`${uid}-river`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="50%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#0E7490" />
          </linearGradient>

          {/* Sun radial glow */}
          <radialGradient id={`${uid}-sun-glow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.6" />
            <stop offset="60%" stopColor="#F59E0B" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>

          {/* Small arrowheads */}
          <marker
            id={`${uid}-arrow-cycle`}
            viewBox="0 0 8 8"
            refX="6"
            refY="4"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto-start-reverse"
          >
            <path d="M 1 1 L 7 4 L 1 7 z" className="fill-[#0E7490] dark:fill-cyan-300" />
          </marker>
        </defs>

        {/* === SKY BACKDROP === */}
        {cycleOn ? (
          <>
            <rect
              x="0"
              y="0"
              width="420"
              height="168"
              fill={`url(#${uid}-sky-light)`}
              className="dark:hidden"
            />
            <rect
              x="0"
              y="0"
              width="420"
              height="168"
              fill={`url(#${uid}-sky-dark)`}
              className="hidden dark:block"
            />
          </>
        ) : (
          <rect
            x="0"
            y="0"
            width="420"
            height="168"
            className="fill-[#F7F5EE] dark:fill-slate-900"
          />
        )}

        {/* Subtle topographic paper grid lines */}
        <g className="stroke-[#E6E2D5] dark:stroke-slate-800" strokeWidth="0.7" opacity="0.7">
          <line x1="0" y1="42" x2="420" y2="42" strokeDasharray="3 5" />
          <line x1="0" y1="84" x2="420" y2="84" strokeDasharray="3 5" />
          <line x1="105" y1="0" x2="105" y2="165" strokeDasharray="3 5" />
          <line x1="210" y1="0" x2="210" y2="165" strokeDasharray="3 5" />
          <line x1="315" y1="0" x2="315" y2="165" strokeDasharray="3 5" />
        </g>

        {/* === LAYER 6: BUDYKO SUN & CLIMATE HALO (or quiet sun outline when locked) === */}
        {budykoOn ? (
          <g>
            <circle cx="352" cy="44" r="40" fill={`url(#${uid}-sun-glow)`} />
            <circle
              cx="352"
              cy="44"
              r="24"
              fill="none"
              className="stroke-amber-400/70 dark:stroke-amber-300/60"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            <circle cx="352" cy="44" r="15" className="fill-amber-400 dark:fill-amber-300" />
            <circle cx="352" cy="44" r="10.5" className="fill-amber-200 dark:fill-amber-100" opacity="0.65" />
            {/* Sun rays */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const x1 = 352 + Math.cos(rad) * 18;
              const y1 = 44 + Math.sin(rad) * 18;
              const x2 = 352 + Math.cos(rad) * 23;
              const y2 = 44 + Math.sin(rad) * 23;
              return (
                <line
                  key={deg}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  className="stroke-amber-500 dark:stroke-amber-300"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              );
            })}
          </g>
        ) : (
          <circle
            cx="352"
            cy="44"
            r="13"
            fill="none"
            className="stroke-[#CBC5B4] dark:stroke-slate-700"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
        )}

        {/* === BACKGROUND RIDGE & MOUNTAINS (Base Wireframe -> Comes Alive) === */}
        {/* Distant center peak */}
        <path
          d="M 110 142 L 195 66 Q 212 52 228 67 L 315 142 Z"
          className={
            cycleOn || etOn
              ? 'fill-[#DCE5DC] dark:fill-slate-800 stroke-[#94A3B8] dark:stroke-slate-600'
              : 'fill-[#EFECE2] dark:fill-slate-800/40 stroke-[#C7C1B0] dark:stroke-slate-700'
          }
          strokeWidth="1.2"
        />

        {/* Left mountain mass */}
        <path
          d="M -4 166 L 26 92 Q 52 60 88 76 L 154 114 Q 186 130 220 142 L 220 168 L -4 168 Z"
          fill={etOn ? `url(#${uid}-mtn-left)` : undefined}
          className={
            etOn
              ? 'stroke-[#23533A] dark:stroke-emerald-500/70'
              : 'fill-[#F3F0E6] dark:fill-slate-800/60 stroke-[#B8B2A1] dark:stroke-slate-600'
          }
          strokeWidth="1.5"
        />

        {/* Right mountain slope */}
        <path
          d="M 424 166 L 382 88 Q 354 64 316 88 L 248 134 Q 222 148 192 156 L 424 168 Z"
          fill={etOn ? `url(#${uid}-mtn-right)` : undefined}
          className={
            etOn
              ? 'stroke-[#23533A] dark:stroke-emerald-500/70'
              : 'fill-[#EDE9DC] dark:fill-slate-800/50 stroke-[#B8B2A1] dark:stroke-slate-600'
          }
          strokeWidth="1.5"
        />

        {/* Topographic Contour Lines across mountains (signature atlas detail) */}
        <g
          fill="none"
          className={
            etOn
              ? 'stroke-emerald-100/45 dark:stroke-emerald-300/25'
              : 'stroke-[#C9C3B2] dark:stroke-slate-700'
          }
          strokeWidth="1"
        >
          <path d="M 16 116 Q 60 86 112 108 Q 146 122 178 138" />
          <path d="M 6 136 Q 58 108 118 128 Q 152 140 190 150" />
          <path d="M 272 128 Q 326 98 378 112 Q 396 118 414 134" />
          <path d="M 244 146 Q 312 118 374 132 Q 396 138 416 150" />
          <path d="M 152 106 Q 210 76 268 108" strokeDasharray="2.5 2.5" />
        </g>

        {/* === LAYER 1: CYCLE — Watershed Divide Ridge & Balance Loop === */}
        {cycleOn && (
          <g>
            {/* Dashed watershed boundary divide tracing the crest */}
            <path
              d="M 16 106 Q 54 62 92 78 L 154 108 Q 210 52 266 104 L 322 84 Q 358 64 388 94"
              fill="none"
              className="stroke-[#0E7490] dark:stroke-cyan-400"
              strokeWidth="1.8"
              strokeDasharray="5 4"
              strokeLinecap="round"
            />
            {/* Delicate balance cycle arrows in upper mid-sky */}
            <path
              d="M 172 34 Q 210 18 248 34"
              fill="none"
              className="stroke-[#0E7490] dark:stroke-cyan-300"
              strokeWidth="1.5"
              markerEnd={`url(#${uid}-arrow-cycle)`}
            />
            <text
              x="210"
              y="19"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              className="fill-[#0E7490] dark:fill-cyan-300"
            >
              P = ET + Q + ΔS
            </text>
          </g>
        )}

        {/* === LAYER 2: PRECIPITATION — Rain Clouds, Raindrops & Mountain Rain Gauge === */}
        {precipOn ? (
          <g>
            {/* Rain cloud */}
            <path
              d="M 52 50 C 42 50 36 43 38 35 C 40 28 47 24 54 25 C 58 17 69 14 78 18 C 85 15 95 19 98 27 C 106 28 111 35 109 42 C 107 48 101 50 94 50 Z"
              className="fill-[#60A5FA] dark:fill-sky-400/90 stroke-[#2563EB] dark:stroke-sky-200"
              strokeWidth="1.3"
            />
            <path
              d="M 88 55 C 81 55 77 50 79 44 C 81 39 87 37 92 38 C 96 32 106 31 112 36 C 119 36 124 41 123 48 C 122 53 117 55 111 55 Z"
              className="fill-[#3B82F6] dark:fill-blue-500/90 stroke-[#1D4ED8] dark:stroke-blue-200"
              strokeWidth="1.2"
            />
            {/* Falling raindrops */}
            <g className="stroke-[#2563EB] dark:stroke-sky-300" strokeWidth="1.7" strokeLinecap="round">
              <line x1="50" y1="56" x2="46" y2="66" />
              <line x1="65" y1="58" x2="61" y2="68" />
              <line x1="80" y1="58" x2="76" y2="68" />
              <line x1="95" y1="60" x2="91" y2="70" />
              <line x1="110" y1="60" x2="106" y2="70" />
              <line x1="58" y1="72" x2="54" y2="80" opacity="0.7" />
              <line x1="88" y1="74" x2="84" y2="82" opacity="0.7" />
            </g>
            {/* Mountain rain gauge on left slope */}
            <g transform="translate(22, 108)">
              <rect
                x="0"
                y="0"
                width="9"
                height="18"
                rx="1.5"
                className="fill-white/90 dark:fill-slate-800 stroke-[#1E40AF] dark:stroke-sky-300"
                strokeWidth="1.2"
              />
              <rect x="1.2" y="7" width="6.6" height="9.8" rx="0.8" className="fill-[#3B82F6] dark:fill-sky-400" />
              <line x1="2" y1="4" x2="5" y2="4" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="0.9" />
              <line x1="2" y1="9" x2="5" y2="9" className="stroke-white" strokeWidth="0.9" />
              <line x1="4.5" y1="18" x2="4.5" y2="23" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="1.5" />
            </g>
          </g>
        ) : (
          /* Quiet wireframe cloud outline */
          <path
            d="M 52 50 C 42 50 36 43 38 35 C 40 28 47 24 54 25 C 58 17 69 14 78 18 C 85 15 95 19 98 27 C 106 28 111 35 109 42 C 107 48 101 50 94 50 Z"
            fill="none"
            className="stroke-[#CBC5B4] dark:stroke-slate-700"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
        )}

        {/* === LAYER 3: EVAPOTRANSPIRATION — Forest Canopy & Upward Vapor Wisps === */}
        {etOn && (
          <g>
            {/* Left slope pine trees */}
            {[
              { x: 56, y: 120, s: 1.0 },
              { x: 74, y: 112, s: 1.1 },
              { x: 93, y: 122, s: 0.95 },
              { x: 112, y: 130, s: 1.0 },
              { x: 318, y: 112, s: 1.05 },
              { x: 338, y: 120, s: 1.1 },
              { x: 356, y: 116, s: 0.9 },
            ].map((t, idx) => (
              <g key={idx} transform={`translate(${t.x}, ${t.y}) scale(${t.s})`}>
                <line x1="0" y1="10" x2="0" y2="15" className="stroke-[#5C3A21] dark:stroke-amber-800" strokeWidth="2" />
                <polygon
                  points="0,-4 -7,10 7,10"
                  className="fill-[#1E5631] dark:fill-emerald-500 stroke-[#143D22] dark:stroke-emerald-300"
                  strokeWidth="0.7"
                />
                <polygon
                  points="0,-9 -5.5,3 5.5,3"
                  className="fill-[#2F6F4E] dark:fill-emerald-400"
                />
              </g>
            ))}

            {/* Shimmering upward ET vapor wisps */}
            <g
              fill="none"
              className="stroke-[#0D9488] dark:stroke-teal-300"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.85"
            >
              <path d="M 74 96 Q 69 88 74 80 Q 79 72 74 64" />
              <path d="M 96 106 Q 91 98 96 90 Q 101 82 96 74" />
              <path d="M 332 96 Q 327 88 332 80 Q 337 72 332 64" />
              {/* Tiny upward chevron tips */}
              <path d="M 71 67 L 74 62 L 77 67" />
              <path d="M 93 77 L 96 72 L 99 77" />
              <path d="M 329 67 L 332 62 L 335 67" />
            </g>
          </g>
        )}

        {/* === LAYER 4: INFILTRATION — Stratified Soil Cutaway & Underground Water Table === */}
        {infilOn ? (
          <g>
            {/* Topsoil layer */}
            <rect x="0" y="156" width="420" height="16" fill={`url(#${uid}-soil-top)`} />
            {/* Unsaturated vadose zone */}
            <rect x="0" y="172" width="420" height="22" fill={`url(#${uid}-soil-sub)`} />
            {/* Saturated aquifer / groundwater zone */}
            <path
              d="M 0 194 Q 105 186 210 192 Q 315 198 420 188 L 420 225 L 0 225 Z"
              fill={`url(#${uid}-aquifer)`}
            />
            {/* Glowing water table line */}
            <path
              d="M 0 194 Q 105 186 210 192 Q 315 198 420 188"
              fill="none"
              className="stroke-cyan-200 dark:stroke-cyan-300"
              strokeWidth="1.8"
              strokeDasharray="5 3"
            />
            {/* Downward percolating blue droplets in vadose zone */}
            {[54, 108, 162, 266, 326, 378].map((x, idx) => (
              <g key={x} transform={`translate(${x}, ${idx % 2 === 0 ? 168 : 174})`}>
                <path
                  d="M 0 0 C 2.8 4 3.5 6.5 0 9 C -3.5 6.5 -2.8 4 0 0 Z"
                  className="fill-sky-300 dark:fill-cyan-300"
                />
              </g>
            ))}
            {/* Subtle subsurface label */}
            <text
              x="14"
              y="214"
              fontSize="11.5"
              fontWeight="600"
              className="fill-cyan-50"
              opacity="0.95"
            >
              Water Table &amp; Aquifer
            </text>
          </g>
        ) : (
          /* Quiet wireframe soil block */
          <g>
            <rect
              x="0"
              y="156"
              width="420"
              height="69"
              className="fill-[#EDEAE0] dark:fill-slate-800/80"
            />
            <line
              x1="0"
              y1="156"
              x2="420"
              y2="156"
              className="stroke-[#B8B2A1] dark:stroke-slate-600"
              strokeWidth="1.4"
            />
            <path
              d="M 0 192 Q 140 186 280 194 Q 350 196 420 190"
              fill="none"
              className="stroke-[#C7C1B0] dark:stroke-slate-700"
              strokeWidth="1.1"
              strokeDasharray="4 4"
            />
          </g>
        )}

        {/* === LAYER 5: STREAMFLOW — Winding Valley River & Outlet Gauge === */}
        {streamOn ? (
          <g>
            {/* Main winding river channel */}
            <path
              d="M 206 118 C 216 130 182 138 202 150 C 222 162 272 154 316 160 C 350 164 384 160 416 164"
              fill="none"
              stroke={`url(#${uid}-river)`}
              strokeWidth="11"
              strokeLinecap="round"
            />
            {/* Inner bright current streamlines */}
            <path
              d="M 206 118 C 216 130 182 138 202 150 C 222 162 272 154 316 160 C 350 164 384 160 416 164"
              fill="none"
              stroke="#E0F2FE"
              strokeWidth="2.2"
              strokeDasharray="8 10"
              strokeLinecap="round"
            />
            {/* Outlet Gauging Station badge */}
            <g transform="translate(360, 138)">
              <rect
                x="0"
                y="0"
                width="48"
                height="20"
                rx="6"
                className="fill-[#0E7490] dark:fill-cyan-500 stroke-white dark:stroke-slate-900"
                strokeWidth="1.2"
              />
              <text
                x="24"
                y="14"
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="700"
                className="fill-white dark:fill-slate-950"
              >
                Q Out
              </text>
            </g>
          </g>
        ) : (
          /* Quiet empty riverbed dashed path */
          <path
            d="M 206 118 C 216 130 182 138 202 150 C 222 162 272 154 316 160 C 350 164 384 160 416 164"
            fill="none"
            className="stroke-[#B8B2A1] dark:stroke-slate-600"
            strokeWidth="3.5"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />
        )}

        {/* === COMPASS ROSE (Quiet outline -> Golden Atlas Rose when Budyko unlocked) === */}
        <g transform="translate(388, 200)">
          <circle
            cx="0"
            cy="0"
            r="14"
            className={
              budykoOn
                ? 'fill-amber-50/90 dark:fill-slate-900/90 stroke-amber-500 dark:stroke-amber-300'
                : 'fill-[#FAF8F2]/80 dark:fill-slate-900/70 stroke-[#C5BFAE] dark:stroke-slate-600'
            }
            strokeWidth="1.2"
          />
          <polygon
            points="0,-11 2.8,-2.8 0,0 -2.8,-2.8"
            className={
              budykoOn ? 'fill-amber-500 dark:fill-amber-300' : 'fill-[#94A3B8] dark:fill-slate-500'
            }
          />
          <polygon
            points="0,11 2.8,2.8 0,0 -2.8,2.8"
            className={
              budykoOn ? 'fill-[#2F6F4E] dark:fill-emerald-400' : 'fill-[#CBD5E1] dark:fill-slate-700'
            }
          />
          <polygon
            points="11,0 2.8,2.8 0,0 2.8,-2.8"
            className={
              budykoOn ? 'fill-amber-400 dark:fill-amber-200' : 'fill-[#CBD5E1] dark:fill-slate-700'
            }
          />
          <polygon
            points="-11,0 -2.8,2.8 0,0 -2.8,-2.8"
            className={
              budykoOn ? 'fill-amber-400 dark:fill-amber-200' : 'fill-[#CBD5E1] dark:fill-slate-700'
            }
          />
          <circle
            cx="0"
            cy="0"
            r="2"
            className={budykoOn ? 'fill-white dark:fill-slate-900' : 'fill-slate-400 dark:fill-slate-500'}
          />
        </g>

        {/* Quiet start hint when 0 layers unlocked */}
        {count === 0 && (
          <g>
            <rect
              x="105"
              y="16"
              width="210"
              height="24"
              rx="12"
              className="fill-white/90 dark:fill-slate-800/90 stroke-[#D6D1C2] dark:stroke-slate-600"
              strokeWidth="1"
            />
            <text
              x="210"
              y="32"
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              className="fill-slate-600 dark:fill-slate-300"
            >
              Master modules to bring your basin alive
            </text>
          </g>
        )}
      </svg>

      {/* Compact Legend & Progress Bar */}
      <div className="px-3 py-2 flex items-center justify-between gap-2 border-t border-[#E6E2D5] dark:border-slate-800 bg-white/80 dark:bg-slate-900/95">
        <div className="flex items-center gap-1.5 flex-wrap">
          {LAYER_ORDER.map((layer) => {
            const unlocked = unlockedLayers.includes(layer.id);
            const isActive = activeModuleNumber === layer.moduleNumber;
            return (
              <span
                key={layer.id}
                title={`Module ${layer.moduleNumber}: ${layer.label}`}
                className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-semibold tracking-tight transition-colors ${
                  unlocked
                    ? 'bg-[#F1EFE7] dark:bg-slate-800 text-slate-800 dark:text-slate-100'
                    : isActive
                      ? 'bg-cyan-50 dark:bg-cyan-950/60 text-[#0E7490] dark:text-cyan-300 ring-1 ring-[#0E7490]/40 dark:ring-cyan-400/40'
                      : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    unlocked
                      ? layer.colorClass
                      : isActive
                        ? 'bg-[#0E7490]/40 dark:bg-cyan-400/50 animate-pulse'
                        : 'border border-slate-300 dark:border-slate-600'
                  }`}
                />
                <span className="hidden sm:inline">{layer.label}</span>
              </span>
            );
          })}
        </div>

        <span
          className={`shrink-0 text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
            allAlive
              ? 'bg-emerald-100 dark:bg-emerald-900/60 text-[#2F6F4E] dark:text-emerald-300'
              : 'bg-[#F1EFE7] dark:bg-slate-800 text-slate-700 dark:text-slate-200'
          }`}
        >
          {count}/6 Basin Layers Alive
        </span>
      </div>
    </div>
  );
};

export default LivingWatershed;
