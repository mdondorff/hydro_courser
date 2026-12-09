import React, { useId } from 'react';
import type { DiagramId } from '../../types/course';

export interface HydroDiagramProps {
  diagramId: DiagramId;
  className?: string;
  compact?: boolean;
}

const DIAGRAM_LABELS: Record<DiagramId, string> = {
  'water-budget-box': 'Watershed Water Balance Control Volume',
  'storage-vs-flux': 'Storage Volume vs. Flux Rate & Residence Time',
  'watershed-delineation': 'Topographic Contours, Watershed Divide & Outlet',
  'precip-seasonality': 'Intra-Annual Precipitation Seasonality',
  'precip-interannual': 'Inter-Annual Rainfall Variability Around Mean',
  'return-period-curve': 'Storm Depth vs. Return Period & Exceedance Probability',
  'et-components': 'Evapotranspiration Pathways: E + T + I',
  'et-energy-water': 'Energy-Limited vs. Water-Limited ET Regimes',
  'et-pet-vs-aet': 'Potential ET (Demand) vs. Actual ET (Supply)',
  'infiltration-curve': 'Horton Infiltration Capacity Curve & Surface Runoff',
  'soil-textures': 'Soil Texture Pore Spaces: Sand, Loam & Clay',
  'runoff-mechanisms': 'Infiltration-Excess vs. Saturation-Excess Runoff',
  'storm-hydrograph': 'Anatomy of a Storm Hydrograph',
  'unit-hydrograph': 'Unit Hydrograph Linearity & Superposition',
  'urban-vs-forest-hydrograph': 'Urban vs. Forested Watershed Hydrograph Response',
  'budyko-curve': 'The Budyko Curve: Energy & Water Limits',
  'budyko-shifts': 'Climate vs. Land-Use Shifts on the Budyko Curve',
  'spatial-elevation-rain': 'Orographic Rainfall & Rain Shadow Across Elevation',
  'pandas-timeseries': 'Pandas Time-Series Resampling & Rolling Means',
  'pandas-exceedance': 'Pandas Annual Maxima Ranking & Return Period Plot',
};

function renderDiagramContent(diagramId: DiagramId, uid: string): React.ReactNode {
  switch (diagramId) {
    /* 1. WATER BUDGET BOX */
    case 'water-budget-box':
      return (
        <g>
          {/* Control Volume Box */}
          <rect
            x="108"
            y="62"
            width="144"
            height="84"
            rx="10"
            className="fill-[#E0F2FE]/70 dark:fill-cyan-950/60 stroke-[#0E7490] dark:stroke-cyan-400"
            strokeWidth="2"
          />
          {/* Water wave inside box */}
          <path
            d="M 110 108 Q 134 100 158 108 T 206 108 T 250 108 L 250 144 Q 250 144 242 144 L 118 144 Q 110 144 110 144 Z"
            className="fill-[#0EA5E9]/25 dark:fill-cyan-400/20"
          />
          <text
            x="180"
            y="95"
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            className="fill-slate-800 dark:fill-slate-100"
          >
            Watershed Storage
          </text>
          <text
            x="180"
            y="128"
            textAnchor="middle"
            fontSize="13"
            fontWeight="800"
            className="fill-[#0E7490] dark:fill-cyan-300"
          >
            Change = ΔS
          </text>

          {/* Precipitation In (Top-Left) */}
          <line
            x1="145"
            y1="24"
            x2="145"
            y2="56"
            className="stroke-[#2563EB] dark:stroke-blue-400"
            strokeWidth="3"
            markerEnd={`url(#${uid}-arr-blue)`}
          />
          <text
            x="138"
            y="18"
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            className="fill-[#2563EB] dark:fill-blue-400"
          >
            P (Rain In)
          </text>

          {/* Evapotranspiration Out (Top-Right) */}
          <path
            d="M 216 60 Q 211 46 218 36 Q 223 28 218 22"
            fill="none"
            className="stroke-[#0D9488] dark:stroke-teal-300"
            strokeWidth="2.8"
            markerEnd={`url(#${uid}-arr-teal)`}
          />
          <text
            x="248"
            y="18"
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            className="fill-[#0D9488] dark:fill-teal-300"
          >
            ET (Vapor Out)
          </text>

          {/* Streamflow Q Out (Right) */}
          <line
            x1="254"
            y1="106"
            x2="308"
            y2="106"
            className="stroke-[#0E7490] dark:stroke-cyan-400"
            strokeWidth="3"
            markerEnd={`url(#${uid}-arr-cyan)`}
          />
          <text
            x="312"
            y="95"
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            className="fill-[#0E7490] dark:fill-cyan-300"
          >
            Q Out
          </text>
          <text
            x="312"
            y="124"
            textAnchor="middle"
            fontSize="11"
            className="fill-slate-600 dark:fill-slate-400"
          >
            (Streamflow)
          </text>

          {/* Deep Groundwater Seepage (Bottom dashed) */}
          <line
            x1="180"
            y1="148"
            x2="180"
            y2="167"
            className="stroke-[#B45309] dark:stroke-amber-400"
            strokeWidth="2"
            strokeDasharray="3 3"
            markerEnd={`url(#${uid}-arr-amber)`}
          />
          <text
            x="232"
            y="163"
            fontSize="11"
            className="fill-[#B45309] dark:fill-amber-300"
          >
            G (Deep Seepage)
          </text>

          {/* Balance Equation Pill */}
          <rect
            x="55"
            y="174"
            width="250"
            height="22"
            rx="11"
            className="fill-[#F1EFE7] dark:fill-slate-800 stroke-[#D6D1C2] dark:stroke-slate-700"
            strokeWidth="1"
          />
          <text
            x="180"
            y="189"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="700"
            className="fill-slate-800 dark:fill-slate-100"
          >
            Inputs − Outputs = ΔS   →   P − ET − Q = ΔS
          </text>
        </g>
      );

    /* 2. STORAGE VS FLUX */
    case 'storage-vs-flux':
      return (
        <g>
          {/* Inflow Pipe */}
          <path
            d="M 20 56 L 88 56 L 88 74"
            fill="none"
            className="stroke-[#2563EB] dark:stroke-blue-400"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="88"
            y1="78"
            x2="88"
            y2="98"
            className="stroke-[#2563EB] dark:stroke-blue-400"
            strokeWidth="2.5"
            strokeDasharray="4 3"
            markerEnd={`url(#${uid}-arr-blue)`}
          />
          <text x="56" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-[#2563EB] dark:fill-blue-400">
            Flux In (Rate)
          </text>
          <text x="56" y="48" textAnchor="middle" fontSize="11" className="fill-slate-600 dark:fill-slate-400">
            mm/yr or m³/s
          </text>

          {/* Central Tank (Storage) */}
          <path
            d="M 112 72 L 112 146 Q 112 152 118 152 L 242 152 Q 248 152 248 146 L 248 72"
            fill="none"
            className="stroke-slate-700 dark:stroke-slate-300"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M 114 102 Q 148 94 180 102 T 246 102 L 246 150 L 114 150 Z"
            className="fill-[#0EA5E9]/35 dark:fill-cyan-400/25 stroke-[#0E7490] dark:stroke-cyan-400"
            strokeWidth="1.5"
          />
          <text x="180" y="124" textAnchor="middle" fontSize="13" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
            Storage S
          </text>
          <text x="180" y="140" textAnchor="middle" fontSize="11" className="fill-[#0E7490] dark:fill-cyan-300">
            Volume (mm or m³)
          </text>

          {/* Outflow Pipe */}
          <line
            x1="248"
            y1="132"
            x2="316"
            y2="132"
            className="stroke-[#0D9488] dark:stroke-teal-400"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <line
            x1="316"
            y1="132"
            x2="338"
            y2="132"
            className="stroke-[#0D9488] dark:stroke-teal-400"
            strokeWidth="2.5"
            markerEnd={`url(#${uid}-arr-teal)`}
          />
          <text x="304" y="106" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-[#0D9488] dark:fill-teal-300">
            Flux Out
          </text>
          <text x="304" y="120" textAnchor="middle" fontSize="11" className="fill-slate-600 dark:fill-slate-400">
            (Rate / Time)
          </text>

          {/* Residence Time Pill */}
          <rect
            x="64"
            y="168"
            width="232"
            height="24"
            rx="12"
            className="fill-[#F1EFE7] dark:fill-slate-800 stroke-[#D6D1C2] dark:stroke-slate-700"
            strokeWidth="1"
          />
          <text x="180" y="184" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
            Residence Time  τ = Storage / Flux
          </text>
        </g>
      );

    /* 3. WATERSHED DELINEATION */
    case 'watershed-delineation':
      return (
        <g>
          {/* Topographic contour rings */}
          <ellipse
            cx="176"
            cy="98"
            rx="132"
            ry="76"
            fill="none"
            className="stroke-[#D6D1C2] dark:stroke-slate-700"
            strokeWidth="1.2"
          />
          <ellipse
            cx="172"
            cy="96"
            rx="96"
            ry="56"
            fill="none"
            className="stroke-[#C8C2B0] dark:stroke-slate-600"
            strokeWidth="1.2"
          />
          <ellipse
            cx="166"
            cy="94"
            rx="58"
            ry="34"
            fill="none"
            className="stroke-[#C8C2B0] dark:stroke-slate-600"
            strokeWidth="1.2"
          />

          {/* Elevation Labels */}
          <text x="58" y="64" fontSize="10.5" className="fill-slate-500 dark:fill-slate-400">600m</text>
          <text x="90" y="74" fontSize="10.5" className="fill-slate-500 dark:fill-slate-400">500m</text>
          <text x="122" y="84" fontSize="10.5" className="fill-slate-500 dark:fill-slate-400">400m</text>

          {/* Watershed Divide (Dashed Amber/Brown Ridge Loop) */}
          <path
            d="M 88 46 Q 160 16 244 44 Q 294 64 282 118 Q 270 156 226 164 Q 152 174 88 144 Q 44 120 56 76 Q 62 56 88 46 Z"
            className="fill-[#2F6F4E]/10 dark:fill-emerald-500/10 stroke-[#B45309] dark:stroke-amber-400"
            strokeWidth="2.4"
            strokeDasharray="6 4"
          />

          {/* Branching River Network inside basin */}
          <g fill="none" className="stroke-[#0E7490] dark:stroke-cyan-400" strokeLinecap="round">
            <path d="M 102 68 Q 134 86 164 102" strokeWidth="2" />
            <path d="M 176 48 Q 174 78 164 102" strokeWidth="2" />
            <path d="M 96 120 Q 132 118 164 102" strokeWidth="2" />
            <path d="M 226 70 Q 204 94 196 122" strokeWidth="2" />
            {/* Main stem to outlet */}
            <path d="M 164 102 Q 192 120 226 156" strokeWidth="3.8" />
          </g>

          {/* Outlet / Pour Point */}
          <circle
            cx="228"
            cy="158"
            r="6"
            className="fill-[#0E7490] dark:fill-cyan-400 stroke-white dark:stroke-slate-900"
            strokeWidth="2"
          />
          <text x="242" y="172" fontSize="11.5" fontWeight="700" className="fill-[#0E7490] dark:fill-cyan-300">
            Outlet (Pour Point)
          </text>

          {/* Divide rain split arrows */}
          <line
            x1="258"
            y1="44"
            x2="240"
            y2="58"
            className="stroke-[#2563EB] dark:stroke-blue-400"
            strokeWidth="2"
            markerEnd={`url(#${uid}-arr-blue)`}
          />
          <line
            x1="274"
            y1="40"
            x2="294"
            y2="28"
            className="stroke-slate-400 dark:stroke-slate-500"
            strokeWidth="2"
            markerEnd={`url(#${uid}-arr-slate)`}
          />
          <text x="290" y="54" fontSize="11" fontWeight="700" className="fill-[#B45309] dark:fill-amber-300">
            Divide
          </text>
          <text x="290" y="67" fontSize="10.5" className="fill-slate-500 dark:fill-slate-400">
            (Ridge)
          </text>
        </g>
      );

    /* 4. PRECIPITATION SEASONALITY */
    case 'precip-seasonality': {
      const months = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
      const vals = [125, 112, 68, 22, 4, 0, 0, 0, 2, 24, 72, 118];
      return (
        <g>
          {/* Dry summer highlight band */}
          <rect
            x="150"
            y="28"
            width="105"
            height="128"
            rx="4"
            className="fill-amber-100/70 dark:fill-amber-900/25"
          />
          <text
            x="202"
            y="44"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            className="fill-[#B45309] dark:fill-amber-300"
          >
            Dry Summer
          </text>
          <text
            x="84"
            y="38"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            className="fill-[#2563EB] dark:fill-blue-400"
          >
            Wet Winter
          </text>

          {/* Axes */}
          <line x1="48" y1="24" x2="48" y2="156" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.5" />
          <line x1="48" y1="156" x2="340" y2="156" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.5" />

          {/* Y axis label */}
          <text
            x="18"
            y="94"
            textAnchor="middle"
            fontSize="11"
            fontWeight="600"
            transform="rotate(-90 18 94)"
            className="fill-slate-700 dark:fill-slate-300"
          >
            Rain (mm/mo)
          </text>

          {/* Monthly Bars */}
          {months.map((m, i) => {
            const barW = 16;
            const gap = 7.5;
            const x = 58 + i * (barW + gap);
            const h = Math.max(2, (vals[i] / 135) * 116);
            const y = 156 - h;
            return (
              <g key={`${m}-${i}`}>
                <rect
                  x={x}
                  y={y}
                  width={barW}
                  height={h}
                  rx="3"
                  className={
                    vals[i] > 40
                      ? 'fill-[#2563EB] dark:fill-blue-400'
                      : vals[i] > 10
                        ? 'fill-[#60A5FA] dark:fill-sky-400'
                        : 'fill-amber-400/70 dark:fill-amber-500/50'
                  }
                />
                <text
                  x={x + barW / 2}
                  y="172"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="600"
                  className="fill-slate-700 dark:fill-slate-300"
                >
                  {m}
                </text>
              </g>
            );
          })}
          <text x="195" y="191" textAnchor="middle" fontSize="11" className="fill-slate-500 dark:fill-slate-400">
            Month of Year (Strong Intra-Annual Rhythm)
          </text>
        </g>
      );
    }

    /* 5. PRECIPITATION INTER-ANNUAL VARIABILITY */
    case 'precip-interannual': {
      const years = [520, 740, 340, 480, 610, 290, 560, 810, 430, 310, 670, 510];
      const meanY = 156 - (520 / 900) * 124;
      return (
        <g>
          {/* Axes */}
          <line x1="46" y1="22" x2="46" y2="156" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.5" />
          <line x1="46" y1="156" x2="342" y2="156" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.5" />

          <text
            x="17"
            y="92"
            textAnchor="middle"
            fontSize="11"
            fontWeight="600"
            transform="rotate(-90 17 92)"
            className="fill-slate-700 dark:fill-slate-300"
          >
            Annual P (mm)
          </text>

          {/* Bars */}
          {years.map((val, i) => {
            const x = 56 + i * 23;
            const h = (val / 900) * 124;
            const y = 156 - h;
            const isWet = val >= 650;
            const isDry = val <= 360;
            return (
              <rect
                key={i}
                x={x}
                y={y}
                width="15"
                height={h}
                rx="3"
                className={
                  isWet
                    ? 'fill-[#2563EB] dark:fill-blue-400'
                    : isDry
                      ? 'fill-[#D97706] dark:fill-amber-400'
                      : 'fill-[#64748B]/70 dark:fill-slate-500'
                }
              />
            );
          })}

          {/* Mean Line */}
          <line
            x1="46"
            y1={meanY}
            x2="342"
            y2={meanY}
            className="stroke-slate-800 dark:stroke-slate-200"
            strokeWidth="1.8"
            strokeDasharray="5 4"
          />
          <rect
            x="266"
            y={meanY - 18}
            width="74"
            height="16"
            rx="4"
            className="fill-[#FAF8F2] dark:fill-slate-900"
          />
          <text
            x="303"
            y={meanY - 6}
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            className="fill-slate-800 dark:fill-slate-200"
          >
            Mean (520)
          </text>

          {/* Callouts */}
          <text x="225" y="34" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-[#2563EB] dark:fill-blue-400">
            Wet Year
          </text>
          <text x="178" y="106" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-[#B45309] dark:fill-amber-300">
            Drought
          </text>
          <text x="194" y="176" textAnchor="middle" fontSize="11" className="fill-slate-600 dark:fill-slate-400">
            Consecutive Years → (Averages Hide Extremes)
          </text>
        </g>
      );
    }

    /* 6. RETURN PERIOD CURVE */
    case 'return-period-curve':
      return (
        <g>
          {/* Grid */}
          <g className="stroke-[#E2DFD3] dark:stroke-slate-800" strokeWidth="1" strokeDasharray="3 3">
            <line x1="54" y1="60" x2="338" y2="60" />
            <line x1="54" y1="106" x2="338" y2="106" />
          </g>

          {/* Axes */}
          <line x1="54" y1="24" x2="54" y2="154" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.6" />
          <line x1="54" y1="154" x2="338" y2="154" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.6" />

          <text
            x="19"
            y="90"
            textAnchor="middle"
            fontSize="11"
            fontWeight="600"
            transform="rotate(-90 19 90)"
            className="fill-slate-700 dark:fill-slate-300"
          >
            Storm Depth (mm)
          </text>

          {/* Curve */}
          <path
            d="M 68 134 C 110 104 176 74 312 46"
            fill="none"
            className="stroke-[#2563EB] dark:stroke-blue-400"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* T = 10 yr point */}
          <line x1="158" y1="90" x2="158" y2="154" className="stroke-slate-400 dark:stroke-slate-600" strokeDasharray="3 3" />
          <circle cx="158" cy="90" r="4.5" className="fill-[#0E7490] dark:fill-cyan-400" />
          <text x="158" y="169" textAnchor="middle" fontSize="11" fontWeight="600" className="fill-slate-700 dark:fill-slate-300">
            10 yr
          </text>
          <text x="165" y="112" fontSize="10.5" fontWeight="600" className="fill-[#0E7490] dark:fill-cyan-300">
            p = 10%/yr
          </text>

          {/* T = 100 yr point */}
          <line x1="300" y1="49" x2="300" y2="154" className="stroke-[#DC2626]/60 dark:stroke-rose-400/60" strokeDasharray="3 3" />
          <circle cx="300" cy="49" r="5.5" className="fill-[#DC2626] dark:fill-rose-400 stroke-white dark:stroke-slate-900" strokeWidth="1.5" />
          <text x="300" y="169" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-[#DC2626] dark:fill-rose-400">
            100 yr
          </text>

          {/* Highlight pill */}
          <rect
            x="166"
            y="18"
            width="168"
            height="22"
            rx="11"
            className="fill-rose-50 dark:fill-rose-950/70 stroke-rose-300 dark:stroke-rose-700"
            strokeWidth="1"
          />
          <text x="250" y="33" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-[#DC2626] dark:fill-rose-300">
            p = 1/T = 1% EVERY year
          </text>

          <text x="82" y="169" textAnchor="middle" fontSize="11" className="fill-slate-600 dark:fill-slate-400">
            2 yr
          </text>
          <text x="196" y="190" textAnchor="middle" fontSize="11" fontWeight="600" className="fill-slate-600 dark:fill-slate-400">
            Return Period T (years, log scale)
          </text>
        </g>
      );

    /* 7. ET COMPONENTS (E + T + I) */
    case 'et-components':
      return (
        <g>
          {/* Ground & Soil */}
          <rect x="20" y="140" width="320" height="30" rx="6" className="fill-[#D97706]/25 dark:fill-amber-900/35 stroke-[#B45309]/50 dark:stroke-amber-600/50" />
          <line x1="20" y1="140" x2="340" y2="140" className="stroke-[#92400E] dark:stroke-amber-500" strokeWidth="2" />

          {/* Tree in center */}
          <rect x="172" y="90" width="16" height="52" rx="2" className="fill-[#78350F] dark:fill-amber-800" />
          <circle cx="180" cy="78" r="30" className="fill-[#2F6F4E] dark:fill-emerald-600" />
          <circle cx="157" cy="86" r="19" className="fill-[#3A845E] dark:fill-emerald-500" />
          <circle cx="203" cy="86" r="19" className="fill-[#3A845E] dark:fill-emerald-500" />
          {/* Roots cleanly contained inside soil band */}
          <g fill="none" className="stroke-[#78350F] dark:stroke-amber-500" strokeWidth="1.8" strokeLinecap="round">
            <path d="M 176 142 Q 164 154 148 162" />
            <path d="M 180 142 L 180 164" />
            <path d="M 184 142 Q 196 154 212 162" />
          </g>

          {/* 1. Soil Evaporation (Left) */}
          <path
            d="M 70 136 Q 63 122 70 108 Q 77 94 70 76"
            fill="none"
            className="stroke-[#0E7490] dark:stroke-cyan-400"
            strokeWidth="2.4"
            markerEnd={`url(#${uid}-arr-cyan)`}
          />
          <text x="68" y="56" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-[#0E7490] dark:fill-cyan-300">
            Evaporation (E)
          </text>
          <text x="68" y="70" textAnchor="middle" fontSize="10.5" className="fill-slate-600 dark:fill-slate-400">
            Bare soil/water
          </text>

          {/* 2. Transpiration (Center through plant) */}
          <path
            d="M 180 130 L 180 92"
            fill="none"
            className="stroke-cyan-200 dark:stroke-cyan-300"
            strokeWidth="2"
            strokeDasharray="3 2"
          />
          <path
            d="M 180 48 Q 174 37 180 26"
            fill="none"
            className="stroke-[#0D9488] dark:stroke-teal-300"
            strokeWidth="3"
            markerEnd={`url(#${uid}-arr-teal)`}
          />
          <text x="180" y="18" textAnchor="middle" fontSize="12" fontWeight="800" className="fill-[#0D9488] dark:fill-teal-300">
            Transpiration (T)
          </text>

          {/* 3. Canopy Interception (Right) */}
          <circle cx="220" cy="74" r="3" className="fill-[#2563EB] dark:fill-blue-400" />
          <path
            d="M 230 74 Q 246 62 266 54"
            fill="none"
            className="stroke-[#2563EB] dark:stroke-blue-400"
            strokeWidth="2.4"
            markerEnd={`url(#${uid}-arr-blue)`}
          />
          <text x="288" y="48" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-[#2563EB] dark:fill-blue-400">
            Interception (I)
          </text>
          <text x="288" y="62" textAnchor="middle" fontSize="10.5" className="fill-slate-600 dark:fill-slate-400">
            Wet leaves
          </text>

          {/* Footer formula cleanly below soil band */}
          <text x="180" y="188" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
            Total ET = E + T + I  (T dominates vegetated basins)
          </text>
        </g>
      );

    /* 8. ET ENERGY-LIMITED VS WATER-LIMITED */
    case 'et-energy-water':
      return (
        <g>
          {/* Left Panel: Energy-Limited */}
          <rect
            x="16"
            y="16"
            width="156"
            height="168"
            rx="10"
            className="fill-sky-50/70 dark:fill-slate-800/70 stroke-[#CBD5E1] dark:stroke-slate-700"
          />
          <text x="94" y="34" textAnchor="middle" fontSize="11.5" fontWeight="800" className="fill-[#0E7490] dark:fill-cyan-300">
            Energy-Limited
          </text>
          <text x="94" y="48" textAnchor="middle" fontSize="10.5" className="fill-slate-500 dark:fill-slate-400">
            Plenty of water (Wet)
          </text>
          {/* Bars */}
          <rect x="44" y="64" width="32" height="84" rx="4" className="fill-[#2563EB] dark:fill-blue-400" />
          <text x="60" y="162" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-[#2563EB] dark:fill-blue-400">P</text>
          <rect x="108" y="102" width="32" height="46" rx="4" className="fill-[#D97706] dark:fill-amber-400" />
          <text x="124" y="162" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-[#B45309] dark:fill-amber-300">PET</text>
          {/* Cap line */}
          <line x1="34" y1="102" x2="152" y2="102" className="stroke-[#0D9488] dark:stroke-teal-300" strokeWidth="1.8" strokeDasharray="4 3" />
          <text x="94" y="177" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-[#0D9488] dark:fill-teal-300">
            ET ≈ PET (capped by sun)
          </text>

          {/* Right Panel: Water-Limited */}
          <rect
            x="188"
            y="16"
            width="156"
            height="168"
            rx="10"
            className="fill-amber-50/70 dark:fill-slate-800/70 stroke-[#CBD5E1] dark:stroke-slate-700"
          />
          <text x="266" y="34" textAnchor="middle" fontSize="11.5" fontWeight="800" className="fill-[#B45309] dark:fill-amber-300">
            Water-Limited
          </text>
          <text x="266" y="48" textAnchor="middle" fontSize="10.5" className="fill-slate-500 dark:fill-slate-400">
            Dry climate / summer
          </text>
          {/* Bars */}
          <rect x="216" y="114" width="32" height="34" rx="4" className="fill-[#2563EB] dark:fill-blue-400" />
          <text x="232" y="162" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-[#2563EB] dark:fill-blue-400">P</text>
          <rect x="280" y="64" width="32" height="84" rx="4" className="fill-[#D97706] dark:fill-amber-400" />
          <text x="296" y="162" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-[#B45309] dark:fill-amber-300">PET</text>
          {/* Cap line */}
          <line x1="206" y1="114" x2="324" y2="114" className="stroke-[#0D9488] dark:stroke-teal-300" strokeWidth="1.8" strokeDasharray="4 3" />
          <text x="266" y="177" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-[#0D9488] dark:fill-teal-300">
            ET ≈ P (capped by rain)
          </text>
        </g>
      );

    /* 9. PET VS AET SEASONAL */
    case 'et-pet-vs-aet':
      return (
        <g>
          {/* Axes */}
          <line x1="48" y1="22" x2="48" y2="156" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.5" />
          <line x1="48" y1="156" x2="338" y2="156" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.5" />

          <text
            x="18"
            y="90"
            textAnchor="middle"
            fontSize="11"
            fontWeight="600"
            transform="rotate(-90 18 90)"
            className="fill-slate-700 dark:fill-slate-300"
          >
            ET Rate
          </text>

          {/* Deficit Shaded Region between PET & AET in summer */}
          <path
            d="M 122 98 C 160 44 226 44 268 102 C 234 118 206 138 192 138 C 174 138 148 112 122 98 Z"
            className="fill-amber-300/35 dark:fill-amber-500/20"
          />

          {/* PET Bell Curve (dashed amber) */}
          <path
            d="M 60 132 C 110 116 146 38 194 38 C 242 38 278 116 328 132"
            fill="none"
            className="stroke-[#D97706] dark:stroke-amber-400"
            strokeWidth="2.8"
            strokeDasharray="6 4"
          />

          {/* AET Curve (solid teal — drops in dry summer!) */}
          <path
            d="M 60 132 C 88 122 108 98 126 96 C 148 94 166 138 194 138 C 222 138 242 110 264 106 C 284 104 304 124 328 132"
            fill="none"
            className="stroke-[#0D9488] dark:stroke-teal-300"
            strokeWidth="3"
          />

          {/* Labels */}
          <text x="194" y="28" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-[#B45309] dark:fill-amber-300">
            PET (Demand peaks in Summer)
          </text>
          <text x="194" y="92" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-[#92400E] dark:fill-amber-200">
            Dry-Soil Deficit
          </text>
          <text x="194" y="150" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-[#0D9488] dark:fill-teal-300">
            AET drops when soil dries!
          </text>

          {/* X ticks */}
          <text x="64" y="172" textAnchor="middle" fontSize="11" className="fill-slate-600 dark:fill-slate-400">Jan</text>
          <text x="128" y="172" textAnchor="middle" fontSize="11" className="fill-slate-600 dark:fill-slate-400">Apr</text>
          <text x="194" y="172" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">Jul</text>
          <text x="262" y="172" textAnchor="middle" fontSize="11" className="fill-slate-600 dark:fill-slate-400">Oct</text>
          <text x="326" y="172" textAnchor="middle" fontSize="11" className="fill-slate-600 dark:fill-slate-400">Dec</text>
        </g>
      );

    /* 10. HORTON INFILTRATION CURVE */
    case 'infiltration-curve':
      return (
        <g>
          {/* Axes */}
          <line x1="50" y1="22" x2="50" y2="156" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.6" />
          <line x1="50" y1="156" x2="340" y2="156" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.6" />

          <text
            x="18"
            y="90"
            textAnchor="middle"
            fontSize="11"
            fontWeight="600"
            transform="rotate(-90 18 90)"
            className="fill-slate-700 dark:fill-slate-300"
          >
            Rate (mm/h)
          </text>

          {/* Runoff Shaded Area (where i > f(t)) */}
          <path
            d="M 122 86 L 326 86 L 326 124 C 244 122 170 116 122 86 Z"
            className="fill-[#2563EB]/25 dark:fill-blue-400/25"
          />

          {/* Steady fc asymptote */}
          <line x1="50" y1="126" x2="334" y2="126" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="330" y="142" textAnchor="end" fontSize="11" fontWeight="600" className="fill-slate-600 dark:fill-slate-400">
            Steady f_c
          </text>

          {/* Rainfall Intensity Line i */}
          <line x1="50" y1="86" x2="334" y2="86" className="stroke-[#2563EB] dark:stroke-blue-400" strokeWidth="2.4" strokeDasharray="6 4" />
          <text x="278" y="78" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-[#2563EB] dark:fill-blue-400">
            Rainfall Intensity i
          </text>

          {/* Horton Decay Curve f(t) */}
          <path
            d="M 54 34 C 86 68 118 98 168 114 C 216 124 274 125 330 125"
            fill="none"
            className="stroke-[#0D9488] dark:stroke-teal-300"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <text x="90" y="42" fontSize="11.5" fontWeight="700" className="fill-[#0D9488] dark:fill-teal-300">
            f₀ (Dry soil)
          </text>

          {/* Ponding time marker */}
          <circle cx="122" cy="86" r="4.5" className="fill-[#0E7490] dark:fill-cyan-300" />
          <line x1="122" y1="86" x2="122" y2="156" className="stroke-[#0E7490]/60 dark:stroke-cyan-400/60" strokeDasharray="3 3" />
          <text x="122" y="171" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-[#0E7490] dark:fill-cyan-300">
            Ponding t_p
          </text>

          {/* Surface Runoff Label */}
          <text x="242" y="109" textAnchor="middle" fontSize="11.5" fontWeight="800" className="fill-[#1D4ED8] dark:fill-blue-300">
            Runoff (i − f)
          </text>

          <text x="250" y="188" textAnchor="middle" fontSize="11" className="fill-slate-600 dark:fill-slate-400">
            Time Since Rain Starts →
          </text>
        </g>
      );

    /* 11. SOIL TEXTURES (SAND / LOAM / CLAY) */
    case 'soil-textures':
      return (
        <g>
          {/* SAND */}
          <g transform="translate(16, 18)">
            <rect x="0" y="20" width="98" height="114" rx="8" className="fill-amber-50 dark:fill-slate-800/80 stroke-[#D97706]/60 dark:stroke-amber-500/50" strokeWidth="1.5" />
            <text x="49" y="12" textAnchor="middle" fontSize="12" fontWeight="800" className="fill-[#B45309] dark:fill-amber-300">
              Sand
            </text>
            {/* Large grains */}
            {[
              [22, 42], [50, 40], [76, 44],
              [34, 68], [66, 68],
              [22, 94], [52, 96], [78, 94],
              [36, 118], [68, 118],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="9.5" className="fill-[#F59E0B]/65 dark:fill-amber-500/50 stroke-[#B45309] dark:stroke-amber-400" strokeWidth="1" />
            ))}
            {/* Fast blue flow lines */}
            <path d="M 36 22 L 42 56 L 38 128" fill="none" className="stroke-[#2563EB] dark:stroke-blue-400" strokeWidth="2.4" markerEnd={`url(#${uid}-arr-blue)`} />
            <path d="M 64 22 L 58 66 L 62 128" fill="none" className="stroke-[#2563EB] dark:stroke-blue-400" strokeWidth="2.4" markerEnd={`url(#${uid}-arr-blue)`} />
            <text x="49" y="152" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">Fast Drainage</text>
            <text x="49" y="167" textAnchor="middle" fontSize="10.5" className="fill-slate-500 dark:fill-slate-400">Big pores</text>
          </g>

          {/* LOAM */}
          <g transform="translate(131, 18)">
            <rect x="0" y="20" width="98" height="114" rx="8" className="fill-emerald-50/70 dark:fill-slate-800/80 stroke-[#2F6F4E]/60 dark:stroke-emerald-500/50" strokeWidth="1.5" />
            <text x="49" y="12" textAnchor="middle" fontSize="12" fontWeight="800" className="fill-[#2F6F4E] dark:fill-emerald-300">
              Loam
            </text>
            {/* Mixed grains */}
            {[
              [22, 42, 7], [46, 40, 5], [70, 44, 7], [84, 58, 4],
              [18, 66, 5], [40, 68, 7], [64, 70, 5],
              [26, 94, 6], [52, 96, 7], [78, 92, 5],
              [20, 118, 5], [44, 118, 5], [68, 118, 7],
            ].map(([cx, cy, r], idx) => (
              <circle key={idx} cx={cx} cy={cy} r={r} className="fill-[#92400E]/55 dark:fill-amber-600/55 stroke-[#78350F] dark:stroke-amber-400" strokeWidth="0.9" />
            ))}
            <path d="M 50 22 Q 44 64 52 100 L 52 126" fill="none" className="stroke-[#0E7490] dark:stroke-cyan-400" strokeWidth="2.2" markerEnd={`url(#${uid}-arr-cyan)`} />
            <text x="49" y="152" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">Balanced Mix</text>
            <text x="49" y="167" textAnchor="middle" fontSize="10.5" className="fill-slate-500 dark:fill-slate-400">Flow + storage</text>
          </g>

          {/* CLAY */}
          <g transform="translate(246, 18)">
            {/* Ponded water on top */}
            <rect x="6" y="14" width="86" height="8" rx="3" className="fill-[#2563EB]/70 dark:fill-blue-400/70" />
            <rect x="0" y="20" width="98" height="114" rx="8" className="fill-stone-200/80 dark:fill-slate-800/80 stroke-slate-500/60 dark:stroke-slate-500" strokeWidth="1.5" />
            <text x="49" y="10" textAnchor="middle" fontSize="12" fontWeight="800" className="fill-slate-700 dark:fill-slate-200">
              Clay
            </text>
            {/* Tight flat clay platelets */}
            {[34, 48, 62, 76, 90, 104, 118].map((y, row) => (
              <g key={y}>
                <rect x={row % 2 === 0 ? 10 : 16} y={y} width="24" height="5" rx="2" className="fill-[#78716C] dark:fill-slate-500" />
                <rect x={row % 2 === 0 ? 38 : 44} y={y} width="24" height="5" rx="2" className="fill-[#78716C] dark:fill-slate-500" />
                <rect x={row % 2 === 0 ? 66 : 72} y={y} width="20" height="5" rx="2" className="fill-[#78716C] dark:fill-slate-500" />
              </g>
            ))}
            <path d="M 49 24 L 49 74" fill="none" className="stroke-[#2563EB] dark:stroke-blue-400" strokeWidth="1.8" strokeDasharray="3 3" markerEnd={`url(#${uid}-arr-blue)`} />
            <text x="49" y="152" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">Very Slow f</text>
            <text x="49" y="167" textAnchor="middle" fontSize="10.5" className="fill-slate-500 dark:fill-slate-400">Tiny micro-pores</text>
          </g>
        </g>
      );

    /* 12. RUNOFF MECHANISMS (HORTONIAN VS SATURATION-EXCESS) */
    case 'runoff-mechanisms':
      return (
        <g>
          {/* Left: Infiltration-Excess (Hortonian) */}
          <rect x="12" y="12" width="162" height="176" rx="10" className="fill-[#FAF8F2] dark:fill-slate-800/70 stroke-[#D6D1C2] dark:stroke-slate-700" />
          <text x="93" y="30" textAnchor="middle" fontSize="11.5" fontWeight="800" className="fill-[#B45309] dark:fill-amber-300">
            Infiltration-Excess
          </text>
          <text x="93" y="44" textAnchor="middle" fontSize="10.5" className="fill-slate-600 dark:fill-slate-400">
            Intense rain: i &gt; f
          </text>
          {/* Hillslope */}
          <path d="M 22 92 L 164 134 L 164 172 L 22 172 Z" className="fill-amber-200/70 dark:fill-amber-900/40 stroke-[#92400E] dark:stroke-amber-500" strokeWidth="1.5" />
          {/* Deep water table */}
          <path d="M 22 158 L 164 158 L 164 172 L 22 172 Z" className="fill-[#0E7490]/45 dark:fill-cyan-700/50" />
          {/* Heavy rain arrows */}
          <g className="stroke-[#2563EB] dark:stroke-blue-400" strokeWidth="2.2">
            <line x1="46" y1="54" x2="46" y2="88" />
            <line x1="76" y1="54" x2="76" y2="96" />
            <line x1="106" y1="54" x2="106" y2="104" />
          </g>
          {/* Overland sheet flow */}
          <path
            d="M 32 88 L 154 125"
            fill="none"
            className="stroke-[#0EA5E9] dark:stroke-cyan-300"
            strokeWidth="3.5"
            markerEnd={`url(#${uid}-arr-cyan)`}
          />
          <text x="93" y="148" textAnchor="middle" fontSize="10.5" fontWeight="600" className="fill-slate-700 dark:fill-slate-300">
            Soil below stays dry
          </text>

          {/* Right: Saturation-Excess (Dunne) */}
          <rect x="186" y="12" width="162" height="176" rx="10" className="fill-[#FAF8F2] dark:fill-slate-800/70 stroke-[#D6D1C2] dark:stroke-slate-700" />
          <text x="267" y="30" textAnchor="middle" fontSize="11.5" fontWeight="800" className="fill-[#0E7490] dark:fill-cyan-300">
            Saturation-Excess
          </text>
          <text x="267" y="44" textAnchor="middle" fontSize="10.5" className="fill-slate-600 dark:fill-slate-400">
            Soil full (water table up)
          </text>
          {/* Hillslope */}
          <path d="M 196 92 L 338 134 L 338 172 L 196 172 Z" className="fill-amber-200/70 dark:fill-amber-900/40 stroke-[#92400E] dark:stroke-amber-500" strokeWidth="1.5" />
          {/* High water table reaching surface on lower slope */}
          <path d="M 196 122 Q 252 118 282 118 L 338 134 L 338 172 L 196 172 Z" className="fill-[#0E7490]/85 dark:fill-cyan-800/80" />
          {/* Gentle rain */}
          <g className="stroke-[#60A5FA] dark:stroke-sky-300" strokeWidth="1.6" strokeDasharray="3 3">
            <line x1="252" y1="56" x2="252" y2="104" />
            <line x1="286" y1="56" x2="286" y2="114" />
            <line x1="314" y1="56" x2="314" y2="122" />
          </g>
          {/* Runoff from saturated valley */}
          <path
            d="M 274 114 L 334 131"
            fill="none"
            className="stroke-[#0EA5E9] dark:stroke-cyan-300"
            strokeWidth="3.5"
            markerEnd={`url(#${uid}-arr-cyan)`}
          />
          <text x="267" y="156" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-white dark:fill-cyan-50">
            Saturated Water Table
          </text>
        </g>
      );

    /* 13. STORM HYDROGRAPH ANATOMY */
    case 'storm-hydrograph':
      return (
        <g>
          {/* Axes */}
          <line x1="48" y1="20" x2="48" y2="162" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.6" />
          <line x1="48" y1="162" x2="342" y2="162" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.6" />
          <text x="18" y="96" textAnchor="middle" fontSize="11" fontWeight="600" transform="rotate(-90 18 96)" className="fill-slate-700 dark:fill-slate-300">
            Discharge Q
          </text>

          {/* Inverted Hyetograph (Rain Bars) top-left */}
          <rect x="64" y="20" width="12" height="16" rx="1.5" className="fill-[#60A5FA] dark:fill-sky-400" />
          <rect x="79" y="20" width="12" height="30" rx="1.5" className="fill-[#2563EB] dark:fill-blue-400" />
          <rect x="94" y="20" width="12" height="20" rx="1.5" className="fill-[#60A5FA] dark:fill-sky-400" />
          <text x="86" y="62" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-[#2563EB] dark:fill-blue-400">
            Storm Rain
          </text>

          {/* Baseflow shaded area */}
          <path
            d="M 50 144 Q 160 140 264 134 L 336 138 L 336 161 L 50 161 Z"
            className="fill-slate-300/60 dark:fill-slate-700/70"
          />

          {/* Quickflow shaded area */}
          <path
            d="M 86 142 C 118 134 136 62 162 62 C 194 62 216 122 300 136 L 264 134 Q 160 140 86 142 Z"
            className="fill-[#0EA5E9]/25 dark:fill-cyan-400/20"
          />

          {/* Hydrograph curve */}
          <path
            d="M 50 144 L 86 142 C 118 134 136 62 162 62 C 194 62 216 122 300 136 L 336 138"
            fill="none"
            className="stroke-[#0E7490] dark:stroke-cyan-400"
            strokeWidth="3"
          />

          {/* Baseflow separation dashed line */}
          <path
            d="M 86 142 Q 175 138 296 136"
            fill="none"
            className="stroke-slate-600 dark:stroke-slate-400"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />

          {/* Lag time arrow */}
          <line x1="85" y1="50" x2="85" y2="86" className="stroke-slate-400 dark:stroke-slate-500" strokeDasharray="2 2" />
          <line x1="162" y1="50" x2="162" y2="62" className="stroke-slate-400 dark:stroke-slate-500" strokeDasharray="2 2" />
          <line
            x1="89"
            y1="52"
            x2="156"
            y2="52"
            className="stroke-[#B45309] dark:stroke-amber-400"
            strokeWidth="1.8"
            markerEnd={`url(#${uid}-arr-amber)`}
          />
          <text x="124" y="45" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-[#B45309] dark:fill-amber-300">
            Lag Time
          </text>

          {/* Peak dot & labels */}
          <circle cx="162" cy="62" r="4.5" className="fill-[#0E7490] dark:fill-cyan-300" />
          <text x="184" y="54" fontSize="11" fontWeight="800" className="fill-[#0E7490] dark:fill-cyan-300">
            Peak Q_p
          </text>
          <text x="108" y="106" textAnchor="end" fontSize="10.5" fontWeight="600" className="fill-slate-700 dark:fill-slate-300">
            Rising
          </text>
          <text x="236" y="96" fontSize="10.5" fontWeight="600" className="fill-slate-700 dark:fill-slate-300">
            Recession Limb
          </text>
          <text x="174" y="122" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-[#0E7490] dark:fill-cyan-300">
            Quickflow
          </text>
          <text x="196" y="155" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">
            Baseflow
          </text>
          <text x="195" y="182" textAnchor="middle" fontSize="11" fontWeight="600" className="fill-slate-600 dark:fill-slate-400">
            Time →
          </text>
        </g>
      );

    /* 14. UNIT HYDROGRAPH (LINEARITY & SUPERPOSITION) */
    case 'unit-hydrograph':
      return (
        <g>
          {/* Left Panel: Scaling / Linearity */}
          <text x="92" y="22" textAnchor="middle" fontSize="11.5" fontWeight="800" className="fill-[#0E7490] dark:fill-cyan-300">
            1. Linearity (2× Rain)
          </text>
          <line x1="22" y1="152" x2="168" y2="152" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.4" />
          <line x1="22" y1="34" x2="22" y2="152" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.4" />
          {/* 1 cm UH */}
          <path
            d="M 28 150 C 46 148 56 108 72 108 C 90 108 106 146 154 150"
            fill="none"
            className="stroke-slate-500 dark:stroke-slate-400"
            strokeWidth="2.2"
            strokeDasharray="4 3"
          />
          <text x="128" y="132" fontSize="10.5" fontWeight="600" className="fill-slate-600 dark:fill-slate-400">1× UH</text>
          {/* 2 cm UH = double peak, same base */}
          <path
            d="M 28 150 C 46 146 56 64 72 64 C 90 64 106 142 154 150"
            fill="none"
            className="stroke-[#0E7490] dark:stroke-cyan-400"
            strokeWidth="3"
          />
          <text x="108" y="64" fontSize="11" fontWeight="700" className="fill-[#0E7490] dark:fill-cyan-300">2× Peak</text>
          <text x="95" y="170" textAnchor="middle" fontSize="10.5" className="fill-slate-500 dark:fill-slate-400">Same base duration</text>

          {/* Right Panel: Superposition */}
          <text x="268" y="22" textAnchor="middle" fontSize="11.5" fontWeight="800" className="fill-[#2F6F4E] dark:fill-emerald-300">
            2. Superposition (Add)
          </text>
          <line x1="194" y1="152" x2="346" y2="152" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.4" />
          <line x1="194" y1="34" x2="194" y2="152" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.4" />
          {/* Storm 1 */}
          <path
            d="M 200 150 C 214 148 222 108 236 108 C 252 108 266 146 302 150"
            fill="none"
            className="stroke-[#2563EB] dark:stroke-blue-400"
            strokeWidth="1.8"
            strokeDasharray="4 3"
          />
          {/* Storm 2 (shifted) */}
          <path
            d="M 232 150 C 246 148 254 108 268 108 C 284 108 298 146 334 150"
            fill="none"
            className="stroke-[#D97706] dark:stroke-amber-400"
            strokeWidth="1.8"
            strokeDasharray="4 3"
          />
          {/* Combined Sum */}
          <path
            d="M 200 150 C 214 148 222 108 236 104 C 248 98 258 76 270 80 C 288 86 302 142 336 150"
            fill="none"
            className="stroke-[#2F6F4E] dark:stroke-emerald-400"
            strokeWidth="3"
          />
          <text x="278" y="66" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-[#2F6F4E] dark:fill-emerald-300">
            Sum = S1 + S2
          </text>
          <text x="270" y="170" textAnchor="middle" fontSize="10.5" className="fill-slate-500 dark:fill-slate-400">Back-to-back storms add</text>
        </g>
      );

    /* 15. URBAN VS FOREST HYDROGRAPH */
    case 'urban-vs-forest-hydrograph':
      return (
        <g>
          {/* Axes */}
          <line x1="48" y1="22" x2="48" y2="156" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.6" />
          <line x1="48" y1="156" x2="340" y2="156" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.6" />
          <text x="18" y="90" textAnchor="middle" fontSize="11" fontWeight="600" transform="rotate(-90 18 90)" className="fill-slate-700 dark:fill-slate-300">
            Discharge Q
          </text>

          {/* Urban Flashy Hydrograph */}
          <path
            d="M 54 148 C 76 146 92 42 114 42 C 136 42 152 134 214 148 L 330 150"
            className="fill-rose-500/15 dark:fill-rose-400/15 stroke-[#DC2626] dark:stroke-rose-400"
            strokeWidth="3"
          />

          {/* Forest Sponge Hydrograph */}
          <path
            d="M 54 148 C 96 146 132 104 176 104 C 222 104 264 132 330 144"
            className="fill-[#2F6F4E]/15 dark:fill-emerald-400/15 stroke-[#2F6F4E] dark:stroke-emerald-400"
            strokeWidth="3"
          />

          {/* Annotations */}
          <circle cx="114" cy="42" r="4.5" className="fill-[#DC2626] dark:fill-rose-400" />
          <text x="128" y="38" fontSize="11.5" fontWeight="800" className="fill-[#DC2626] dark:fill-rose-300">
            Urban (Concrete)
          </text>
          <text x="128" y="53" fontSize="10.5" className="fill-slate-600 dark:fill-slate-400">
            Short lag, high flashy peak
          </text>

          <circle cx="176" cy="104" r="4.5" className="fill-[#2F6F4E] dark:fill-emerald-400" />
          <text x="202" y="96" fontSize="11.5" fontWeight="800" className="fill-[#2F6F4E] dark:fill-emerald-300">
            Forest (Sponge)
          </text>
          <text x="202" y="111" fontSize="10.5" className="fill-slate-600 dark:fill-slate-400">
            Delayed, gentler, longer flow
          </text>

          <text x="195" y="178" textAnchor="middle" fontSize="11" fontWeight="600" className="fill-slate-600 dark:fill-slate-400">
            Time After Same Storm →
          </text>
        </g>
      );

    /* 16. BUDYKO CURVE */
    case 'budyko-curve':
      return (
        <g>
          {/* Axes */}
          <line x1="56" y1="22" x2="56" y2="156" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="1.6" />
          <line x1="56" y1="156" x2="338" y2="156" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="1.6" />

          {/* Y-axis Title */}
          <text x="19" y="92" textAnchor="middle" fontSize="11.5" fontWeight="700" transform="rotate(-90 19 92)" className="fill-slate-700 dark:fill-slate-200">
            ET / P
          </text>

          {/* 1.0 Tick on Y-axis */}
          <text x="48" y="64" textAnchor="end" fontSize="11" fontWeight="700" className="fill-slate-700 dark:fill-slate-300">1.0</text>
          <text x="48" y="159" textAnchor="end" fontSize="11" className="fill-slate-500 dark:fill-slate-400">0</text>

          {/* Energy Limit (45 deg line from (56,156) to (152,60)) */}
          <line x1="56" y1="156" x2="152" y2="60" className="stroke-[#D97706] dark:stroke-amber-400" strokeWidth="2" strokeDasharray="5 4" />
          <text x="64" y="42" fontSize="10.5" fontWeight="700" className="fill-[#B45309] dark:fill-amber-300">
            Energy Limit
          </text>
          <text x="64" y="55" fontSize="10" className="fill-slate-500 dark:fill-slate-400">
            (ET = PET)
          </text>

          {/* Water Limit (horizontal line y = 60 from x = 152 to 332) */}
          <line x1="152" y1="60" x2="332" y2="60" className="stroke-[#2563EB] dark:stroke-blue-400" strokeWidth="2" strokeDasharray="5 4" />
          <text x="248" y="48" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-[#2563EB] dark:fill-blue-400">
            Water Limit (ET = P)
          </text>

          {/* Vertical tick at Aridity = 1 */}
          <line x1="152" y1="60" x2="152" y2="156" className="stroke-slate-300 dark:stroke-slate-700" strokeDasharray="3 3" />
          <text x="152" y="170" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-700 dark:fill-slate-300">1.0</text>

          {/* Budyko Curve */}
          <path
            d="M 56 156 C 98 118 134 90 174 78 C 222 65 276 63 330 62"
            fill="none"
            className="stroke-[#2F6F4E] dark:stroke-emerald-400"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Runoff Q/P vertical bracket at x = 194 */}
          <line x1="194" y1="62" x2="194" y2="73" className="stroke-[#0E7490] dark:stroke-cyan-300" strokeWidth="2.5" />
          <text x="208" y="88" fontSize="10.5" fontWeight="700" className="fill-[#0E7490] dark:fill-cyan-300">
            Q/P = Runoff
          </text>

          {/* Budyko Label */}
          <text x="242" y="114" textAnchor="middle" fontSize="11.5" fontWeight="800" className="fill-[#2F6F4E] dark:fill-emerald-300">
            Budyko Curve
          </text>

          {/* X-axis labels */}
          <text x="98" y="170" textAnchor="middle" fontSize="10.5" className="fill-[#0E7490] dark:fill-cyan-400">← Humid</text>
          <text x="256" y="170" textAnchor="middle" fontSize="10.5" className="fill-[#B45309] dark:fill-amber-400">Arid →</text>
          <text x="196" y="189" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">
            Aridity Index (PET / P)
          </text>
        </g>
      );

    /* 17. BUDYKO SHIFTS (CLIMATE VS LAND USE) */
    case 'budyko-shifts':
      return (
        <g>
          {/* Axes */}
          <line x1="54" y1="22" x2="54" y2="156" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="1.6" />
          <line x1="54" y1="156" x2="338" y2="156" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="1.6" />
          <text x="18" y="92" textAnchor="middle" fontSize="11.5" fontWeight="700" transform="rotate(-90 18 92)" className="fill-slate-700 dark:fill-slate-200">
            ET / P
          </text>

          {/* Limits */}
          <line x1="54" y1="156" x2="146" y2="58" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.4" strokeDasharray="4 4" />
          <line x1="146" y1="58" x2="332" y2="58" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.4" strokeDasharray="4 4" />

          {/* Reference Budyko Curve */}
          <path
            d="M 54 156 C 98 116 134 88 176 76 C 224 63 278 61 330 60"
            fill="none"
            className="stroke-[#2F6F4E]/70 dark:stroke-emerald-400/70"
            strokeWidth="2.5"
          />

          {/* Starting Point A */}
          <circle cx="152" cy="85" r="6" className="fill-slate-800 dark:fill-white" />
          <text x="138" y="79" textAnchor="end" fontSize="12" fontWeight="800" className="fill-slate-800 dark:fill-white">
            A
          </text>

          {/* Climate Drying Shift A -> B (along curve right) */}
          <path
            d="M 160 82 Q 204 68 242 66"
            fill="none"
            className="stroke-[#D97706] dark:stroke-amber-400"
            strokeWidth="2.8"
            markerEnd={`url(#${uid}-arr-amber)`}
          />
          <circle cx="250" cy="65" r="5" className="fill-[#D97706] dark:fill-amber-400" />
          <text x="252" y="42" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-[#B45309] dark:fill-amber-300">
            B: Warmer / Drier
          </text>
          <text x="252" y="54" textAnchor="middle" fontSize="10" className="fill-slate-500 dark:fill-slate-400">
            (Slides along curve)
          </text>

          {/* Deforestation / Land-Use Shift A -> C (downward below curve) */}
          <line
            x1="152"
            y1="93"
            x2="152"
            y2="128"
            className="stroke-[#0E7490] dark:stroke-cyan-400"
            strokeWidth="2.8"
            markerEnd={`url(#${uid}-arr-cyan)`}
          />
          <circle cx="152" cy="136" r="5" className="fill-[#0E7490] dark:fill-cyan-400" />
          <text x="242" y="132" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-[#0E7490] dark:fill-cyan-300">
            C: Deforestation / Urban
          </text>
          <text x="242" y="145" textAnchor="middle" fontSize="10" className="fill-slate-500 dark:fill-slate-400">
            (Less ET → More Runoff Q/P)
          </text>

          <text x="196" y="182" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">
            Aridity Index (PET / P)
          </text>
        </g>
      );

    /* 18. SPATIAL ELEVATION & OROGRAPHIC RAIN */
    case 'spatial-elevation-rain':
      return (
        <g>
          {/* Mountain Transect */}
          <path
            d="M 14 160 L 82 146 L 166 64 Q 180 52 194 66 L 274 146 L 346 156 L 346 170 L 14 170 Z"
            className="fill-[#2F6F4E]/25 dark:fill-emerald-900/40 stroke-[#2F6F4E] dark:stroke-emerald-400"
            strokeWidth="2"
          />

          {/* Moist Windward Air Rising */}
          <path
            d="M 22 126 Q 74 114 128 74"
            fill="none"
            className="stroke-[#2563EB] dark:stroke-blue-400"
            strokeWidth="2.6"
            markerEnd={`url(#${uid}-arr-blue)`}
          />
          <text x="58" y="106" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-[#2563EB] dark:fill-blue-400">
            Moist Air
          </text>

          {/* Heavy Windward Cloud & Rain */}
          <path
            d="M 118 52 C 108 52 102 45 105 38 C 108 31 116 28 123 30 C 128 22 140 20 148 25 C 156 22 166 28 168 36 C 175 38 178 46 173 52 Z"
            className="fill-[#3B82F6] dark:fill-sky-400 stroke-[#1D4ED8] dark:stroke-sky-200"
            strokeWidth="1.2"
          />
          <g className="stroke-[#2563EB] dark:stroke-sky-300" strokeWidth="2" strokeLinecap="round">
            <line x1="118" y1="58" x2="114" y2="74" />
            <line x1="132" y1="58" x2="128" y2="78" />
            <line x1="146" y1="58" x2="142" y2="74" />
            <line x1="160" y1="58" x2="156" y2="68" />
          </g>
          <text x="140" y="18" textAnchor="middle" fontSize="11" fontWeight="800" className="fill-[#2563EB] dark:fill-blue-300">
            High P (Orographic)
          </text>

          {/* Dry Leeward Descent (Rain Shadow) */}
          <path
            d="M 218 68 Q 268 88 314 114"
            fill="none"
            className="stroke-[#D97706] dark:stroke-amber-400"
            strokeWidth="2.4"
            strokeDasharray="5 3"
            markerEnd={`url(#${uid}-arr-amber)`}
          />
          <text x="282" y="72" textAnchor="middle" fontSize="11" fontWeight="800" className="fill-[#B45309] dark:fill-amber-300">
            Rain Shadow
          </text>
          <text x="282" y="86" textAnchor="middle" fontSize="10.5" className="fill-slate-600 dark:fill-slate-400">
            Dry air (Low P)
          </text>

          {/* Two Rain Gauges showing contrast */}
          <g transform="translate(132, 86)">
            <rect x="0" y="0" width="10" height="18" rx="1.5" className="fill-white dark:fill-slate-900 stroke-[#2563EB] dark:stroke-blue-400" strokeWidth="1.4" />
            <rect x="1.5" y="4" width="7" height="12.5" className="fill-[#2563EB] dark:fill-blue-400" />
          </g>
          <g transform="translate(296, 132)">
            <rect x="0" y="0" width="10" height="18" rx="1.5" className="fill-white dark:fill-slate-900 stroke-[#B45309] dark:stroke-amber-400" strokeWidth="1.4" />
            <rect x="1.5" y="13" width="7" height="3.5" className="fill-[#60A5FA] dark:fill-sky-400" />
          </g>

          <text x="180" y="190" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">
            Elevation &amp; aspect vary → 1 gauge ≠ basin average
          </text>
        </g>
      );

    /* 19. PANDAS TIME SERIES */
    case 'pandas-timeseries':
      return (
        <g>
          {/* Top Raw Daily Signal Card */}
          <rect x="18" y="14" width="324" height="58" rx="8" className="fill-white dark:fill-slate-800/80 stroke-[#D6D1C2] dark:stroke-slate-700" />
          <text x="28" y="30" fontSize="10.5" fontWeight="700" className="fill-slate-600 dark:fill-slate-300">
            Daily Raw Series (Noisy)
          </text>
          <polyline
            points="30,62 46,58 58,32 70,60 88,56 102,42 114,61 134,58 148,26 160,56 180,60 198,48 214,61 236,54 252,36 266,60 288,58 308,40 326,61"
            fill="none"
            className="stroke-[#0E7490] dark:stroke-cyan-400"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Pandas Transformation Pill */}
          <line x1="180" y1="72" x2="180" y2="112" className="stroke-[#2F6F4E] dark:stroke-emerald-400" strokeWidth="2.4" markerEnd={`url(#${uid}-arr-green)`} />
          <rect x="18" y="79" width="324" height="24" rx="12" className="fill-slate-900 dark:fill-slate-950 stroke-[#2F6F4E] dark:stroke-emerald-500" strokeWidth="1.4" />
          <text x="180" y="94.5" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="monospace" className="fill-emerald-300">
            df.resample(&apos;YE&apos;).sum()  |  .rolling(7).mean()
          </text>

          {/* Bottom Resampled / Smoothed Card */}
          <rect x="18" y="116" width="324" height="74" rx="8" className="fill-white dark:fill-slate-800/80 stroke-[#D6D1C2] dark:stroke-slate-700" />
          <text x="28" y="131" fontSize="10.5" fontWeight="700" className="fill-[#2F6F4E] dark:fill-emerald-300">
            Annual Totals &amp; Smooth Trend
          </text>
          {/* Annual summary bars */}
          {[
            { x: 44, h: 26, yr: 'Y1' },
            { x: 108, h: 34, yr: 'Y2' },
            { x: 172, h: 20, yr: 'Y3' },
            { x: 236, h: 31, yr: 'Y4' },
            { x: 294, h: 24, yr: 'Y5' },
          ].map((b) => (
            <g key={b.yr}>
              <rect
                x={b.x}
                y={170 - b.h}
                width="28"
                height={b.h}
                rx="3"
                className="fill-[#2563EB]/75 dark:fill-blue-400/75"
              />
              <text x={b.x + 14} y="183" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-slate-600 dark:fill-slate-400">
                {b.yr}
              </text>
            </g>
          ))}
          {/* Smooth rolling line overlay */}
          <path
            d="M 38 156 Q 112 138 184 154 T 320 146"
            fill="none"
            className="stroke-[#D97706] dark:stroke-amber-400"
            strokeWidth="2.5"
          />
        </g>
      );

    /* 20. PANDAS EXCEEDANCE & RANKING */
    case 'pandas-exceedance':
      return (
        <g>
          {/* Left: Ranked Annual Maxima */}
          <rect x="10" y="16" width="132" height="164" rx="8" className="fill-white dark:fill-slate-800/80 stroke-[#D6D1C2] dark:stroke-slate-700" />
          <text x="76" y="34" textAnchor="middle" fontSize="11" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
            1. Sort Descending
          </text>
          {[
            { rank: '#1', w: 72, val: 'Max', color: 'fill-[#DC2626] dark:fill-rose-400' },
            { rank: '#2', w: 58, val: '', color: 'fill-[#2563EB] dark:fill-blue-400' },
            { rank: '#3', w: 46, val: '', color: 'fill-[#0E7490] dark:fill-cyan-400' },
            { rank: '#4', w: 36, val: '', color: 'fill-[#0D9488] dark:fill-teal-400' },
            { rank: '#n', w: 24, val: 'Min', color: 'fill-slate-400 dark:fill-slate-500' },
          ].map((row, idx) => (
            <g key={row.rank} transform={`translate(18, ${46 + idx * 24})`}>
              <text x="0" y="13" fontSize="10.5" fontWeight="700" className="fill-slate-700 dark:fill-slate-300">
                {row.rank}
              </text>
              <rect x="20" y="2" width={row.w} height="14" rx="3" className={row.color} />
              {row.val && (
                <text x={24 + row.w} y="13" fontSize="9.5" fontWeight="700" className="fill-slate-600 dark:fill-slate-300">
                  {row.val}
                </text>
              )}
            </g>
          ))}

          {/* Arrow between panels */}
          <line x1="147" y1="98" x2="191" y2="98" className="stroke-[#0E7490] dark:stroke-cyan-400" strokeWidth="2.4" markerEnd={`url(#${uid}-arr-cyan)`} />
          <text x="170" y="85" textAnchor="middle" fontSize="9.5" fontWeight="700" className="fill-[#0E7490] dark:fill-cyan-300">
            T=(n+1)/r
          </text>

          {/* Right: Empirical Return Period Plot */}
          <rect x="198" y="16" width="152" height="164" rx="8" className="fill-white dark:fill-slate-800/80 stroke-[#D6D1C2] dark:stroke-slate-700" />
          <text x="274" y="34" textAnchor="middle" fontSize="11" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
            2. Plot vs Return T
          </text>
          <line x1="218" y1="46" x2="218" y2="148" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.4" />
          <line x1="218" y1="148" x2="338" y2="148" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.4" />
          <path d="M 228 134 C 254 112 284 84 328 62" fill="none" className="stroke-[#0E7490] dark:stroke-cyan-400" strokeWidth="2" strokeDasharray="3 3" />
          {/* Plotted rank dots */}
          <circle cx="232" cy="130" r="3.5" className="fill-slate-400 dark:fill-slate-400" />
          <circle cx="252" cy="114" r="3.5" className="fill-[#0D9488] dark:fill-teal-400" />
          <circle cx="276" cy="96" r="3.8" className="fill-[#0E7490] dark:fill-cyan-400" />
          <circle cx="300" cy="78" r="4" className="fill-[#2563EB] dark:fill-blue-400" />
          <circle cx="326" cy="62" r="5" className="fill-[#DC2626] dark:fill-rose-400" />
          <text x="342" y="53" textAnchor="end" fontSize="10.5" fontWeight="800" className="fill-[#DC2626] dark:fill-rose-300">
            #1 (Rarest)
          </text>
          <text x="278" y="166" textAnchor="middle" fontSize="10.5" fontWeight="600" className="fill-slate-600 dark:fill-slate-400">
            Return Period T →
          </text>
        </g>
      );

    default: {
      const _exhaustiveCheck: never = diagramId;
      return _exhaustiveCheck;
    }
  }
}

export const HydroDiagram: React.FC<HydroDiagramProps> = ({
  diagramId,
  className = '',
  compact = false,
}) => {
  const uid = useId().replace(/:/g, '');
  const label = DIAGRAM_LABELS[diagramId];

  return (
    <figure
      className={`rounded-xl border border-[#E2DFD3] dark:border-slate-700/80 bg-[#FAF8F2] dark:bg-slate-900/90 overflow-hidden ${
        compact ? 'p-1.5' : 'p-2.5'
      } ${className}`}
    >
      <svg
        viewBox="0 0 360 200"
        role="img"
        aria-label={label}
        className="w-full h-auto block select-none"
      >
        <defs>
          <marker
            id={`${uid}-arr-blue`}
            viewBox="0 0 8 8"
            refX="6"
            refY="4"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto-start-reverse"
          >
            <path d="M 1 1 L 7 4 L 1 7 z" className="fill-[#2563EB] dark:fill-blue-400" />
          </marker>
          <marker
            id={`${uid}-arr-teal`}
            viewBox="0 0 8 8"
            refX="6"
            refY="4"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto-start-reverse"
          >
            <path d="M 1 1 L 7 4 L 1 7 z" className="fill-[#0D9488] dark:fill-teal-300" />
          </marker>
          <marker
            id={`${uid}-arr-cyan`}
            viewBox="0 0 8 8"
            refX="6"
            refY="4"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto-start-reverse"
          >
            <path d="M 1 1 L 7 4 L 1 7 z" className="fill-[#0E7490] dark:fill-cyan-400" />
          </marker>
          <marker
            id={`${uid}-arr-amber`}
            viewBox="0 0 8 8"
            refX="6"
            refY="4"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto-start-reverse"
          >
            <path d="M 1 1 L 7 4 L 1 7 z" className="fill-[#B45309] dark:fill-amber-400" />
          </marker>
          <marker
            id={`${uid}-arr-green`}
            viewBox="0 0 8 8"
            refX="6"
            refY="4"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto-start-reverse"
          >
            <path d="M 1 1 L 7 4 L 1 7 z" className="fill-[#2F6F4E] dark:fill-emerald-400" />
          </marker>
          <marker
            id={`${uid}-arr-slate`}
            viewBox="0 0 8 8"
            refX="6"
            refY="4"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto-start-reverse"
          >
            <path d="M 1 1 L 7 4 L 1 7 z" className="fill-slate-400 dark:fill-slate-500" />
          </marker>
        </defs>

        {renderDiagramContent(diagramId, uid)}
      </svg>
    </figure>
  );
};

export default HydroDiagram;
