import type { CourseModule } from '../types/course';

const COURSE_URL = 'https://yairmau.com/surface-hydrology/';

export const modules1to3: CourseModule[] = [
  // =========================================================================
  // MODULE 1: Water Cycle: Fluxes, Storage & Mass Balance
  // =========================================================================
  {
    id: 'm1',
    number: 1,
    title: 'Water Cycle: Fluxes, Storage & Mass Balance',
    shortTitle: 'Water Cycle',
    description:
      'See Earth’s water as connected reservoirs and flows, trace catchment boundaries, and balance every drop.',
    watershedLayer: 'cycle',
    accentColor: '#0E7490',
    badgeId: 'badge-m1',
    badgeTitle: 'Flux Tracker',
    badgeDescription:
      'Mastered pools, flows, watershed divides, mass balance, and hydrological time series.',
    sourceUrl: COURSE_URL,
    lessons: [
      // ---------------------------------------------------------------------
      // M1 Lesson 1: Fluxes vs. Storage
      // ---------------------------------------------------------------------
      {
        id: 'm1-l1',
        moduleId: 'm1',
        order: 1,
        title: 'Fluxes vs. Storage',
        subtitle: 'Pools, flows, and residence time intuition',
        estimatedMinutes: 2,
        xpReward: 25,
        sourceUrl: COURSE_URL,
        steps: [
          {
            id: 'm1-l1-s1',
            type: 'concept',
            title: 'The Bathtub View of Earth’s Water',
            body: 'Hydrology begins by separating where water sits from how fast it moves. **Storage** is an amount held in a reservoir—like a lake, soil pores, snowpack, or the atmosphere. **Flux** is a rate of movement per unit time—like rainfall falling in or a river flowing out.',
            takeaway:
              'Storage is a snapshot amount (like water in a tub); flux is a flow rate (like the faucet and drain).',
            diagramId: 'storage-vs-flux',
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm1-l1-s2',
            type: 'mcq',
            prompt:
              'Which of the following is a hydrological **flux** rather than a storage?',
            diagramId: 'storage-vs-flux',
            options: [
              'Water held inside a mountain glacier',
              'River discharge flowing past a bridge each second',
              'Soil moisture resting in a root zone',
              'Groundwater filling a deep aquifer',
            ],
            correctIndex: 1,
            explanation:
              'River discharge is a rate (volume per time, such as m³/s), making it a flux. Glaciers, soil moisture, and aquifers are storages (pools of water).',
            conceptTag: 'Flux vs. Storage',
          },
          {
            id: 'm1-l1-s3',
            type: 'true-false',
            statement:
              'If inflow into a lake exactly equals outflow, the lake’s storage level stays constant even though water molecules are continually moving through.',
            diagramId: 'storage-vs-flux',
            correct: true,
            explanation:
              'That is dynamic equilibrium (steady state)! Water keeps entering and leaving, so fluxes are nonzero, yet net storage change is zero.',
            conceptTag: 'Dynamic Equilibrium',
          },
          {
            id: 'm1-l1-s4',
            type: 'concept',
            title: 'Residence Time: How Long Does a Drop Stay?',
            body: 'Divide how much water a reservoir holds by how fast water leaves, and you get its **residence time**. The atmosphere holds very little water compared to global rainfall, so an average water molecule stays airborne only ~9 days. Deep groundwater holds massive volume with tiny outflow, so drops can stay for centuries.',
            takeaway:
              'Small pool + fast flow = short residence time; huge pool + slow flow = long residence time.',
            diagramId: 'water-budget-box',
            equation: {
              formula: 'τ = S / Q',
              intuition:
                'Residence time (τ) is Storage (S) divided by Outflow Flux (Q)—how long it would take to empty the pool at its current drain rate.',
            },
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm1-l1-s5',
            type: 'mcq',
            prompt:
              'Why is the average residence time of water in the atmosphere only about 9 days, while in oceans it is thousands of years?',
            options: [
              'Oceans never experience evaporation',
              'The atmosphere holds a tiny storage compared to its huge rainfall and evaporation fluxes',
              'Atmospheric water is heavier than ocean water',
              'Rainfall only occurs over land',
            ],
            correctIndex: 1,
            explanation:
              'Because τ = S / Q, a small storage (S) paired with massive global evaporation and precipitation fluxes (Q) cycles atmospheric water very rapidly.',
            conceptTag: 'Residence Time',
          },
          {
            id: 'm1-l1-s6',
            type: 'match',
            prompt: 'Match each hydrological clue to what it represents.',
            pairs: [
              { left: 'Lake volume (m³)', right: 'Storage' },
              { left: 'Evaporation rate (mm/day)', right: 'Flux' },
              { left: 'Small pool, huge flow', right: 'Short residence time' },
              { left: 'Huge pool, slow leak', right: 'Long residence time' },
            ],
            explanation:
              'Storages measure amounts at a moment in time, fluxes measure rates per unit time, and their ratio sets residence time.',
            conceptTag: 'Flux vs. Storage',
          },
          {
            id: 'm1-l1-s7',
            type: 'mcq',
            prompt:
              'During a wet winter storm, river inflow into a reservoir exceeds its spillway outflow. What happens to reservoir storage?',
            diagramId: 'water-budget-box',
            options: [
              'Storage increases (ΔS > 0)',
              'Storage decreases (ΔS < 0)',
              'Storage must stay exactly constant (ΔS = 0)',
              'Residence time instantly drops to zero',
            ],
            correctIndex: 0,
            explanation:
              'Whenever inflow exceeds outflow, water accumulates inside the reservoir—so storage rises and ΔS is positive.',
            conceptTag: 'Storage Change',
          },
        ],
      },

      // ---------------------------------------------------------------------
      // M1 Lesson 2: The Watershed & Water Balance
      // ---------------------------------------------------------------------
      {
        id: 'm1-l2',
        moduleId: 'm1',
        order: 2,
        title: 'The Watershed & Water Balance',
        subtitle: 'Catchment divides and accounting for every drop',
        estimatedMinutes: 3,
        xpReward: 25,
        sourceUrl: COURSE_URL,
        steps: [
          {
            id: 'm1-l2-s1',
            type: 'concept',
            title: 'The Watershed: Nature’s Funnel',
            body: 'To track water cleanly, hydrologists draw a boundary around a **watershed** (also called a catchment or drainage basin). Its outer rim follows the highest ridgelines—the **watershed divide**. Every raindrop that lands inside the divide flows downhill toward one shared river outlet.',
            takeaway:
              'Topography draws the watershed boundary: ridges split flow, valleys gather it to a single outlet.',
            diagramId: 'watershed-delineation',
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm1-l2-s2',
            type: 'true-false',
            statement:
              'Two raindrops landing just across opposite sides of a mountain ridgeline (watershed divide) will flow out of the same river outlet.',
            diagramId: 'watershed-delineation',
            correct: false,
            explanation:
              'A watershed divide separates neighboring basins! Rain on opposite sides of the ridge drains into two different river networks.',
            conceptTag: 'Watershed Divide',
          },
          {
            id: 'm1-l2-s3',
            type: 'concept',
            title: 'Mass Balance: Water’s Accounting Rule',
            body: 'Water cannot vanish or appear from thin air. Inside a watershed, every drop of incoming **Precipitation (P)** must be accounted for: it either returns to the sky as **Evapotranspiration (ET)**, exits the outlet as **Streamflow (Q)**, or changes **Storage (ΔS)** in soils, lakes, and aquifers.',
            takeaway:
              'Every drop entering a watershed leaves as vapor (ET), leaves as river flow (Q), or changes internal storage (ΔS).',
            diagramId: 'water-budget-box',
            equation: {
              formula: 'P = ET + Q + ΔS',
              intuition:
                'Inputs (Rain) = Outputs (Vapor + River) + Change in the basin’s water bank account (ΔS).',
            },
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm1-l2-s4',
            type: 'mcq',
            prompt:
              'Over a full year, a watershed receives P = 600 mm of rain, loses ET = 450 mm to the sky, and ends with no net change in storage (ΔS = 0). How much leaves as streamflow (Q)?',
            diagramId: 'water-budget-box',
            options: ['150 mm', '450 mm', '600 mm', '1050 mm'],
            correctIndex: 0,
            explanation:
              'Using P = ET + Q + ΔS with ΔS = 0: Q = P − ET = 600 − 450 = 150 mm.',
            conceptTag: 'Water Balance',
          },
          {
            id: 'm1-l2-s5',
            type: 'mcq',
            prompt:
              'During a hot, rainless summer month (P = 0), trees still transpire and the stream still trickles (ET + Q > 0). What must be true about storage change (ΔS)?',
            diagramId: 'water-budget-box',
            options: [
              'ΔS is positive (the basin is filling up)',
              'ΔS is negative (stored soil and groundwater are being drawn down)',
              'ΔS is zero because P = 0',
              'Mass balance stops working in summer',
            ],
            correctIndex: 1,
            explanation:
              'When P = 0 but water still exits as ET and Q, the watershed is withdrawing from its underground savings account, so ΔS < 0.',
            conceptTag: 'Storage Drawdown',
          },
          {
            id: 'm1-l2-s6',
            type: 'match',
            prompt: 'Match each water-balance term to its physical role.',
            pairs: [
              { left: 'P', right: 'Incoming rain & snow' },
              { left: 'ET', right: 'Water returning to the sky as vapor' },
              { left: 'Q', right: 'Streamflow exiting the outlet' },
              { left: 'ΔS', right: 'Net gain or loss in soil & groundwater' },
            ],
            explanation:
              'P is the main input, ET and Q are the main outputs, and ΔS tracks whether the basin’s water bank grows or shrinks.',
            conceptTag: 'Water Balance',
          },
          {
            id: 'm1-l2-s7',
            type: 'true-false',
            statement:
              'Over a multi-decade average (say 30 years), hydrologists often approximate ΔS ≈ 0 so that long-term rainfall roughly equals ET + Q.',
            correct: true,
            explanation:
              'Seasonal wet and dry storage swings mostly cancel out across decades (assuming no heavy groundwater mining), simplifying the long-term budget to P ≈ ET + Q.',
            conceptTag: 'Long-Term Balance',
          },
        ],
      },

      // ---------------------------------------------------------------------
      // M1 Lesson 3: Reading Hydrological Time Series (Includes Python/Pandas)
      // ---------------------------------------------------------------------
      {
        id: 'm1-l3',
        moduleId: 'm1',
        order: 3,
        title: 'Reading Hydrological Time Series',
        subtitle: 'Comparing mm vs. m³/s & Pandas resampling',
        estimatedMinutes: 3,
        xpReward: 25,
        includesPython: true,
        sourceUrl: COURSE_URL,
        steps: [
          {
            id: 'm1-l3-s1',
            type: 'concept',
            title: 'Why Hydrologists Think in Millimeters',
            body: 'Rain gauges report depth in **mm**, while river gauges measure volumetric flow in **m³/s**. To plug both into P = ET + Q + ΔS—or compare a tiny creek to a huge river basin—we divide total river volume by the watershed’s area, turning runoff into an equivalent **depth (mm)** spread evenly over the basin.',
            takeaway:
              'Dividing discharge volume by catchment area converts m³ into mm, letting you compare rain, vapor, and runoff apples-to-apples.',
            diagramId: 'water-budget-box',
            equation: {
              formula: 'Depth = Volume / Area',
              intuition:
                '1 mm of rain over 1 m² equals 1 liter of water. Normalizing by area puts tiny and huge basins on the same ruler!',
            },
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm1-l3-s2',
            type: 'mcq',
            prompt:
              'Why do hydrologists divide a river’s annual discharge volume (m³) by its watershed area (m²)?',
            options: [
              'To express streamflow as a depth (mm) directly comparable to rainfall and ET',
              'To find the exact depth of the deepest pool in the river',
              'Because rain gauges measure in m³/s',
              'To remove evaporation from the dataset',
            ],
            correctIndex: 0,
            explanation:
              'Area-normalized runoff (in mm/yr) lets you compare P, ET, and Q directly—and fairly compare watersheds of totally different sizes.',
            conceptTag: 'Depth vs. Volume Units',
          },
          {
            id: 'm1-l3-s3',
            type: 'concept',
            title: 'Taming Daily Data with Pandas',
            body: 'Real weather and river stations log thousands of daily rows. In Dr. Yair Mau’s course, **Python & Pandas** turn noisy daily series into clean monthly or yearly summaries in one line. The key intuition: **sums** accumulate depths (like total yearly rain), while **means** summarize typical rates or states.',
            takeaway:
              'Use .sum() to total rainfall depths over a month or year; use .mean() for average daily rates or temperatures.',
            diagramId: 'pandas-timeseries',
            codeSnippet: {
              title: 'Resampling daily rain to yearly totals',
              code: "# df has daily 'rain_mm' indexed by Date\nannual_P = df['rain_mm'].resample('YE').sum()\nmonthly_avg = df['rain_mm'].resample('ME').mean()",
              caption:
                "'YE' groups by year-end; 'ME' groups by month-end. Choosing .sum() vs .mean() changes the physical meaning!",
            },
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm1-l3-s4',
            type: 'mcq',
            prompt:
              'Given a daily precipitation column `rain_mm`, what does this one-liner return?',
            diagramId: 'pandas-timeseries',
            codeSnippet: "annual_P = df['rain_mm'].resample('YE').sum()",
            options: [
              'The single wettest day of each year',
              'The total annual rainfall depth (mm) for each year',
              'The average rainfall per hour',
              'The number of rainy days per decade',
            ],
            correctIndex: 1,
            explanation:
              ".resample('YE') bins daily rows into calendar years, and .sum() adds every day’s millimeters to give each year’s total precipitation.",
            conceptTag: 'Pandas Resampling',
          },
          {
            id: 'm1-l3-s5',
            type: 'true-false',
            statement:
              "Using `df['rain_mm'].resample('YE').mean()` gives you the total annual rainfall for each year.",
            diagramId: 'pandas-timeseries',
            correct: false,
            explanation:
              '.mean() computes the average daily rainfall rate across the year (about 365× smaller than the annual total!). You need .sum() for total annual rainfall.',
            conceptTag: 'Pandas Resampling',
          },
          {
            id: 'm1-l3-s6',
            type: 'mcq',
            prompt:
              'A hydrologist estimates long-term average annual ET from 30 years of Pandas data using this line. Which physical assumption makes it valid?',
            codeSnippet:
              "mean_ET = annual_df['P_mm'].mean() - annual_df['Q_mm'].mean()",
            options: [
              'Rainfall never varies from year to year',
              'Net storage change averages close to zero (ΔS ≈ 0) over 30 years',
              'Streamflow Q is always greater than precipitation P',
              'Evaporation only happens in winter',
            ],
            correctIndex: 1,
            explanation:
              'From P = ET + Q + ΔS, rearranging gives ET = P − Q only when long-term ΔS ≈ 0.',
            conceptTag: 'Long-Term Balance',
          },
          {
            id: 'm1-l3-s7',
            type: 'match',
            prompt: 'Match each unit or Pandas operation to its meaning.',
            pairs: [
              { left: 'mm/year', right: 'Area-normalized flux depth' },
              { left: 'm³/s', right: 'Instantaneous volumetric flow rate' },
              { left: ".resample('YE').sum()", right: 'Total yearly depth' },
              { left: ".resample('ME').mean()", right: 'Average daily value per month' },
            ],
            explanation:
              'Matching units and aggregation methods (.sum() vs .mean()) prevents classic hydrology data bugs.',
            conceptTag: 'Time-Series Literacy',
          },
        ],
      },

      // ---------------------------------------------------------------------
      // M1 Checkpoint: Cumulative Mastery Check
      // ---------------------------------------------------------------------
      {
        id: 'm1-checkpoint',
        moduleId: 'm1',
        order: 4,
        title: 'Module 1 Checkpoint',
        subtitle: 'Master fluxes, watersheds, mass balance & time series',
        estimatedMinutes: 3,
        xpReward: 50,
        isCheckpoint: true,
        includesPython: true,
        sourceUrl: COURSE_URL,
        steps: [
          {
            id: 'm1-cp-s1',
            type: 'mcq',
            prompt:
              'Two lakes have the exact same outflow rate (Q), but Lake B stores 10 times more water than Lake A. How do their residence times compare?',
            diagramId: 'storage-vs-flux',
            options: [
              'Lake B has 10× longer residence time than Lake A',
              'Lake A has 10× longer residence time than Lake B',
              'Both lakes have the exact same residence time',
              'Residence time does not depend on storage',
            ],
            correctIndex: 0,
            explanation:
              'Since τ = S / Q, holding 10× more water with the same drain rate means an average drop stays 10× longer in Lake B.',
            conceptTag: 'Residence Time',
          },
          {
            id: 'm1-cp-s2',
            type: 'true-false',
            statement:
              'A watershed divide traces the lowest river valley floor inside a catchment.',
            diagramId: 'watershed-delineation',
            correct: false,
            explanation:
              'The divide follows the highest surrounding ridgelines! Valleys collect water inside the catchment; ridges separate neighboring catchments.',
            conceptTag: 'Watershed Divide',
          },
          {
            id: 'm1-cp-s3',
            type: 'mcq',
            prompt:
              'During a wet year, a catchment receives P = 700 mm, loses ET = 450 mm, and discharges Q = 200 mm at the river outlet. What happened to catchment storage (ΔS)?',
            diagramId: 'water-budget-box',
            options: [
              'Storage gained +50 mm (ΔS = +50 mm)',
              'Storage lost 50 mm (ΔS = −50 mm)',
              'Storage did not change (ΔS = 0 mm)',
              'Storage gained +250 mm',
            ],
            correctIndex: 0,
            explanation:
              'P − ET − Q = 700 − 450 − 200 = +50 mm. More water entered than exited, so +50 mm was stored in soils and groundwater.',
            conceptTag: 'Water Balance',
          },
          {
            id: 'm1-cp-s4',
            type: 'mcq',
            prompt:
              'Basin X is tiny (10 km²) and Basin Y is huge (10,000 km²). Which unit lets you fairly compare how wet their runoff is per unit land area?',
            options: [
              'Total cubic meters per year (m³/yr)',
              'Instantaneous discharge in m³/s',
              'Runoff depth in mm/year (Volume ÷ Area)',
              'River width in meters',
            ],
            correctIndex: 2,
            explanation:
              'Dividing volume by area removes the size advantage of a huge basin, letting you compare hydrologic behavior directly in mm/year.',
            conceptTag: 'Depth vs. Volume Units',
          },
          {
            id: 'm1-cp-s5',
            type: 'mcq',
            prompt:
              'You want to plot total rainfall for each **month** from a daily DataFrame `df`. Which Pandas expression does that?',
            diagramId: 'pandas-timeseries',
            codeSnippet: "# df.index is daily DatetimeIndex, column is 'rain_mm'",
            options: [
              "df['rain_mm'].resample('ME').sum()",
              "df['rain_mm'].resample('ME').mean()",
              "df['rain_mm'].resample('YE').sum()",
              "df['rain_mm'].sum()",
            ],
            correctIndex: 0,
            explanation:
              ".resample('ME') groups daily data into months, and .sum() adds daily depths into each month’s total precipitation.",
            conceptTag: 'Pandas Resampling',
          },
          {
            id: 'm1-cp-s6',
            type: 'match',
            prompt: 'Lock in the Module 1 foundations by matching each pair.',
            pairs: [
              { left: 'Flux', right: 'Rate of water movement per time' },
              { left: 'Storage', right: 'Amount held in a pool at a moment' },
              { left: 'Watershed divide', right: 'Ridgeline separating basins' },
              { left: 'ΔS < 0', right: 'Basin draining its stored water' },
            ],
            explanation:
              'Fluxes, storages, catchment boundaries, and mass balance form the backbone of every module ahead!',
            conceptTag: 'Water Cycle Synthesis',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // MODULE 2: Precipitation & Return Periods
  // =========================================================================
  {
    id: 'm2',
    number: 2,
    title: 'Precipitation & Return Periods',
    shortTitle: 'Precipitation',
    description:
      'Read seasonal rainfall rhythms, see why averages hide droughts, and decode the real odds of a 100-year storm.',
    watershedLayer: 'precipitation',
    accentColor: '#2563EB',
    badgeId: 'badge-m2',
    badgeTitle: 'Storm Reader',
    badgeDescription:
      'Decoded intra-annual seasonality, inter-annual swings, and extreme return periods.',
    sourceUrl: COURSE_URL,
    lessons: [
      // ---------------------------------------------------------------------
      // M2 Lesson 1: Intra-Annual Rhythm
      // ---------------------------------------------------------------------
      {
        id: 'm2-l1',
        moduleId: 'm2',
        order: 1,
        title: 'Intra-Annual Rhythm',
        subtitle: 'Seasonality, wet winters, and dry summers',
        estimatedMinutes: 2,
        xpReward: 25,
        sourceUrl: COURSE_URL,
        steps: [
          {
            id: 'm2-l1-s1',
            type: 'concept',
            title: 'Within-Year Rainfall Fingerprints',
            body: '**Intra-annual** variability describes how rain changes *within a single year* from month to month. Some humid climates get steady rain all 12 months. Others—like Mediterranean climates (Jerusalem, California, central Chile)—concentrate nearly all rainfall into cool winter months, followed by a bone-dry summer.',
            takeaway:
              'Annual totals hide timing: monthly bar charts reveal when water actually arrives for plants, rivers, and reservoirs.',
            diagramId: 'precip-seasonality',
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm2-l1-s2',
            type: 'mcq',
            prompt:
              'A station’s monthly rainfall chart shows tall bars from November to March and nearly zero bars from June to September. What seasonal rhythm is this?',
            diagramId: 'precip-seasonality',
            options: [
              'Mediterranean (wet winter, dry summer)',
              'Uniform humid (even rain all year)',
              'Summer monsoon (wet summer, dry winter)',
              'Polar ice cap (zero rain all year)',
            ],
            correctIndex: 0,
            explanation:
              'Strong winter rainfall paired with an almost completely dry summer is the classic Mediterranean precipitation signature.',
            conceptTag: 'Intra-Annual Seasonality',
          },
          {
            id: 'm2-l1-s3',
            type: 'true-false',
            statement:
              'Two basins with the exact same annual rainfall (550 mm/yr) will always experience the same seasonal drought stress and river flow timing.',
            diagramId: 'precip-seasonality',
            correct: false,
            explanation:
              'Seasonality changes everything! Getting 550 mm concentrated in 4 cool winter months creates lush winters and parched summers, unlike 46 mm falling steadily every month.',
            conceptTag: 'Intra-Annual Seasonality',
          },
          {
            id: 'm2-l1-s4',
            type: 'concept',
            title: 'Why Hydrologists Invented the Water Year',
            body: 'In the Northern Hemisphere, a calendar year splits right across December 31—slicing the winter rainy season in two! So hydrologists use a **hydrological year** (water year), often starting **October 1** (at the end of the dry summer), so an entire wet season and its resulting runoff stay together.',
            takeaway:
              'Start the hydrological year during the driest low-storage point so you never chop a rainy season in half.',
            diagramId: 'precip-seasonality',
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm2-l1-s5',
            type: 'mcq',
            prompt:
              'Why does a hydrologist studying winter-rain climates group data by a hydrological year (e.g., Oct–Sep) instead of Jan–Dec?',
            options: [
              'Because rain gauges stop recording in December',
              'To keep one continuous winter rainy season intact inside a single year',
              'Because Pandas cannot resample calendar years',
              'To double the measured annual rainfall',
            ],
            correctIndex: 1,
            explanation:
              'Starting the year at the end of the dry season keeps the full winter storm season and its groundwater/stream response together in one clean budget.',
            conceptTag: 'Hydrological Year',
          },
          {
            id: 'm2-l1-s6',
            type: 'match',
            prompt: 'Match each seasonal rainfall concept to its intuition.',
            pairs: [
              { left: 'Intra-annual', right: 'Month-to-month rhythm within a year' },
              { left: 'Hydrological year', right: '12-month window keeping a wet season whole' },
              { left: 'Mediterranean regime', right: 'Cool wet winter, hot dry summer' },
              { left: 'Uniform regime', right: 'Rain distributed fairly evenly all year' },
            ],
            explanation:
              'Reading intra-annual patterns tells you when soils recharge and when ecosystems face dry stress.',
            conceptTag: 'Intra-Annual Seasonality',
          },
          {
            id: 'm2-l1-s7',
            type: 'mcq',
            prompt:
              'In a Mediterranean basin where almost all rain falls in cool winter months, how do rivers and trees survive through July and August?',
            options: [
              'From daily afternoon thunderstorms',
              'By drawing on soil moisture and groundwater recharged during winter',
              'Because evaporation stops completely in summer',
              'From melting glaciers every afternoon',
            ],
            correctIndex: 1,
            explanation:
              'Winter rainfall fills soil and aquifer storage (ΔS > 0); summer ecosystems and baseflow then draw down that stored reserve (ΔS < 0).',
            conceptTag: 'Seasonal Storage',
          },
        ],
      },

      // ---------------------------------------------------------------------
      // M2 Lesson 2: Inter-Annual Variability
      // ---------------------------------------------------------------------
      {
        id: 'm2-l2',
        moduleId: 'm2',
        order: 2,
        title: 'Inter-Annual Variability',
        subtitle: 'Wet years, droughts, and why averages mislead',
        estimatedMinutes: 2,
        xpReward: 25,
        sourceUrl: COURSE_URL,
        steps: [
          {
            id: 'm2-l2-s1',
            type: 'concept',
            title: 'The Myth of the “Average Year”',
            body: '**Inter-annual** variability tracks how total rainfall swings *from one year to the next*. In semi-arid regions, swings are dramatic: a station averaging 450 mm/yr might get 200 mm in a brutal drought and 800 mm in a deluge. Designing dams or farms only for the average is a recipe for surprises.',
            takeaway:
              'The long-term mean hides wild year-to-year swings—especially in dry and semi-arid climates.',
            diagramId: 'precip-interannual',
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm2-l2-s2',
            type: 'mcq',
            prompt:
              'A basin’s 50-year average rainfall is 400 mm/yr, yet individual years swing between 180 mm and 750 mm. What happens if water supply is planned assuming 400 mm every year?',
            diagramId: 'precip-interannual',
            options: [
              'Supply runs dangerously short during drought years and spills during wet years',
              'Every year automatically balances out to 400 mm by June',
              'Inter-annual variability has no effect on reservoirs',
              'Droughts can only last one month',
            ],
            correctIndex: 0,
            explanation:
              'Water infrastructure must handle extremes—multi-year deficits below the mean and sudden surpluses above it—not just the average.',
            conceptTag: 'Inter-Annual Variability',
          },
          {
            id: 'm2-l2-s3',
            type: 'true-false',
            statement:
              'Drier, semi-arid regions typically have *higher* relative year-to-year rainfall variability than humid temperate regions.',
            diagramId: 'precip-interannual',
            correct: true,
            explanation:
              'When annual rain relies on just a handful of winter storm systems, missing two or three storms can slash the year’s total in half!',
            conceptTag: 'Inter-Annual Variability',
          },
          {
            id: 'm2-l2-s4',
            type: 'concept',
            title: 'Skewed Extremes Pull the Mean Upward',
            body: 'Rainfall cannot drop below zero, yet a rare super-wet year can soar far above normal. Because extreme wet years have no hard ceiling, rainfall distributions are often **right-skewed**: a few blockbuster wet years pull the **mean** upward, so more than half of individual years actually fall *below* average!',
            takeaway:
              'A few super-wet years pull the mean upward, making “below-average” years surprisingly common.',
            diagramId: 'precip-interannual',
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm2-l2-s5',
            type: 'mcq',
            prompt:
              'Suppose 9 years receive 300 mm of rain and 1 extreme wet year receives 900 mm. How does the 10-year mean (360 mm) compare to a typical year?',
            options: [
              'The mean is higher than 9 out of the 10 individual years',
              'The mean equals the wettest year',
              'The mean is lower than every single year',
              'The mean ignores the 900 mm year',
            ],
            correctIndex: 0,
            explanation:
              'The single 900 mm outlier pulls the average to 360 mm, leaving 90% of years below the mean—a classic skew effect in hydrology.',
            conceptTag: 'Skewed Rainfall',
          },
          {
            id: 'm2-l2-s6',
            type: 'match',
            prompt: 'Match each variability term to what it tells a hydrologist.',
            pairs: [
              { left: 'Intra-annual', right: 'Seasonal swing across months' },
              { left: 'Inter-annual', right: 'Wet vs. drought swings across years' },
              { left: 'Right-skewed rain', right: 'Rare wet extremes pull the mean up' },
              { left: 'Anomaly bar chart', right: 'Shows each year above or below mean' },
            ],
            explanation:
              'Separating within-year timing from year-to-year swings gives a complete picture of rainfall risk.',
            conceptTag: 'Inter-Annual Variability',
          },
          {
            id: 'm2-l2-s7',
            type: 'true-false',
            statement:
              'Drawing the long-term mean line across an annual rainfall bar chart makes it easy to spot multi-year drought streaks sitting consecutively below the line.',
            diagramId: 'precip-interannual',
            correct: true,
            explanation:
              'Clusters of consecutive below-mean bars reveal persistent multi-year droughts, which stress aquifers far more than a single dry year.',
            conceptTag: 'Drought Streaks',
          },
        ],
      },

      // ---------------------------------------------------------------------
      // M2 Lesson 3: Return Periods & Extremes (Includes Python/Pandas)
      // ---------------------------------------------------------------------
      {
        id: 'm2-l3',
        moduleId: 'm2',
        order: 3,
        title: 'Return Periods & Extremes',
        subtitle: 'What a “100-year storm” actually means (+ Pandas)',
        estimatedMinutes: 3,
        xpReward: 25,
        includesPython: true,
        sourceUrl: COURSE_URL,
        steps: [
          {
            id: 'm2-l3-s1',
            type: 'concept',
            title: 'The Return Period Is About Odds, Not a Clock',
            body: 'A **100-year storm** does *not* wait politely 100 years between visits. Instead, **return period (T)** is simply the inverse of **annual exceedance probability (p)**—the chance that a storm of that size or bigger strikes in *any single year*. A 100-year storm has a 1% chance every single year!',
            takeaway:
              'Return period T = 1/p translates rare annual probabilities into an intuitive “average waiting time.”',
            diagramId: 'return-period-curve',
            equation: {
              formula: 'T = 1 / p',
              intuition:
                'If a storm has a 1% chance each year (p = 0.01), its return period is T = 1 / 0.01 = 100 years.',
            },
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm2-l3-s2',
            type: 'true-false',
            statement:
              'If a town gets hit by a 100-year storm this winter, it is safe from another 100-year storm for the next 99 years.',
            diagramId: 'return-period-curve',
            correct: false,
            explanation:
              'Storms do not remember the past! Just like rolling a 100-sided die, next year still carries a 1% chance of equaling or beating that storm.',
            conceptTag: 'Return Period Fallacy',
          },
          {
            id: 'm2-l3-s3',
            type: 'mcq',
            prompt:
              'An intense rainstorm has a 5% chance (p = 0.05) of being equaled or exceeded in any given year. What is its return period T?',
            diagramId: 'return-period-curve',
            options: ['5 years', '20 years', '50 years', '95 years'],
            correctIndex: 1,
            explanation:
              'Using T = 1 / p: 1 / 0.05 = 20 years. A 5% annual chance corresponds to a 20-year storm.',
            conceptTag: 'Return Period',
          },
          {
            id: 'm2-l3-s4',
            type: 'concept',
            title: 'Ranking Annual Extremes in Pandas',
            body: 'How do hydrologists estimate return periods from a real rain gauge? First grab the single biggest daily storm from each year (**annual maximum series**), sort them from largest (rank m = 1) to smallest, and assign each an empirical exceedance probability using the Weibull formula **p = m / (N + 1)**.',
            takeaway:
              'Rank 1 is the biggest storm on record—smallest exceedance probability p, longest return period T.',
            diagramId: 'pandas-exceedance',
            codeSnippet: {
              title: 'Empirical return period with Pandas',
              code: "ann_max = df['rain_mm'].resample('YE').max()\nranked = ann_max.sort_values(ascending=False)\n# rank m = 1 (largest) ... N\np = rank / (len(ranked) + 1)\nT = 1 / p",
              caption:
                'Resampling with .max() extracts each year’s peak storm; sorting descending puts the rarest extreme at rank m = 1.',
            },
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm2-l3-s5',
            type: 'mcq',
            prompt:
              'In the Pandas extreme-value workflow, why do we call `.resample(\'YE\').max()` instead of `.sum()`?',
            diagramId: 'pandas-exceedance',
            codeSnippet: "ann_max = df['rain_mm'].resample('YE').max()",
            options: [
              'To extract the single biggest daily storm from each year',
              'To calculate total annual rainfall',
              'To find the driest day of each year',
              'To convert millimeters into cubic meters per second',
            ],
            correctIndex: 0,
            explanation:
              'Extreme-storm return periods analyze peak events, so .max() grabs each year’s largest storm day rather than summing the whole year.',
            conceptTag: 'Pandas Annual Max',
          },
          {
            id: 'm2-l3-s6',
            type: 'mcq',
            prompt:
              'You have N = 49 years of annual maximum storms. Using Weibull’s formula p = m / (N + 1), what return period T is assigned to the largest storm on record (rank m = 1)?',
            diagramId: 'pandas-exceedance',
            options: ['1 year', '25 years', '50 years', '100 years'],
            correctIndex: 2,
            explanation:
              'With m = 1 and N = 49, p = 1 / (49 + 1) = 1/50 = 0.02, so T = 1 / p = 50 years.',
            conceptTag: 'Exceedance Probability',
          },
          {
            id: 'm2-l3-s7',
            type: 'match',
            prompt: 'Match each extreme-value clue to its meaning.',
            pairs: [
              { left: 'T = 10 years', right: '10% chance in any single year' },
              { left: 'T = 100 years', right: '1% chance in any single year' },
              { left: 'Rank m = 1', right: 'Largest storm in the ranked record' },
              { left: 'Exceedance p', right: 'Annual odds a storm is met or beaten' },
            ],
            explanation:
              'Higher return period T always means smaller annual probability p—rarer, more extreme storms!',
            conceptTag: 'Return Period',
          },
        ],
      },

      // ---------------------------------------------------------------------
      // M2 Checkpoint: Cumulative M2 + M1 Review
      // ---------------------------------------------------------------------
      {
        id: 'm2-checkpoint',
        moduleId: 'm2',
        order: 4,
        title: 'Module 2 Checkpoint',
        subtitle: 'Storm seasonality, return periods & M1 mass balance review',
        estimatedMinutes: 3,
        xpReward: 50,
        isCheckpoint: true,
        includesPython: true,
        sourceUrl: COURSE_URL,
        steps: [
          {
            id: 'm2-cp-s1',
            type: 'mcq',
            prompt:
              'Why is October 1 a smart start date for the hydrological year in a Northern Hemisphere Mediterranean basin?',
            diagramId: 'precip-seasonality',
            options: [
              'It falls at the end of the dry summer, keeping the entire winter wet season inside one year',
              'October is always the wettest month of the year',
              'Evaporation is zero between October and March',
              'Rivers only flow after October 1',
            ],
            correctIndex: 0,
            explanation:
              'Starting at the seasonal low-water mark avoids splitting a single winter rainy season across two calendar years.',
            conceptTag: 'Hydrological Year',
          },
          {
            id: 'm2-cp-s2',
            type: 'mcq',
            prompt:
              'Why can planning solely around the long-term mean annual rainfall fail in a semi-arid basin?',
            diagramId: 'precip-interannual',
            options: [
              'High inter-annual variability and skewed wet years mean most years can fall below the mean',
              'Semi-arid basins receive identical rainfall every year',
              'The mean is always lower than the driest drought year',
              'Rainfall cannot be measured in millimeters in dry climates',
            ],
            correctIndex: 0,
            explanation:
              'Dry regions swing widely from year to year and often have multi-year droughts hidden beneath a deceptively comfortable mean.',
            conceptTag: 'Inter-Annual Variability',
          },
          {
            id: 'm2-cp-s3',
            type: 'true-false',
            statement:
              'A 50-year storm has a 2% chance of being equaled or exceeded in any single year—even if one already happened last year.',
            diagramId: 'return-period-curve',
            correct: true,
            explanation:
              'p = 1 / T = 1 / 50 = 0.02 (2% per year). Each year is an independent roll of nature’s dice.',
            conceptTag: 'Return Period',
          },
          {
            id: 'm2-cp-s4',
            type: 'mcq',
            prompt:
              'What does this two-step Pandas chain produce from a daily rainfall series?',
            diagramId: 'pandas-exceedance',
            codeSnippet:
              "ranked = df['rain_mm'].resample('YE').max().sort_values(ascending=False)",
            options: [
              'Total monthly rainfall sorted chronologically',
              'Each year’s biggest daily storm, ranked from largest to smallest',
              'The driest days of the decade, sorted lowest first',
              'Average yearly rainfall minus evaporation',
            ],
            correctIndex: 1,
            explanation:
              ".resample('YE').max() picks each year’s peak daily storm, and .sort_values(ascending=False) puts the biggest extreme first (rank 1).",
            conceptTag: 'Pandas Annual Max',
          },
          {
            id: 'm2-cp-s5',
            type: 'mcq',
            prompt:
              '[M1 Review] During a severe drought year, rainfall P drops far below combined ET and streamflow Q. What happens to basin storage ΔS?',
            diagramId: 'water-budget-box',
            options: [
              'ΔS becomes negative as stored soil moisture and groundwater deplete',
              'ΔS becomes positive as aquifers automatically refill',
              'ΔS stays exactly zero every single year',
              'ET becomes larger than the watershed area',
            ],
            correctIndex: 0,
            explanation:
              'By mass balance (ΔS = P − ET − Q), when outputs exceed input rainfall, storage shrinks (ΔS < 0).',
            conceptTag: 'Water Balance',
          },
          {
            id: 'm2-cp-s6',
            type: 'true-false',
            statement:
              '[M1 Review] A reservoir with a very large storage volume and a very slow outflow flux has a short residence time.',
            diagramId: 'storage-vs-flux',
            correct: false,
            explanation:
              'Residence time is τ = S / Q. Large storage divided by a small flux produces a very *long* residence time (like deep groundwater).',
            conceptTag: 'Residence Time',
          },
          {
            id: 'm2-cp-s7',
            type: 'match',
            prompt: 'Connect these Module 2 & Module 1 concepts.',
            pairs: [
              { left: 'p = 0.04 (4%/yr)', right: '25-year return period' },
              { left: 'Intra-annual', right: 'Seasonal rhythm within a year' },
              { left: 'Inter-annual', right: 'Drought-to-deluge swings across years' },
              { left: 'Long-term ΔS ≈ 0', right: 'Average P ≈ ET + Q' },
            ],
            explanation:
              'You now connect seasonal/extreme precipitation directly to the watershed’s water balance!',
            conceptTag: 'Precipitation Synthesis',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // MODULE 3: Evapotranspiration (ET)
  // =========================================================================
  {
    id: 'm3',
    number: 3,
    title: 'Evapotranspiration (ET)',
    shortTitle: 'Evapotranspiration',
    description:
      'Explore how sun, wind, plants, and dry soil govern the watershed’s biggest invisible return flow to the sky.',
    watershedLayer: 'evapotranspiration',
    accentColor: '#0D9488',
    badgeId: 'badge-m3',
    badgeTitle: 'Vapor Whisperer',
    badgeDescription:
      'Mastered ET pathways, PET vs. AET, and energy-limited vs. water-limited climates.',
    sourceUrl: COURSE_URL,
    lessons: [
      // ---------------------------------------------------------------------
      // M3 Lesson 1: Evaporation, Transpiration & Interception
      // ---------------------------------------------------------------------
      {
        id: 'm3-l1',
        moduleId: 'm3',
        order: 1,
        title: 'Evaporation, Transpiration & Interception',
        subtitle: 'Three pathways water takes back to the sky',
        estimatedMinutes: 2,
        xpReward: 25,
        sourceUrl: COURSE_URL,
        steps: [
          {
            id: 'm3-l1-s1',
            type: 'concept',
            title: 'The Watershed’s Invisible Exit Ramp',
            body: 'On land, roughly 60% of all rain—and over 85% in arid basins—never reaches a river. It returns to the atmosphere via **Evapotranspiration (ET)**. **Evaporation** lifts water straight from open water and wet soil, while **Transpiration** is biological: roots pull soil water up and release vapor through microscopic leaf pores called **stomata**.',
            takeaway:
              'ET bundles physical evaporation from wet surfaces with plant-controlled transpiration through leaf stomata.',
            diagramId: 'et-components',
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm3-l1-s2',
            type: 'mcq',
            prompt:
              'Which pathway specifically moves water from soil through plant roots and out microscopic leaf stomata?',
            diagramId: 'et-components',
            options: [
              'Open-water evaporation',
              'Transpiration',
              'Canopy interception',
              'Baseflow discharge',
            ],
            correctIndex: 1,
            explanation:
              'Transpiration is water vaporized by living plants as they open stomata to take in CO₂ for photosynthesis.',
            conceptTag: 'ET Components',
          },
          {
            id: 'm3-l1-s3',
            type: 'concept',
            title: 'Interception: Rain That Never Hits the Dirt',
            body: 'Before rainfall even reaches the soil, leaves and branches catch a film of droplets—called **canopy interception**. During a brief light shower over a dense forest, much of that intercepted water evaporates right off the leaves back into the air without ever recharging the soil!',
            takeaway:
              'Tree canopies act like a wet umbrella: in light showers, interception returns a large share of rain straight to the sky.',
            diagramId: 'et-components',
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm3-l1-s4',
            type: 'true-false',
            statement:
              'During a light drizzle over a dense forest, a large fraction of rainfall can be intercepted by leaves and evaporate without ever reaching the soil.',
            diagramId: 'et-components',
            correct: true,
            explanation:
              'Leaves can hold a few millimeters of water on their surfaces; in a light shower, nearly all of it evaporates straight off the canopy.',
            conceptTag: 'Canopy Interception',
          },
          {
            id: 'm3-l1-s5',
            type: 'mcq',
            prompt:
              'Based on the water balance (Q ≈ P − ET), what typically happens to total annual streamflow after a forested watershed is clear-cut?',
            options: [
              'Streamflow increases because less vegetation means lower transpiration and interception',
              'Streamflow drops to zero immediately',
              'Annual rainfall doubles',
              'Transpiration increases because there are no leaves',
            ],
            correctIndex: 0,
            explanation:
              'Removing trees slashes transpiration and canopy interception (lowering ET), leaving a larger slice of rainfall to exit as streamflow Q.',
            conceptTag: 'Vegetation & Water Balance',
          },
          {
            id: 'm3-l1-s6',
            type: 'match',
            prompt: 'Match each ET component to its physical pathway.',
            pairs: [
              { left: 'Transpiration', right: 'Soil → roots → leaf stomata → air' },
              { left: 'Soil evaporation', right: 'Direct vaporization from bare wet ground' },
              { left: 'Canopy interception', right: 'Rain caught on leaves & evaporated before hitting soil' },
              { left: 'Stomata', right: 'Tiny leaf valves plants open or close' },
            ],
            explanation:
              'All three vapor pathways add together into total catchment ET, but plants actively regulate transpiration via stomata.',
            conceptTag: 'ET Components',
          },
          {
            id: 'm3-l1-s7',
            type: 'true-false',
            statement:
              'Across Earth’s continents, evapotranspiration is a tiny term—usually returning less than 10% of rainfall back to the sky.',
            correct: false,
            explanation:
              'ET is actually the dominant terrestrial return flux! Globally ~60% of land precipitation returns as ET, and in dry regions it often exceeds 85%.',
            conceptTag: 'ET Magnitude',
          },
        ],
      },

      // ---------------------------------------------------------------------
      // M3 Lesson 2: Potential vs. Actual ET
      // ---------------------------------------------------------------------
      {
        id: 'm3-l2',
        moduleId: 'm3',
        order: 2,
        title: 'Potential vs. Actual ET',
        subtitle: 'Atmospheric thirst vs. soil moisture supply',
        estimatedMinutes: 2,
        xpReward: 25,
        sourceUrl: COURSE_URL,
        steps: [
          {
            id: 'm3-l2-s1',
            type: 'concept',
            title: 'What the Sky Wants vs. What the Ground Has',
            body: 'Hydrologists separate **atmospheric demand** from **real-world flux**. **PET (Potential Evapotranspiration)** is how fast water *would* evaporate if the ground were endlessly wet—driven by solar energy, warm air, low humidity, and wind. **AET (Actual Evapotranspiration)** is how much water *actually* evaporates from the real landscape.',
            takeaway:
              'PET is the atmosphere’s thirst (demand); AET is what the soil and plants can actually deliver (supply).',
            diagramId: 'et-pet-vs-aet',
            equation: {
              formula: 'AET ≤ PET',
              intuition:
                'Actual vapor flux can never outrun the atmosphere’s energy demand—and drops below PET whenever soil runs dry.',
            },
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm3-l2-s2',
            type: 'mcq',
            prompt:
              'Which weather combination produces the **highest** Potential Evapotranspiration (PET)?',
            diagramId: 'et-pet-vs-aet',
            options: [
              'Cool, cloudy, calm, and 95% humid',
              'Hot, sunny, windy, and dry air',
              'Freezing, foggy, and windless',
              'Cloudy night with gentle drizzle',
            ],
            correctIndex: 1,
            explanation:
              'Strong sunlight supplies latent heat energy, dry air creates a steep vapor gradient, and wind sweeps moist air away—maximizing PET.',
            conceptTag: 'Drivers of PET',
          },
          {
            id: 'm3-l2-s3',
            type: 'concept',
            title: 'How Dry Soil Puts the Brakes on AET',
            body: 'Right after soaking rain, soil pores are full and roots drink freely—so **AET stays right next to PET**. As weeks pass without rain, soil dries and clings tightly to remaining water. Plants shut their stomata to avoid wilting, causing **AET to plunge far below PET** even on blazing sunny afternoons.',
            takeaway:
              'Wet soil lets AET match PET; drying soil triggers stomatal closure and drags AET down toward zero.',
            diagramId: 'et-pet-vs-aet',
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm3-l2-s4',
            type: 'true-false',
            statement:
              'Because the Sahara Desert is intensely hot and sunny (huge PET), its Actual Evapotranspiration (AET) is also among the highest on Earth.',
            diagramId: 'et-pet-vs-aet',
            correct: false,
            explanation:
              'Atmospheric demand (PET) is enormous in a desert, but without water in the ground, actual evaporation (AET) is tiny!',
            conceptTag: 'PET vs. AET',
          },
          {
            id: 'm3-l2-s5',
            type: 'mcq',
            prompt:
              'Immediately after a soaking rainstorm saturates a lush meadow’s root zone, how does AET compare to PET?',
            diagramId: 'et-pet-vs-aet',
            options: [
              'AET ≈ PET because water supply is abundant',
              'AET is zero until the soil dries out',
              'AET is double PET',
              'PET drops to zero whenever soil is wet',
            ],
            correctIndex: 0,
            explanation:
              'When soil moisture is plentiful, plants keep stomata open and the wet surface evaporates at the full rate demanded by the atmosphere (AET ≈ PET).',
            conceptTag: 'PET vs. AET',
          },
          {
            id: 'm3-l2-s6',
            type: 'match',
            prompt: 'Match each condition to its effect on PET or AET.',
            pairs: [
              { left: 'Strong sun & dry wind', right: 'Pushes PET (atmospheric demand) high' },
              { left: 'Parched, dry soil', right: 'Forces AET far below PET' },
              { left: 'Irrigated crop field', right: 'Keeps AET close to PET' },
              { left: 'Closed plant stomata', right: 'Throttles transpiration to save water' },
            ],
            explanation:
              'Distinguishing what the sky demands (PET) from what wet vs. dry ground supplies (AET) unlocks catchment climate behavior.',
            conceptTag: 'PET vs. AET',
          },
          {
            id: 'm3-l2-s7',
            type: 'mcq',
            prompt:
              'Why do plants close their leaf stomata as soil moisture drops during a dry spell?',
            options: [
              'To block rainfall from entering the leaf',
              'To conserve water and prevent hydraulic stress, which sharply lowers AET',
              'To increase solar radiation hitting the soil',
              'To raise Potential Evapotranspiration',
            ],
            correctIndex: 1,
            explanation:
              'Closing stomata protects the plant from drying out, acting as a biological brake that cuts transpiration and lowers AET.',
            conceptTag: 'Stomatal Control',
          },
        ],
      },

      // ---------------------------------------------------------------------
      // M3 Lesson 3: Energy-Limited vs. Water-Limited Regimes
      // ---------------------------------------------------------------------
      {
        id: 'm3-l3',
        moduleId: 'm3',
        order: 3,
        title: 'Energy-Limited vs. Water-Limited Regimes',
        subtitle: 'Why summer ET crashes in dry climates even as PET peaks',
        estimatedMinutes: 3,
        xpReward: 25,
        sourceUrl: COURSE_URL,
        steps: [
          {
            id: 'm3-l3-s1',
            type: 'concept',
            title: 'Two Ceilings on Evapotranspiration',
            body: 'Evaporation needs two ingredients: **water** to vaporize and **energy** to vaporize it. Whichever ingredient is scarcer sets the limit! In an **energy-limited** regime (wet forests, cool winters), water is abundant so sunlight caps ET (**AET ≈ PET**). In a **water-limited** regime (deserts, dry summers), energy is abundant so scarce rain caps ET (**AET ≈ P**).',
            takeaway:
              'Energy-limited: plenty of water, capped by sun (AET ≈ PET). Water-limited: plenty of sun, capped by water (AET ≈ P).',
            diagramId: 'et-energy-water',
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm3-l3-s2',
            type: 'mcq',
            prompt:
              'In July across a Mediterranean hillside, sunshine and PET hit their yearly peak, yet measured AET drops close to zero. Which regime is the basin in?',
            diagramId: 'et-energy-water',
            options: [
              'Energy-limited (not enough sunlight)',
              'Water-limited (soil moisture is exhausted)',
              'Storage-unlimited (aquifers are overflowing)',
              'Interception-dominated (constant heavy drizzle)',
            ],
            correctIndex: 1,
            explanation:
              'Energy is overflowing in July, but months without rain leave the soil dry—putting the basin squarely in the water-limited regime.',
            conceptTag: 'Energy vs. Water Limit',
          },
          {
            id: 'm3-l3-s3',
            type: 'concept',
            title: 'The Seasonal Flip in Mediterranean Climates',
            body: 'One watershed can switch regimes during the year! In winter, rain is plentiful while sun is weak → **energy-limited** (low PET, so low AET). In **spring**, soils are still moist *and* sunlight climbs → **AET peaks!** By midsummer, soils dry out while sun blazes → **water-limited**, and AET plunges even though PET peaks.',
            takeaway:
              'In wet-winter/dry-summer climates, AET peaks in spring when wet soil and rising sunshine overlap!',
            diagramId: 'et-energy-water',
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm3-l3-s4',
            type: 'mcq',
            prompt:
              'In a Mediterranean climate (wet winter, dry summer), when does Actual Evapotranspiration (AET) typically reach its **highest** monthly rate?',
            diagramId: 'et-energy-water',
            options: [
              'Mid-winter (wettest soil, weakest sun)',
              'Spring (still-moist soil overlapping with strong rising sunshine)',
              'Late August (strongest sun, driest soil)',
              'AET stays identical every month of the year',
            ],
            correctIndex: 1,
            explanation:
              'Spring is the sweet spot where winter soil moisture is still available AND solar energy ramps up—before summer drought shuts ET down.',
            conceptTag: 'Seasonal Regime Flip',
          },
          {
            id: 'm3-l3-s5',
            type: 'true-false',
            statement:
              'In a strictly water-limited desert basin, adding more sunlight and hotter temperatures (raising PET) without any extra rainfall will dramatically boost annual Actual Evapotranspiration.',
            diagramId: 'et-energy-water',
            correct: false,
            explanation:
              'You cannot evaporate water that is not there! When water is the bottleneck, raising energy (PET) alone cannot increase annual AET.',
            conceptTag: 'Energy vs. Water Limit',
          },
          {
            id: 'm3-l3-s6',
            type: 'match',
            prompt: 'Classify each landscape or season by its limiting factor.',
            pairs: [
              { left: 'Cloudy, wet winter (P >> PET)', right: 'Energy-limited season' },
              { left: 'Hot, rainless August (PET >> P)', right: 'Water-limited season' },
              { left: 'Soggy tropical rainforest', right: 'Energy-limited climate' },
              { left: 'Semi-arid steppe or desert', right: 'Water-limited climate' },
            ],
            explanation:
              'Comparing water supply (P / soil moisture) against energy demand (PET) immediately reveals which limit governs ET.',
            conceptTag: 'Energy vs. Water Limit',
          },
          {
            id: 'm3-l3-s7',
            type: 'mcq',
            prompt:
              'In a humid, permanently wet (energy-limited) catchment, what would most strongly increase annual Actual Evapotranspiration?',
            diagramId: 'et-energy-water',
            options: [
              'More incoming solar energy and warmer air (higher PET)',
              'Adding even more winter rain onto already saturated ground',
              'Cutting down all trees while keeping soil dry',
              'Increasing wind speed during total darkness at freezing temperatures',
            ],
            correctIndex: 0,
            explanation:
              'When water is already plentiful, energy is the bottleneck—so warmer, sunnier conditions (higher PET) directly raise AET.',
            conceptTag: 'Energy vs. Water Limit',
          },
        ],
      },

      // ---------------------------------------------------------------------
      // M3 Checkpoint: Cumulative M3 + M1–M2 Spaced Review
      // ---------------------------------------------------------------------
      {
        id: 'm3-checkpoint',
        moduleId: 'm3',
        order: 4,
        title: 'Module 3 Checkpoint',
        subtitle: 'ET regimes + cumulative Modules 1–2 review',
        estimatedMinutes: 3,
        xpReward: 50,
        isCheckpoint: true,
        sourceUrl: COURSE_URL,
        steps: [
          {
            id: 'm3-cp-s1',
            type: 'mcq',
            prompt:
              'A brief 2 mm drizzle falls over a dense pine forest, and soil moisture sensors beneath the trees barely budge. Which process explains why?',
            diagramId: 'et-components',
            options: [
              'Canopy interception caught the light rain on needles, where it evaporated back to the air',
              'Pine trees converted the rain into groundwater instantly',
              'Stomata pushed water downward into the river',
              'Return period probability stopped the rain from wetting leaves',
            ],
            correctIndex: 0,
            explanation:
              'Forest canopies easily hold a couple millimeters of water on foliage; in light showers, interception evaporates before reaching the soil.',
            conceptTag: 'Canopy Interception',
          },
          {
            id: 'm3-cp-s2',
            type: 'true-false',
            statement:
              'Over a dry watershed, Actual Evapotranspiration (AET) routinely exceeds Potential Evapotranspiration (PET).',
            diagramId: 'et-pet-vs-aet',
            correct: false,
            explanation:
              'AET ≤ PET is a hard physical rule: PET is the upper ceiling set by atmospheric energy demand, and dry soil pushes AET below it.',
            conceptTag: 'PET vs. AET',
          },
          {
            id: 'm3-cp-s3',
            type: 'mcq',
            prompt:
              'Why does Actual Evapotranspiration (AET) dip sharply in midsummer across Mediterranean landscapes even though PET reaches its yearly maximum?',
            diagramId: 'et-energy-water',
            options: [
              'Sunlight disappears in midsummer',
              'The watershed switches into a water-limited regime as soil moisture runs dry',
              'Plants open their stomata wider to stop evaporation',
              'Summer rainfall is too heavy for leaves to intercept',
            ],
            correctIndex: 1,
            explanation:
              'Hot summer sun drives huge atmospheric thirst (PET), but with no rain to refill soil moisture, water supply limits AET.',
            conceptTag: 'Seasonal Regime Flip',
          },
          {
            id: 'm3-cp-s4',
            type: 'mcq',
            prompt:
              'An unusually wet winter delivers extra rain to a water-limited semi-arid catchment. What happens to its annual Actual Evapotranspiration (AET)?',
            diagramId: 'et-energy-water',
            options: [
              'AET increases because extra water unlocks part of the huge unmet atmospheric demand (PET)',
              'AET drops to zero because clouds cool the entire year',
              'AET cannot change because water-limited basins only respond to sunshine',
              'PET automatically shrinks to match the old rainfall',
            ],
            correctIndex: 0,
            explanation:
              'In a water-limited basin, plenty of energy is already waiting—so extra water supply directly allows more actual evapotranspiration.',
            conceptTag: 'Energy vs. Water Limit',
          },
          {
            id: 'm3-cp-s5',
            type: 'mcq',
            prompt:
              '[M1 Review] Over a 30-year average (ΔS ≈ 0), an arid catchment receives P = 250 mm/yr and loses ET = 230 mm/yr. What is its average annual streamflow Q?',
            diagramId: 'water-budget-box',
            options: ['20 mm/yr', '230 mm/yr', '250 mm/yr', '480 mm/yr'],
            correctIndex: 0,
            explanation:
              'From P = ET + Q (with long-term ΔS ≈ 0): Q = 250 − 230 = 20 mm/yr. Notice how ET consumes 92% of rain in dry climates!',
            conceptTag: 'Water Balance',
          },
          {
            id: 'm3-cp-s6',
            type: 'mcq',
            prompt:
              '[M2 Review] A culvert is designed to safely handle a 25-year storm. What is the probability that this storm size is equaled or exceeded in any single year?',
            diagramId: 'return-period-curve',
            options: ['25%', '10%', '4%', '1%'],
            correctIndex: 2,
            explanation:
              'Annual exceedance probability is p = 1 / T = 1 / 25 = 0.04, which is a 4% chance every single year.',
            conceptTag: 'Return Period',
          },
          {
            id: 'm3-cp-s7',
            type: 'match',
            prompt: 'Tie together core ideas from Modules 1, 2, and 3!',
            pairs: [
              { left: 'PET', right: 'Atmospheric vapor demand (energy limit)' },
              { left: 'AET', right: 'Actual vapor leaving soil & plants' },
              { left: 'Return period T = 1/p', right: 'Inverse of annual storm exceedance odds' },
              { left: 'Long-term P ≈ ET + Q', right: 'Catchment mass balance when ΔS ≈ 0' },
            ],
            explanation:
              'Awesome synthesis! You now understand how incoming rain, return-period extremes, and ET limits drive a watershed’s budget.',
            conceptTag: 'Core Hydrology Synthesis',
          },
        ],
      },
    ],
  },
];
