import type { GlossaryEntry } from '../types/course';

const COURSE_URL = 'https://yairmau.com/surface-hydrology/';

export const glossary4to6: GlossaryEntry[] = [
  {
    id: 'g4-infiltration-capacity',
    term: 'Infiltration Capacity (Horton Curve)',
    moduleId: 'm4',
    category: 'Graph & Model',
    summary:
      'The maximum rate at which a soil surface can absorb rainwater at a given moment during a storm.',
    intuition:
      'Think of a dry sponge under a faucet: at first capillary suction and gravity pull water in fast (f₀), then as upper pores fill, the soaking speed eases down to a steady gravity-driven floor (f_c).',
    diagramId: 'infiltration-curve',
    formula: 'f(t): f₀ → f_c',
    sourceUrl: COURSE_URL,
  },
  {
    id: 'g4-soil-texture',
    term: 'Soil Texture & Pore Connectivity',
    moduleId: 'm4',
    category: 'Core Concept',
    summary:
      'The mix of sand, silt, and clay particles that sets pore size, drainage speed, and water-holding ability.',
    intuition:
      'Sand has wide highways (fast infiltration, low storage); clay has microscopic mazes (slow infiltration, high retention); loam blends both for happy roots.',
    diagramId: 'soil-textures',
    sourceUrl: COURSE_URL,
  },
  {
    id: 'g4-runoff-mechanisms',
    term: 'Infiltration- vs. Saturation-Excess Runoff',
    moduleId: 'm4',
    category: 'Core Concept',
    summary:
      'The two physical ways overland flow starts: rain outpacing the surface (Hortonian) or an already-full soil bucket overflowing (Dunne).',
    intuition:
      'Hortonian runoff happens in fierce storms on dry crusted soil or asphalt (i > f). Saturation-excess runoff happens even in light drizzle when groundwater already fills the soil to the brim.',
    diagramId: 'runoff-mechanisms',
    formula: 'i > f(t)  →  Runoff',
    sourceUrl: COURSE_URL,
  },
  {
    id: 'g5-storm-hydrograph',
    term: 'Storm Hydrograph & Lag Time',
    moduleId: 'm5',
    category: 'Graph & Model',
    summary:
      'A graph of river discharge Q over time showing a watershed’s wave-like response to a rainstorm.',
    intuition:
      'It is the river’s heartbeat: steep rising limb, peak discharge crest, and slow recession tail. Lag time is the delay between the storm’s center and the river’s peak.',
    diagramId: 'storm-hydrograph',
    sourceUrl: COURSE_URL,
  },
  {
    id: 'g5-baseflow-quickflow',
    term: 'Baseflow vs. Quickflow',
    moduleId: 'm5',
    category: 'Balance Idea',
    summary:
      'Total streamflow splits into slow groundwater seepage (baseflow) and fast storm-triggered runoff (quickflow).',
    intuition:
      'Baseflow is the quiet background hum keeping rivers alive between storms; quickflow is the temporary storm wave riding on top of it.',
    diagramId: 'storm-hydrograph',
    formula: 'Q_total = Q_base + Q_quick',
    sourceUrl: COURSE_URL,
  },
  {
    id: 'g5-urban-flashiness',
    term: 'Flashiness (Urban vs. Forest Basins)',
    moduleId: 'm5',
    category: 'Graph & Model',
    summary:
      'How rapidly and sharply a river’s discharge spikes and drops following rainfall.',
    intuition:
      'Forests act like thick sponges that delay and flatten flood waves; paved cities act like smooth gutters that fire tall, sudden flood spikes downstream.',
    diagramId: 'urban-vs-forest-hydrograph',
    sourceUrl: COURSE_URL,
  },
  {
    id: 'g5-unit-hydrograph',
    term: 'Unit Hydrograph & Superposition',
    moduleId: 'm5',
    category: 'Graph & Model',
    summary:
      'A watershed’s signature quickflow wave produced by 1 unit of effective rainfall over a set duration.',
    intuition:
      'Treat the basin like a linear echo: double the effective rain doubles the wave height (proportionality), and back-to-back rain bursts shift and stack vertically (superposition).',
    diagramId: 'unit-hydrograph',
    formula: 'Q(t) = Σ P_eff · UH(t)',
    sourceUrl: COURSE_URL,
  },
  {
    id: 'g5-pandas-rolling',
    term: 'Rolling Mean & Peak Detection (Pandas)',
    moduleId: 'm5',
    category: 'Python & Data',
    summary:
      'Using Pandas time-series methods to smooth noisy daily flow records and pinpoint extreme flood crests.',
    intuition:
      ".rolling('7D').mean() irons out choppy storm spikes to reveal seasonal rhythm, while .max() and .idxmax() instantly report the biggest flood and when it struck.",
    diagramId: 'pandas-timeseries',
    formula: "df['Q'].rolling('7D').mean()",
    sourceUrl: COURSE_URL,
  },
  {
    id: 'g6-budyko-curve',
    term: 'The Budyko Curve',
    moduleId: 'm6',
    category: 'Balance Idea',
    summary:
      'A universal long-term relationship predicting how a catchment partitions rainfall into evapotranspiration (ET/P) vs. streamflow (Q/P) based on climate aridity (PET/P).',
    intuition:
      'All natural basins live beneath two hard physical ceilings: you cannot evaporate more than your sunlight allows (Energy Limit) or more than the rain you receive (Water Limit).',
    diagramId: 'budyko-curve',
    formula: 'ET / P  vs.  PET / P',
    sourceUrl: COURSE_URL,
  },
  {
    id: 'g6-aridity-index',
    term: 'Aridity Index & Runoff Ratio',
    moduleId: 'm6',
    category: 'Balance Idea',
    summary:
      'Dimensionless ratios comparing atmospheric water demand to rainfall supply (PET/P) and streamflow output to rainfall (Q/P).',
    intuition:
      'PET/P < 1 means humid and energy-limited; PET/P > 1 means dry and water-limited. Over decades (ΔS ≈ 0), whatever fraction of rain does not evaporate becomes river flow: Q/P = 1 − ET/P.',
    diagramId: 'budyko-shifts',
    formula: 'Φ = PET / P,   Q / P = 1 − ET / P',
    sourceUrl: COURSE_URL,
  },
  {
    id: 'g6-pandas-budyko',
    term: 'Catchment Ratios in Pandas',
    moduleId: 'm6',
    category: 'Python & Data',
    summary:
      'Vectorized column arithmetic in Pandas to compute Budyko indices and filter humid vs. arid basins across large hydrological tables.',
    intuition:
      "Because long-term ET ≈ P − Q, one clean Pandas line—(df['P'] - df['Q']) / df['P']—places hundreds of gauged watersheds onto the Budyko curve at once.",
    diagramId: 'budyko-shifts',
    formula: "(df['P'] - df['Q']) / df['P']",
    sourceUrl: COURSE_URL,
  },
  {
    id: 'g6-orographic-spatial',
    term: 'Orographic Rain & Spatial Variability',
    moduleId: 'm6',
    category: 'Core Concept',
    summary:
      'How topography creates heavy rainfall on windward mountain slopes, dry rain shadows downwind, and patchy runoff across a basin.',
    intuition:
      'One valley rain gauge can severely undercount mountain rain. Area-weighting methods like Thiessen polygons, elevation maps, and radar capture the true 3D watershed picture.',
    diagramId: 'spatial-elevation-rain',
    sourceUrl: COURSE_URL,
  },
];
