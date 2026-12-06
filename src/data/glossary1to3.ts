import type { GlossaryEntry } from '../types/course';

const COURSE_URL = 'https://yairmau.com/surface-hydrology/';

export const glossary1to3: GlossaryEntry[] = [
  {
    id: 'flux-vs-storage',
    term: 'Flux vs. Storage',
    moduleId: 'm1',
    category: 'Core Concept',
    summary:
      'Storage is the amount of water held in a reservoir at one moment; flux is the rate of water moving in or out per unit time.',
    intuition:
      'Picture a bathtub: the water sitting inside is storage (m³ or mm), while the faucet pouring in and drain pulling out are fluxes (m³/s or mm/day).',
    diagramId: 'storage-vs-flux',
    sourceUrl: COURSE_URL,
  },
  {
    id: 'residence-time',
    term: 'Residence Time (τ)',
    moduleId: 'm1',
    category: 'Balance Idea',
    summary:
      'The average time a water molecule spends inside a reservoir before exiting.',
    intuition:
      'Divide how full the tank is (S) by how fast it drains (Q). Tiny atmospheric storage + massive rainfall flux = ~9 days; deep aquifers = centuries.',
    diagramId: 'water-budget-box',
    formula: 'τ = S / Q',
    sourceUrl: COURSE_URL,
  },
  {
    id: 'watershed-divide',
    term: 'Watershed & Divide',
    moduleId: 'm1',
    category: 'Core Concept',
    summary:
      'A watershed (catchment) is the land area draining to one river outlet; the divide is the ridgeline forming its outer boundary.',
    intuition:
      'Think of a topographic funnel: ridges split raindrops into neighboring basins, and valleys gather every inside drop toward one shared exit.',
    diagramId: 'watershed-delineation',
    sourceUrl: COURSE_URL,
  },
  {
    id: 'water-balance',
    term: 'Catchment Water Balance',
    moduleId: 'm1',
    category: 'Balance Idea',
    summary:
      'Conservation of mass for a watershed: incoming precipitation equals evapotranspiration plus streamflow plus change in storage.',
    intuition:
      'Water’s bank account—rain is income, ET and river flow are spending, and ΔS is whether your soil and aquifer savings grow or shrink.',
    diagramId: 'water-budget-box',
    formula: 'P = ET + Q + ΔS',
    sourceUrl: COURSE_URL,
  },
  {
    id: 'pandas-resample',
    term: 'Pandas Time-Series Resampling',
    moduleId: 'm1',
    category: 'Python & Data',
    summary:
      'Aggregating high-frequency hydrological records (like daily rain) into monthly or yearly summaries using .resample().',
    intuition:
      'Use .resample(\'YE\').sum() to total rainfall depths over a year, and .mean() for average rates—mixing them up changes the physical answer by ~365×!',
    diagramId: 'pandas-timeseries',
    formula: "df['rain_mm'].resample('YE').sum()",
    sourceUrl: COURSE_URL,
  },
  {
    id: 'intra-annual-seasonality',
    term: 'Intra-Annual Seasonality & Water Year',
    moduleId: 'm2',
    category: 'Graph & Model',
    summary:
      'How rainfall varies across the 12 months within a year, and why hydrologists align the year start with the dry season.',
    intuition:
      'In Mediterranean climates, starting the water year on October 1 keeps the whole winter rainy season intact instead of chopping it in half on December 31.',
    diagramId: 'precip-seasonality',
    sourceUrl: COURSE_URL,
  },
  {
    id: 'inter-annual-variability',
    term: 'Inter-Annual Variability',
    moduleId: 'm2',
    category: 'Graph & Model',
    summary:
      'Year-to-year swings in total precipitation between droughts and unusually wet years.',
    intuition:
      'In semi-arid climates, rare wet extremes pull the average upward—so an “average” year is rare, and multi-year droughts below the mean are the real stress test.',
    diagramId: 'precip-interannual',
    sourceUrl: COURSE_URL,
  },
  {
    id: 'return-period',
    term: 'Return Period & Exceedance Probability',
    moduleId: 'm2',
    category: 'Graph & Model',
    summary:
      'The average waiting time (T) between storms of a given size or bigger, equal to the inverse of annual exceedance probability (p).',
    intuition:
      'A 100-year storm is not on a 100-year timer—it simply has a 1% chance of striking in any single year, just like rolling a 100-sided die every winter.',
    diagramId: 'return-period-curve',
    formula: 'T = 1 / p',
    sourceUrl: COURSE_URL,
  },
  {
    id: 'pandas-annual-max',
    term: 'Annual Maximum Ranking (Weibull)',
    moduleId: 'm2',
    category: 'Python & Data',
    summary:
      'Extracting each year’s biggest storm with .resample(\'YE\').max(), sorting descending, and estimating exceedance probability p = m / (N + 1).',
    intuition:
      'Put the biggest storm on record at rank m = 1: it gets the smallest annual exceedance odds p and the longest estimated return period T.',
    diagramId: 'pandas-exceedance',
    formula: 'p = m / (N + 1)',
    sourceUrl: COURSE_URL,
  },
  {
    id: 'evapotranspiration-components',
    term: 'Evaporation, Transpiration & Interception',
    moduleId: 'm3',
    category: 'Core Concept',
    summary:
      'The three pathways returning land water to the atmosphere as vapor: bare-surface evaporation, plant transpiration via stomata, and canopy interception.',
    intuition:
      'Evaporation comes off wet soil/water, interception evaporates straight off leaves before rain hits the ground, and transpiration is pumped by living roots.',
    diagramId: 'et-components',
    sourceUrl: COURSE_URL,
  },
  {
    id: 'pet-vs-aet',
    term: 'Potential vs. Actual ET (PET vs. AET)',
    moduleId: 'm3',
    category: 'Balance Idea',
    summary:
      'PET is the atmosphere’s maximum vapor demand over an unlimited wet surface; AET is the real vapor flux limited by available soil moisture.',
    intuition:
      'PET is what a hot, sunny, windy sky wishes to drink; AET is what the soil and plants can actually hand over—so AET can never exceed PET.',
    diagramId: 'et-pet-vs-aet',
    formula: 'AET ≤ PET',
    sourceUrl: COURSE_URL,
  },
  {
    id: 'energy-vs-water-limited',
    term: 'Energy-Limited vs. Water-Limited Regimes',
    moduleId: 'm3',
    category: 'Graph & Model',
    summary:
      'Whether actual evapotranspiration is capped by available solar energy (wet climates/winters) or by available soil water (dry climates/summers).',
    intuition:
      'In Mediterranean watersheds, winter is energy-limited, summer is water-limited, and AET peaks in spring when wet soil and bright sunshine finally meet!',
    diagramId: 'et-energy-water',
    sourceUrl: COURSE_URL,
  },
];
