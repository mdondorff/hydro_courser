import type { CourseModule } from '../types/course';

const COURSE_URL = 'https://yairmau.com/surface-hydrology/';

export const modules4to6: CourseModule[] = [
  {
    id: 'm4',
    number: 4,
    title: 'Infiltration & Soil Water',
    shortTitle: 'Infiltration',
    description:
      'Discover how soil pores drink rain, why soaking slows over time, and when rain beats the ground to trigger runoff.',
    watershedLayer: 'infiltration',
    accentColor: '#B45309',
    badgeId: 'badge-m4',
    badgeTitle: 'Soil Explorer',
    badgeDescription:
      'Mastered how soil texture, antecedent moisture, and rainfall intensity control infiltration and runoff.',
    sourceUrl: COURSE_URL,
    lessons: [
      {
        id: 'm4-l1',
        moduleId: 'm4',
        order: 1,
        title: 'How Soil Drinks Rain',
        subtitle: 'Pores, sand vs. loam vs. clay, and initial dryness',
        estimatedMinutes: 2,
        xpReward: 25,
        sourceUrl: COURSE_URL,
        steps: [
          {
            id: 'm4-l1-s1',
            type: 'concept',
            title: 'Soil Is a Sponge Made of Pores',
            body: 'Rain enters the ground through tiny gaps between mineral grains called pores. Sand has wide, connected highways so water drains fast; clay has microscopic mazes that let water in very slowly but cling to it tightly. Loam mixes both—draining well while still feeding plant roots.',
            takeaway:
              'Big connected pores (sand) mean fast infiltration; tiny pores (clay) mean slow entry and strong water retention.',
            diagramId: 'soil-textures',
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm4-l1-s2',
            type: 'mcq',
            prompt:
              'A sudden cloudburst hits three dry, bare plots: coarse sand, silt loam, and dense clay. Which plot lets rainwater soak in fastest?',
            diagramId: 'soil-textures',
            options: [
              'Coarse sand, because its large connected pores drain rapidly',
              'Dense clay, because its tiny grains pack closer together',
              'All three soak at the exact same speed when dry',
              'Silt loam, because clay and sand repel water',
            ],
            correctIndex: 0,
            explanation:
              'Even though clay has lots of tiny pores, water struggles to squeeze through them. Coarse sand has wide, well-connected pore channels that let water rush downward.',
            conceptTag: 'Soil Texture & Infiltration',
          },
          {
            id: 'm4-l1-s3',
            type: 'true-false',
            statement:
              'Clay can actually hold more total pore volume than sand, yet rainwater still infiltrates into clay much more slowly.',
            correct: true,
            explanation:
              'True! Porosity (total empty space) is not the same as permeability (how easily water flows). Clay has abundant microscopic pores, but high friction keeps flow very slow.',
            conceptTag: 'Porosity vs. Permeability',
          },
          {
            id: 'm4-l1-s4',
            type: 'concept',
            title: 'Dry Sponge vs. Soaked Sponge',
            body: 'Two forces pull rain into soil: gravity pulls straight down, and capillary suction pulls water into empty dry pores—just like a paper towel dipping into a spill. When soil is bone-dry, capillary suction is fierce. When pores are already wet from yesterday’s storm, that pull fades.',
            takeaway:
              'Antecedent soil moisture matters: drier soil drinks faster at first than already-wet soil.',
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm4-l1-s5',
            type: 'mcq',
            prompt:
              'Two identical loam hillsides receive the same 20-minute shower. Hill A was dry for three weeks; Hill B was soaked yesterday. Which absorbs rain faster at the start?',
            options: [
              'Hill B, because wet soil pulls new water in faster',
              'Hill A, because dry pores exert strong capillary suction and have more room',
              'Both absorb at the exact same rate because they have identical loam',
              'Neither absorbs water until the sun comes out',
            ],
            correctIndex: 1,
            explanation:
              'Dry soil has abundant empty pore space and strong capillary pull. Hill B’s pores are already partly full, reducing both space and suction.',
            conceptTag: 'Antecedent Soil Moisture',
          },
          {
            id: 'm4-l1-s6',
            type: 'match',
            prompt: 'Match each soil type or condition to how it handles rain:',
            pairs: [
              { left: 'Sandy soil', right: 'Fast drainage, low water storage' },
              { left: 'Clay soil', right: 'Slow entry, clings tightly to moisture' },
              { left: 'Loam soil', right: 'Balanced drainage and root-zone storage' },
              { left: 'Compacted trail', right: 'Crushed pores, rain puddles quickly' },
            ],
            explanation:
              'Pore size and connectivity govern how fast rain enters and how much water stays available to plants.',
            conceptTag: 'Soil Pore Behavior',
          },
          {
            id: 'm4-l1-s7',
            type: 'true-false',
            statement:
              'Compacting a field with heavy machinery crushes large pores and sharply reduces how fast rain can infiltrate.',
            correct: true,
            explanation:
              'True! Large macropores (from roots, worms, and loose aggregates) act as express lanes for rain. Compaction collapses them, increasing puddling and runoff.',
            conceptTag: 'Soil Compaction',
          },
        ],
      },
      {
        id: 'm4-l2',
        moduleId: 'm4',
        order: 2,
        title: 'Infiltration Capacity Over Time',
        subtitle: 'The Horton curve: fast start, steady finish',
        estimatedMinutes: 3,
        xpReward: 25,
        sourceUrl: COURSE_URL,
        steps: [
          {
            id: 'm4-l2-s1',
            type: 'concept',
            title: 'The Horton Curve: Why Soaking Slows Down',
            body: 'Infiltration capacity f(t) is the maximum rate soil can drink water at any moment during a storm. At the start, dry topsoil pulls water in rapidly (f₀). As the wetting front moves deeper and surface pores fill, capillary suction weakens and capacity drops smoothly toward a steady floor (f_c).',
            takeaway:
              'Infiltration capacity starts high when soil is dry and decays toward a steady gravity-driven rate as soil wets.',
            diagramId: 'infiltration-curve',
            equation: {
              formula: 'f(t): f₀  →  f_c',
              intuition:
                'Maximum soaking rate begins high (suction + gravity) and settles to a constant steady rate (gravity alone).',
            },
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm4-l2-s2',
            type: 'mcq',
            prompt:
              'Look at the Horton infiltration curve. Why does infiltration capacity decline as a storm continues?',
            diagramId: 'infiltration-curve',
            options: [
              'Gravity gets weaker during a rainstorm',
              'Upper soil pores fill up, weakening capillary suction until gravity dominates',
              'Raindrops freeze inside the pores',
              'Evaporation reverses the flow of water back upward',
            ],
            correctIndex: 1,
            explanation:
              'Early in the storm, dry topsoil creates a sharp moisture gradient and strong capillary pull. As the top layer saturates, that extra pull fades and only gravity drives steady percolation.',
            conceptTag: 'Horton Infiltration Curve',
          },
          {
            id: 'm4-l2-s3',
            type: 'true-false',
            diagramId: 'infiltration-curve',
            statement:
              'During a long steady storm, a soil’s infiltration capacity normally drops all the way to zero.',
            correct: false,
            explanation:
              'False! Unless the soil hits an impermeable bedrock barrier or rising water table, capacity levels off at a positive steady rate (f_c) powered by gravity draining water downward.',
            conceptTag: 'Steady-State Infiltration',
          },
          {
            id: 'm4-l2-s4',
            type: 'concept',
            title: 'Capacity Is a Speed Limit, Not Always the Actual Speed',
            body: 'Think of infiltration capacity f(t) as the soil’s maximum speed limit. If a light drizzle falls at 5 mm/hr on soil that could absorb 25 mm/hr, the actual infiltration rate is simply 5 mm/hr—soil cannot drink rain that has not fallen! Water only puddles when rainfall tries to exceed the speed limit.',
            takeaway:
              'Actual infiltration equals the smaller of two numbers: rainfall intensity (i) or infiltration capacity f(t).',
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm4-l2-s5',
            type: 'mcq',
            prompt:
              'A forest soil has an infiltration capacity of 22 mm/hr, and a steady gentle rain falls at 6 mm/hr. What is the actual infiltration rate?',
            options: ['22 mm/hr', '16 mm/hr', '6 mm/hr', '28 mm/hr'],
            correctIndex: 2,
            explanation:
              'Soil can only absorb as much water as arrives at the surface. Because 6 mm/hr is below the 22 mm/hr limit, all 6 mm/hr infiltrates with zero puddling.',
            conceptTag: 'Actual vs. Potential Infiltration',
          },
          {
            id: 'm4-l2-s6',
            type: 'mcq',
            prompt:
              'A second rainstorm hits the same field just 2 hours after a soaking rain. How does its starting infiltration capacity (f₀) compare to the first storm?',
            options: [
              'Higher, because wet soil is slippery',
              'Lower, because the upper pores are already partly filled with water',
              'Identical, because soil texture did not change',
              'Negative, because water flows back into the clouds',
            ],
            correctIndex: 1,
            explanation:
              'Because the soil is already damp, you begin farther down the Horton curve with a noticeably lower initial capacity.',
            conceptTag: 'Antecedent Moisture & Horton Curve',
          },
          {
            id: 'm4-l2-s7',
            type: 'match',
            prompt: 'Match each infiltration term to its physical meaning:',
            pairs: [
              { left: 'Initial capacity (f₀)', right: 'Fast peak soaking rate on dry soil' },
              { left: 'Steady capacity (f_c)', right: 'Constant gravity-driven floor in wet soil' },
              { left: 'Capillary suction', right: 'Dry-pore pull that fades as soil wets' },
              { left: 'Actual infiltration rate', right: 'The smaller of rain intensity or capacity' },
            ],
            explanation:
              'Separating potential capacity f(t) from actual supply (rain intensity i) is the key to predicting when puddles form.',
            conceptTag: 'Horton Curve Components',
          },
        ],
      },
      {
        id: 'm4-l3',
        moduleId: 'm4',
        order: 3,
        title: 'When Rain Beats the Soil',
        subtitle: 'Infiltration-excess vs. saturation-excess runoff',
        estimatedMinutes: 3,
        xpReward: 25,
        sourceUrl: COURSE_URL,
        steps: [
          {
            id: 'm4-l3-s1',
            type: 'concept',
            title: 'Two Pathways to Surface Runoff',
            body: 'Overland flow happens in two classic ways. First, Infiltration-Excess (Hortonian) runoff occurs when rain falls harder than the ground can drink (i > f)—common in intense semi-arid thunderstorms or on paved streets. Second, Saturation-Excess (Dunne) runoff occurs when the water table rises to the surface: the soil bucket is 100% full, so even gentle mist runs right off.',
            takeaway:
              'Hortonian runoff = rain beats the surface speed limit; Saturation-excess runoff = the underground bucket is already overflowing.',
            diagramId: 'runoff-mechanisms',
            equation: {
              formula: 'i > f(t)  →  Surface Runoff',
              intuition:
                'When rainfall intensity outpaces infiltration capacity, the leftover water ponds and flows downhill.',
            },
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm4-l3-s2',
            type: 'mcq',
            prompt:
              'A fierce 15-minute desert thunderstorm dumps 45 mm/hr onto dry, sun-crusted soil whose capacity is only 10 mm/hr, sparking a flash flood. Which runoff mechanism is this?',
            diagramId: 'runoff-mechanisms',
            options: [
              'Saturation-excess (Dunne) runoff',
              'Infiltration-excess (Hortonian) runoff',
              'Deep groundwater baseflow',
              'Potential evapotranspiration',
            ],
            correctIndex: 1,
            explanation:
              'The soil underneath is still dry, not full! Runoff formed purely because intense rainfall (45 mm/hr) overwhelmed the crusted surface capacity (10 mm/hr).',
            conceptTag: 'Hortonian Runoff',
          },
          {
            id: 'm4-l3-s3',
            type: 'true-false',
            diagramId: 'runoff-mechanisms',
            statement:
              'Saturation-excess runoff can happen even during a very gentle drizzle if the valley-bottom soil is completely full of groundwater.',
            correct: true,
            explanation:
              'True! When the water table touches the land surface, there is zero empty pore space left. Any raindrop landing on that saturated zone becomes immediate runoff, no matter how gently it falls.',
            conceptTag: 'Saturation-Excess Runoff',
          },
          {
            id: 'm4-l3-s4',
            type: 'concept',
            title: 'Reading the Crossover Point on the Curve',
            body: 'Imagine drawing a flat horizontal line for steady rainfall intensity (i) across the falling Horton curve f(t). Early in the storm, f(t) sits above i, so 100% of rain soaks in. The instant f(t) drops below i (ponding time), water begins to pool—and the shaded area between the rain line and the curve below it is your surface runoff!',
            takeaway:
              'Runoff does not always start at minute zero; it begins the moment falling infiltration capacity dips below rainfall intensity.',
            diagramId: 'infiltration-curve',
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm4-l3-s5',
            type: 'mcq',
            prompt:
              'Steady rain at 15 mm/hr falls on dry loam whose capacity starts at 40 mm/hr and levels off at 8 mm/hr. What happens during the storm?',
            diagramId: 'infiltration-curve',
            options: [
              'Surface runoff starts immediately at minute zero',
              'No runoff ever forms because 40 mm/hr is greater than 15 mm/hr',
              'All rain infiltrates at first; once capacity dips below 15 mm/hr, surface runoff begins',
              'Infiltration stops completely after 5 minutes',
            ],
            correctIndex: 2,
            explanation:
              'Because i (15 mm/hr) sits between f₀ (40) and f_c (8), the soil handles all the rain early on, then crosses the ponding threshold and generates runoff once f(t) falls below 15 mm/hr.',
            conceptTag: 'Ponding Time & Runoff Threshold',
          },
          {
            id: 'm4-l3-s6',
            type: 'match',
            prompt: 'Match each real-world scene to its dominant water pathway:',
            pairs: [
              { left: 'Desert cloudburst on crusted soil', right: 'Infiltration-excess runoff' },
              { left: 'Light drizzle on a waterlogged valley bog', right: 'Saturation-excess runoff' },
              { left: 'Asphalt parking lot in a storm', right: 'Impervious surface runoff' },
              { left: 'Gentle rain on deep dry sand', right: 'Full infiltration & recharge' },
            ],
            explanation:
              'Spotting whether the bottleneck is the soil surface (Horton) or the full underground bucket (Dunne) lets hydrologists predict where floods start.',
            conceptTag: 'Runoff Mechanisms',
          },
          {
            id: 'm4-l3-s7',
            type: 'true-false',
            statement:
              'Paving a hillside with concrete raises infiltration capacity and lowers the chance of Hortonian runoff.',
            correct: false,
            explanation:
              'False! Concrete drives infiltration capacity near zero, guaranteeing that almost every rainstorm exceeds capacity and rushes off as Hortonian runoff.',
            conceptTag: 'Impervious Surfaces',
          },
        ],
      },
      {
        id: 'm4-checkpoint',
        moduleId: 'm4',
        order: 4,
        title: 'Module 4 Checkpoint',
        subtitle: 'Infiltration mastery + review of Modules 1–3',
        estimatedMinutes: 3,
        xpReward: 50,
        isCheckpoint: true,
        sourceUrl: COURSE_URL,
        steps: [
          {
            id: 'm4-cp-s1',
            type: 'mcq',
            prompt:
              'On the Horton curve, why does infiltration capacity level off at a steady positive rate (f_c) instead of falling to zero?',
            diagramId: 'infiltration-curve',
            options: [
              'Wind blows water sideways across the field',
              'Gravity continues pulling water downward through saturated pores at a steady pace',
              'Soil grains dissolve during long storms',
              'Plants immediately drink 100% of the rain',
            ],
            correctIndex: 1,
            explanation:
              'Once capillary suction fades in the wetted topsoil, gravity still drives steady downward percolation at the soil’s saturated rate f_c.',
            conceptTag: 'Horton Infiltration Curve',
          },
          {
            id: 'm4-cp-s2',
            type: 'true-false',
            diagramId: 'runoff-mechanisms',
            statement:
              'If groundwater fills valley soil all the way to the surface, even a gentle 2 mm/hr drizzle produces saturation-excess runoff.',
            correct: true,
            explanation:
              'True! When the soil bucket is completely full, no extra rain can enter regardless of how light the rainfall intensity is.',
            conceptTag: 'Saturation-Excess Runoff',
          },
          {
            id: 'm4-cp-s3',
            type: 'mcq',
            prompt:
              '[Module 1 Review] In the watershed mass balance P = ET + Q + ΔS, when rain soaks rapidly into dry soil during a shower without leaving as streamflow yet, what happens to storage ΔS?',
            diagramId: 'water-budget-box',
            options: [
              'Storage increases (ΔS > 0) as soil pores fill with water',
              'Storage drops below zero (ΔS < 0)',
              'Storage must always equal zero during a storm',
              'Precipitation P turns directly into Q without touching storage',
            ],
            correctIndex: 0,
            explanation:
              'During an individual storm, infiltrating water temporarily builds up soil moisture storage (ΔS > 0) before later draining to streams or evaporating.',
            conceptTag: 'Mass Balance & Storage',
          },
          {
            id: 'm4-cp-s4',
            type: 'mcq',
            prompt:
              '[Module 2 Review] A town culvert is sized for a "50-year storm." What is the chance of that storm size being equaled or exceeded in any single year?',
            diagramId: 'return-period-curve',
            options: ['50% per year', '2% per year (1 in 50)', '0.5% per year', '0% for the next 49 years after it happens'],
            correctIndex: 1,
            explanation:
              'Return period T and annual exceedance probability p are reciprocals: p = 1/T = 1/50 = 2% every year.',
            conceptTag: 'Return Periods',
          },
          {
            id: 'm4-cp-s5',
            type: 'mcq',
            prompt:
              '[Module 3 Review] During a hot, bone-dry Mediterranean summer when topsoil has dried out, how does actual evapotranspiration (AET) compare to potential ET (PET)?',
            diagramId: 'et-pet-vs-aet',
            options: [
              'AET is much higher than PET',
              'AET equals PET all summer long',
              'AET drops far below PET because dry soil creates a water-limited regime',
              'PET drops to zero because there is no rain',
            ],
            correctIndex: 2,
            explanation:
              'Intense sun drives high atmospheric demand (PET), but without soil moisture to supply vapor, actual ET falls sharply below PET.',
            conceptTag: 'PET vs. AET',
          },
          {
            id: 'm4-cp-s6',
            type: 'mcq',
            prompt:
              'Which land-surface change most dramatically increases the risk of infiltration-excess (Hortonian) runoff during a heavy summer downpour?',
            diagramId: 'soil-textures',
            options: [
              'Adding loose organic mulch and deep roots',
              'Compacting or crusting the topsoil so infiltration capacity drops below storm intensity',
              'Replacing clay with coarse gravel',
              'Lowering the water table by 10 meters',
            ],
            correctIndex: 1,
            explanation:
              'Compaction or surface crusting slashes f(t) at the ground surface, making it much easier for intense rain (i) to outpace infiltration.',
            conceptTag: 'Hortonian Runoff Drivers',
          },
          {
            id: 'm4-cp-s7',
            type: 'match',
            prompt: 'Connect each core hydrology idea (Modules 1–4) to its physical driver:',
            pairs: [
              { left: 'Fast initial soaking (f₀)', right: 'Capillary pull into dry pores' },
              { left: 'Steady soaking (f_c)', right: 'Gravity draining saturated pores' },
              { left: 'Water-limited ET', right: 'Dry soil restricts vapor supply' },
              { left: 'Flux vs. Storage', right: 'Rate over time vs. volume held' },
            ],
            explanation:
              'Everything in hydrology connects: soil pores bridge rainfall inputs (M2), storage (M1), evapotranspiration (M3), and runoff generation (M4).',
            conceptTag: 'Cumulative Synthesis M1–M4',
          },
        ],
      },
    ],
  },
  {
    id: 'm5',
    number: 5,
    title: 'Streamflow & Runoff Generation',
    shortTitle: 'Streamflow',
    description:
      'Read a river’s storm hydrograph, compare concrete cities to forest sponges in Python, and stack storms with the Unit Hydrograph.',
    watershedLayer: 'streamflow',
    accentColor: '#0284C7',
    badgeId: 'badge-m5',
    badgeTitle: 'River Navigator',
    badgeDescription:
      'Decoded storm hydrographs, urban vs. forested flood responses, Pandas time-series analysis, and Unit Hydrograph superposition.',
    sourceUrl: COURSE_URL,
    lessons: [
      {
        id: 'm5-l1',
        moduleId: 'm5',
        order: 1,
        title: 'Anatomy of a Storm Hydrograph',
        subtitle: 'Rising limb, peak flow, lag time, and baseflow',
        estimatedMinutes: 3,
        xpReward: 25,
        sourceUrl: COURSE_URL,
        steps: [
          {
            id: 'm5-l1-s1',
            type: 'concept',
            title: 'A River’s Heartbeat During a Storm',
            body: 'A storm hydrograph plots river discharge Q (flow volume per second, like m³/s) over time right below the storm’s rainfall bars. Watch the three acts: a steep rising limb as runoff rushes into channels, the peak discharge (Q_p) at the flood crest, and a gentler recession limb as the watershed slowly drains.',
            takeaway:
              'A hydrograph turns a rainstorm into a recognizable wave: steep rise, cresting peak, and slow draining tail.',
            diagramId: 'storm-hydrograph',
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm5-l1-s2',
            type: 'mcq',
            prompt:
              'On a storm hydrograph, what does "lag time" measure?',
            diagramId: 'storm-hydrograph',
            options: [
              'How long the river stays completely dry between storms',
              'The delay between the center of the rainfall and the peak river discharge',
              'The time it takes raindrops to fall from a cloud to the ground',
              'The difference between winter and summer water temperature',
            ],
            correctIndex: 1,
            explanation:
              'Lag time captures how quickly a watershed routes water from hillslopes to the outlet gauge—short lag means a fast, flashy flood response.',
            conceptTag: 'Hydrograph Lag Time',
          },
          {
            id: 'm5-l1-s3',
            type: 'true-false',
            diagramId: 'storm-hydrograph',
            statement:
              'A river hits its peak flood discharge at the exact instant the first raindrops touch the watershed.',
            correct: false,
            explanation:
              'False! Water takes minutes to days to travel across land, through soil, and down tributaries, producing a clear lag time after rainfall begins.',
            conceptTag: 'Catchment Travel Time',
          },
          {
            id: 'm5-l1-s4',
            type: 'concept',
            title: 'Quickflow Rides on Top of Baseflow',
            body: 'Many rivers keep flowing weeks after rain stops because slow groundwater seepage feeds steady baseflow. During a storm, fast overland and shallow subsurface water adds a temporary bump called quickflow (direct storm runoff) riding directly on top of that baseflow.',
            takeaway:
              'Total streamflow = slow, steady baseflow from groundwater + fast storm quickflow.',
            diagramId: 'storm-hydrograph',
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm5-l1-s5',
            type: 'mcq',
            prompt:
              'Why is a hydrograph’s recession limb almost always longer and gentler than its steep rising limb?',
            diagramId: 'storm-hydrograph',
            options: [
              'Rain always falls slower at the end of a storm',
              'Water stored in soils and shallow groundwater drains out gradually long after rain ends',
              'River gauges slow down after measuring a flood',
              'Evaporation adds extra water during the recession',
            ],
            correctIndex: 1,
            explanation:
              'Surface runoff arrives in a sudden rush (steep rise), while water temporarily banked in soil and groundwater leaks back to the channel slowly (long tail).',
            conceptTag: 'Recession Limb & Storage',
          },
          {
            id: 'm5-l1-s6',
            type: 'match',
            prompt: 'Match each part of a storm hydrograph to what it reveals:',
            pairs: [
              { left: 'Rising limb', right: 'Rapid surge of storm water entering streams' },
              { left: 'Peak discharge', right: 'Highest flow rate reached during the flood' },
              { left: 'Recession limb', right: 'Slow release of water stored in the basin' },
              { left: 'Baseflow', right: 'Steady groundwater feed between storms' },
            ],
            explanation:
              'Reading each curve segment tells you both how intense the storm rush was and how much water the basin stores underground.',
            conceptTag: 'Hydrograph Anatomy',
          },
          {
            id: 'm5-l1-s7',
            type: 'true-false',
            statement:
              'The total area underneath a discharge-versus-time hydrograph equals the total volume of water that passed the stream gauge.',
            correct: true,
            explanation:
              'True! Multiplying discharge (m³/s) by time (s) yields cubic meters (m³)—the total water volume delivered by the watershed.',
            conceptTag: 'Discharge Volume Intuition',
          },
        ],
      },
      {
        id: 'm5-l2',
        moduleId: 'm5',
        order: 2,
        title: 'Landscapes Shape Floods',
        subtitle: 'Urban concrete vs. forest sponges + Pandas flow analysis',
        estimatedMinutes: 3,
        xpReward: 25,
        includesPython: true,
        sourceUrl: COURSE_URL,
        steps: [
          {
            id: 'm5-l2-s1',
            type: 'concept',
            title: 'Concrete Channels vs. Forest Sponges',
            body: 'Drop the exact same storm onto two neighboring basins. The forested basin slows raindrops with leaves, soaks water into loose soil, and releases a low, wide, delayed hydrograph. The urbanized basin—coated in roofs, asphalt, and smooth storm pipes—fires water straight to the stream: tiny lag time, towering flood peak, and starved groundwater.',
            takeaway:
              'Urbanization makes hydrographs "flashy": shorter lag time, sharper and higher peaks, and often lower dry-season baseflow.',
            diagramId: 'urban-vs-forest-hydrograph',
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm5-l2-s2',
            type: 'mcq',
            prompt:
              'A forested watershed is heavily paved into suburbs with storm sewers. How does its hydrograph change for the same rainstorm?',
            diagramId: 'urban-vs-forest-hydrograph',
            options: [
              'Longer lag time and a flatter, lower peak',
              'Shorter lag time and a much taller, sharper flood peak',
              'No change in peak, only warmer water',
              'Streamflow drops to zero during storms',
            ],
            correctIndex: 1,
            explanation:
              'Impervious surfaces block infiltration and smooth drainage pipes speed runoff to the outlet, compressing more water into a shorter, higher flood wave.',
            conceptTag: 'Urban vs. Forest Hydrographs',
          },
          {
            id: 'm5-l2-s3',
            type: 'true-false',
            diagramId: 'urban-vs-forest-hydrograph',
            statement:
              'Paving a watershed usually boosts dry-season baseflow because storm drains deliver extra water to deep groundwater.',
            correct: false,
            explanation:
              'False! Pavement prevents rain from soaking into the ground, starving aquifer recharge and often lowering dry-weather baseflow.',
            conceptTag: 'Urbanization & Baseflow',
          },
          {
            id: 'm5-l2-s4',
            type: 'concept',
            title: 'Reading Flood Peaks & Trends in Pandas',
            body: 'Hydrologists often explore years of stream gauge records in Python with Pandas. A rolling average smooths noisy storm spikes to expose slow seasonal flow, while .max() and .idxmax() pinpoint the single biggest flood crest and the exact day it struck.',
            takeaway:
              'Use .rolling(...).mean() to see smooth seasonal trends, and .max() / .idxmax() to locate extreme flood peaks.',
            diagramId: 'pandas-timeseries',
            codeSnippet: {
              title: 'Smoothing Flow & Finding Flood Peaks',
              code: "df['Q_7d'] = df['Q'].rolling('7D').mean()\npeak_flow = df['Q'].max()\npeak_day  = df['Q'].idxmax()",
              caption:
                'Three lines reveal both the smoothed 7-day trend and the exact magnitude and timestamp of the highest flood.',
            },
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm5-l2-s5',
            type: 'mcq',
            prompt:
              'Read this 2-line Pandas snippet on an hourly discharge series df["Q"]. What does it calculate?',
            codeSnippet:
              "q_daily = df['Q'].resample('D').max()\nweekly_peaks = q_daily.rolling(7).mean()",
            options: [
              'The single lowest flow recorded all year',
              'A 7-day moving average of daily maximum streamflow',
              'Total annual precipitation in millimeters',
              'The exact number of rainy days in a month',
            ],
            correctIndex: 1,
            explanation:
              "resample('D').max() grabs each day's highest hourly flow, and .rolling(7).mean() computes a smooth 7-day moving average of those daily peaks.",
            conceptTag: 'Pandas Rolling & Resampling',
          },
          {
            id: 'm5-l2-s6',
            type: 'mcq',
            prompt:
              'Two nearby gauges record the same storm in Pandas Series urban_Q and forest_Q. If peak_ratio evaluates to 3.2, what happened physically?',
            codeSnippet: 'peak_ratio = urban_Q.max() / forest_Q.max()',
            options: [
              'The forested river peaked 3.2 times higher than the urban river',
              'The urban river peaked 3.2 times higher than the forested river',
              'It rained 3.2 hours longer over the forest',
              'The urban river carried 3.2 times less total flow',
            ],
            correctIndex: 1,
            explanation:
              'Dividing urban peak discharge by forest peak discharge gives a ratio of 3.2, showing how dramatically impervious cover amplifies peak flood height.',
            conceptTag: 'Comparing Hydrographs in Pandas',
          },
          {
            id: 'm5-l2-s7',
            type: 'match',
            prompt: 'Match each landscape trait or Pandas tool to its meaning:',
            pairs: [
              { left: 'Dense forest & deep soil', right: 'Long lag time, muted flood peak' },
              { left: 'Asphalt & storm sewers', right: 'Short lag time, flashy tall peak' },
              { left: "df['Q'].idxmax()", right: 'Timestamp of the biggest flood peak' },
              { left: "df['Q'].rolling('7D').mean()", right: 'Smoothed 7-day streamflow curve' },
            ],
            explanation:
              'Combining physical landscape intuition with quick Pandas summaries lets you spot flashiness directly in gauge data.',
            conceptTag: 'Landscape & Data Literacy',
          },
        ],
      },
      {
        id: 'm5-l3',
        moduleId: 'm5',
        order: 3,
        title: 'The Unit Hydrograph Idea',
        subtitle: 'Scaling and stacking storms with linearity',
        estimatedMinutes: 3,
        xpReward: 25,
        sourceUrl: COURSE_URL,
        steps: [
          {
            id: 'm5-l3-s1',
            type: 'concept',
            title: 'A Watershed’s Signature Fingerprint',
            body: 'How do hydrologists forecast a flood from tomorrow’s rain? The Unit Hydrograph (UH) is a basin’s signature quickflow wave for exactly 1 unit (e.g., 10 mm or 1 cm) of effective rainfall over a set duration. Because basin shape and slope stay fixed, bigger storms simply scale that shape up proportionally!',
            takeaway:
              'Proportionality rule: double the effective rainfall over the same duration, and the quickflow hydrograph doubles in height.',
            diagramId: 'unit-hydrograph',
            equation: {
              formula: 'Q_storm(t) = Σ P_eff · UH(t)',
              intuition:
                'Scale the watershed’s unit wave by each burst of effective rain, then add overlapping waves together.',
            },
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm5-l3-s2',
            type: 'mcq',
            prompt:
              'A basin’s 1-hour Unit Hydrograph (for 10 mm of effective rain) peaks at 20 m³/s at hour 3. By proportionality, what quickflow peak does 30 mm of effective rain in 1 hour produce?',
            diagramId: 'unit-hydrograph',
            options: [
              '20 m³/s at hour 9',
              '60 m³/s at hour 3',
              '30 m³/s at hour 1',
              '200 m³/s at hour 6',
            ],
            correctIndex: 1,
            explanation:
              '30 mm is 3× the unit depth (10 mm), so every point on the quickflow hydrograph triples in height (3 × 20 = 60 m³/s) while keeping the same timing (hour 3).',
            conceptTag: 'Unit Hydrograph Proportionality',
          },
          {
            id: 'm5-l3-s3',
            type: 'true-false',
            diagramId: 'unit-hydrograph',
            statement:
              '"Effective rainfall" includes every raindrop caught in a gauge—even the water that infiltrated into soil or evaporated.',
            correct: false,
            explanation:
              'False! Effective rainfall is ONLY the runoff-producing slice that becomes storm quickflow (total rain minus infiltration and other losses).',
            conceptTag: 'Effective Rainfall',
          },
          {
            id: 'm5-l3-s4',
            type: 'concept',
            title: 'Stacking Back-to-Back Storms (Superposition)',
            body: 'Real storms rarely stop after one hour. With the superposition rule, two consecutive 1-hour bursts act like transparent waves: draw the first storm’s scaled hydrograph, slide the second storm’s wave right by 1 hour, and simply add their heights together at every hour!',
            takeaway:
              'Superposition lets you build complex multi-hour flood curves by shifting and adding individual unit waves.',
            diagramId: 'unit-hydrograph',
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm5-l3-s5',
            type: 'mcq',
            prompt:
              'Two back-to-back 1-hour storms hit a catchment. At hour 3, Storm 1 contributes 20 m³/s of quickflow and Storm 2 contributes 12 m³/s. What is the combined quickflow at hour 3?',
            diagramId: 'unit-hydrograph',
            options: ['8 m³/s', '16 m³/s', '32 m³/s', '240 m³/s'],
            correctIndex: 2,
            explanation:
              'By linear superposition, overlapping quickflow waves add directly at each time step: 20 + 12 = 32 m³/s.',
            conceptTag: 'Unit Hydrograph Superposition',
          },
          {
            id: 'm5-l3-s6',
            type: 'mcq',
            prompt:
              'The Unit Hydrograph treats a watershed as a steady linear system. When is that simple assumption most likely to break down?',
            options: [
              'During a moderate uniform storm over an unchanged valley',
              'When heavy urbanization paves over the basin or extreme floods spill onto wide floodplains',
              'When rain is measured in millimeters instead of centimeters',
              'When baseflow is subtracted before modeling',
            ],
            correctIndex: 1,
            explanation:
              'Major land-use changes alter the basin’s fingerprint, and huge overbank floods change water speed—both violate linear time-invariance.',
            conceptTag: 'Unit Hydrograph Limits',
          },
          {
            id: 'm5-l3-s7',
            type: 'match',
            prompt: 'Match each Unit Hydrograph concept to its plain-English rule:',
            pairs: [
              { left: 'Effective rainfall', right: 'Portion of rain that becomes quickflow' },
              { left: 'Proportionality', right: '2× rain depth gives 2× quickflow height' },
              { left: 'Superposition', right: 'Shifted storm waves add vertically' },
              { left: 'Time invariance', right: 'Same storm creates same shape any month' },
            ],
            explanation:
              'Proportionality, superposition, and time invariance are the three pillars that make the Unit Hydrograph so powerful.',
            conceptTag: 'Unit Hydrograph Assumptions',
          },
        ],
      },
      {
        id: 'm5-checkpoint',
        moduleId: 'm5',
        order: 4,
        title: 'Module 5 Checkpoint',
        subtitle: 'Streamflow mastery + review of Modules 1–4',
        estimatedMinutes: 3,
        xpReward: 50,
        isCheckpoint: true,
        includesPython: true,
        sourceUrl: COURSE_URL,
        steps: [
          {
            id: 'm5-cp-s1',
            type: 'mcq',
            prompt:
              'What keeps a perennial stream flowing weeks after the last rainstorm has ended?',
            diagramId: 'storm-hydrograph',
            options: [
              'Hortonian overland flow from dry roads',
              'Baseflow sustained by slow groundwater discharge',
              'Interception dripping off leaves',
              'Unit hydrograph rising limbs',
            ],
            correctIndex: 1,
            explanation:
              'Slow seepage from groundwater aquifers provides reliable baseflow between storm events.',
            conceptTag: 'Baseflow',
          },
          {
            id: 'm5-cp-s2',
            type: 'mcq',
            prompt:
              'A basin’s 1-cm Unit Hydrograph has a peak of 15 m³/s. If 2 cm of effective rainfall falls over that same duration, what quickflow peak do you expect?',
            diagramId: 'unit-hydrograph',
            options: ['7.5 m³/s', '15 m³/s', '30 m³/s', '45 m³/s'],
            correctIndex: 2,
            explanation:
              'Under Unit Hydrograph proportionality, doubling the effective rainfall depth doubles the quickflow peak to 30 m³/s.',
            conceptTag: 'Unit Hydrograph Scaling',
          },
          {
            id: 'm5-cp-s3',
            type: 'mcq',
            prompt:
              '[M4 + M5 Link] Why does an urban watershed produce a much shorter lag time and taller flood peak than a forested watershed?',
            diagramId: 'urban-vs-forest-hydrograph',
            options: [
              'Forest trees push rainwater directly into storm drains',
              'Impervious pavement slashes infiltration capacity near zero and pipes speed runoff to the stream',
              'Cities always receive ten times more rainfall than forests',
              'Urban soils have wider pores than forest soils',
            ],
            correctIndex: 1,
            explanation:
              'Linking M4 and M5: pavement collapses infiltration capacity (M4), converting rain into fast Hortonian runoff that spikes the storm hydrograph (M5).',
            conceptTag: 'Infiltration-to-Hydrograph Link',
          },
          {
            id: 'm5-cp-s4',
            type: 'mcq',
            prompt:
              'What does this 2-line Pandas snippet produce from a daily river discharge series df["Q"]?',
            diagramId: 'pandas-timeseries',
            codeSnippet:
              "df['Q_7d'] = df['Q'].rolling('7D').mean()\npeak_flow = df['Q'].max()",
            options: [
              'A 7-day moving average column (Q_7d) and the single highest flood peak (peak_flow)',
              'Total annual rainfall and the average baseflow temperature',
              'Only the single lowest discharge value of the year',
              'Seven separate daily maximum flood peaks added together',
            ],
            correctIndex: 0,
            explanation:
              "rolling('7D').mean() smooths choppy storm spikes into a 7-day moving average, while .max() pulls out the single highest recorded flood peak.",
            conceptTag: 'Pandas Rolling vs. Max',
          },
          {
            id: 'm5-cp-s5',
            type: 'mcq',
            prompt:
              '[Module 2 Review] In a Mediterranean climate with wet winters and dry summers, when do most high-flow peaks show up on an annual streamflow time series?',
            diagramId: 'precip-seasonality',
            options: [
              'During the dry summer peak of sunlight',
              'During the wet winter season when rain replenishes soil and triggers storm runoff',
              'Uniformly every week of the year',
              'Only during autumn droughts',
            ],
            correctIndex: 1,
            explanation:
              'Strong intra-annual rainfall seasonality drives wet-winter runoff pulses and low summer baseflow.',
            conceptTag: 'Seasonal Flow Regime',
          },
          {
            id: 'm5-cp-s6',
            type: 'mcq',
            prompt:
              '[Module 3 Review] In a wet tropical rainforest where soils stay moist all year, what mainly caps how much evapotranspiration occurs?',
            diagramId: 'et-energy-water',
            options: [
              'Lack of soil water (water-limited)',
              'Available solar energy and atmospheric demand (energy-limited)',
              'Lack of plant leaves',
              'Impervious bedrock',
            ],
            correctIndex: 1,
            explanation:
              'When water is plentiful, sunlight and drying power set the upper limit on ET—an energy-limited regime.',
            conceptTag: 'Energy-Limited ET',
          },
          {
            id: 'm5-cp-s7',
            type: 'match',
            prompt: 'Match each hydrological process (Modules 1–5) to its characteristic signature:',
            pairs: [
              { left: 'Storm quickflow', right: 'Hours to days; sharp hydrograph spike' },
              { left: 'Groundwater baseflow', right: 'Weeks to seasons; gentle recession tail' },
              { left: 'Horton infiltration f(t)', right: 'High on dry soil, decays to steady f_c' },
              { left: 'Residence time', right: 'Storage volume divided by flux rate' },
            ],
            explanation:
              'Recognizing timescales—from fast storm waves to slow groundwater storage—is the hallmark of hydrological intuition.',
            conceptTag: 'Cumulative Synthesis M1–M5',
          },
        ],
      },
    ],
  },
  {
    id: 'm6',
    number: 6,
    title: 'Synthesizing Concepts: Budyko & Space',
    shortTitle: 'Budyko & Space',
    description:
      'Unite climate, energy, and water on the Budyko curve, track shifts in Pandas, and explore why space matters across a watershed.',
    watershedLayer: 'budyko',
    accentColor: '#2F6F4E',
    badgeId: 'badge-m6',
    badgeTitle: 'Master Hydrologist',
    badgeDescription:
      'Synthesized the entire Surface Hydrology course—from water budgets and storms to the Budyko framework and spatial basins.',
    sourceUrl: COURSE_URL,
    lessons: [
      {
        id: 'm6-l1',
        moduleId: 'm6',
        order: 1,
        title: 'The Budyko Curve',
        subtitle: 'Aridity Index (PET/P) vs. Evaporative Index (ET/P)',
        estimatedMinutes: 3,
        xpReward: 25,
        sourceUrl: COURSE_URL,
        steps: [
          {
            id: 'm6-l1-s1',
            type: 'concept',
            title: 'One Curve to Predict a Basin’s Fate',
            body: 'Zoom out to 20–30 year averages so storage changes cancel out (ΔS ≈ 0): every drop of rain (P) must leave either as vapor (ET) or river flow (Q). The Budyko curve plots the Evaporative Index (ET/P) against the Aridity Index (PET/P)—and remarkably, catchments worldwide hug this single curve beneath two hard physical walls!',
            takeaway:
              'Climate dryness (PET/P) predicts how a watershed splits long-term rainfall between vapor (ET) and river flow (Q).',
            diagramId: 'budyko-curve',
            equation: {
              formula: 'Aridity = PET / P   vs.   ET / P',
              intuition:
                'Left side (PET/P < 1) is humid & energy-limited; right side (PET/P > 1) is dry & water-limited.',
            },
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm6-l1-s2',
            type: 'mcq',
            prompt:
              'On the Budyko diagram, what physical law creates the flat horizontal ceiling at ET/P = 1?',
            diagramId: 'budyko-curve',
            options: [
              'The Energy Limit: sunlight cannot exceed rain',
              'The Water Limit: over decades, a closed basin cannot evaporate more water than falls as rain',
              'The Flood Limit: rivers cannot overflow',
              'The Soil Limit: clay holds 100% of rain forever',
            ],
            correctIndex: 1,
            explanation:
              'Mass balance sets the Water Limit: without outside water imports or draining old aquifers, long-term ET cannot exceed precipitation P (so ET/P ≤ 1).',
            conceptTag: 'Budyko Water Limit',
          },
          {
            id: 'm6-l1-s3',
            type: 'mcq',
            prompt:
              'On the humid left side of the Budyko plot (PET/P < 1), what does the 1:1 diagonal boundary (ET/P = PET/P) represent?',
            diagramId: 'budyko-curve',
            options: [
              'The Energy Limit: actual ET cannot exceed the atmosphere’s energy demand (PET)',
              'The Soil Limit: infiltration equals zero',
              'The Runoff Limit: Q equals PET',
              'The Snow Limit: precipitation turns to ice',
            ],
            correctIndex: 0,
            explanation:
              'In wet climates with abundant water, evaporation is capped by available solar energy and drying power—meaning ET ≤ PET, or ET/P ≤ PET/P.',
            conceptTag: 'Budyko Energy Limit',
          },
          {
            id: 'm6-l1-s4',
            type: 'concept',
            title: 'Reading Streamflow Straight Off the Graph',
            body: 'Because long-term P = ET + Q, dividing everything by P gives Q/P = 1 − ET/P. Look at the Budyko graph: the vertical gap BETWEEN the curve and the ET/P = 1 ceiling is literally the basin’s runoff ratio (Q/P)! Humid basins (left) have a huge gap and big rivers; arid basins (right) hug the ceiling, evaporating almost every drop.',
            takeaway:
              'Runoff fraction Q/P = 1 − ET/P: the vertical space above the Budyko curve shows how much rain becomes streamflow.',
            diagramId: 'budyko-curve',
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm6-l1-s5',
            type: 'mcq',
            prompt:
              'A humid mountain catchment sits at Aridity Index PET/P = 0.5 and Evaporative Index ET/P = 0.4. Roughly what fraction of its long-term rainfall leaves as streamflow (Q/P)?',
            diagramId: 'budyko-curve',
            options: ['10%', '40%', '50%', '60%'],
            correctIndex: 3,
            explanation:
              'Since long-term Q/P = 1 − ET/P, if 40% (0.4) returns to the sky as ET, the remaining 60% (0.6) leaves the catchment as river flow.',
            conceptTag: 'Reading Runoff on Budyko',
          },
          {
            id: 'm6-l1-s6',
            type: 'true-false',
            diagramId: 'budyko-curve',
            statement:
              'A sun-baked desert basin with PET/P = 4 has abundant sunlight, so its long-term ET/P will sit near 4.',
            correct: false,
            explanation:
              'False! Even with intense sunlight, the Water Limit strictly caps ET/P at 1.0—a desert cannot evaporate four times more water than it receives in rain!',
            conceptTag: 'Budyko Physical Bounds',
          },
          {
            id: 'm6-l1-s7',
            type: 'match',
            prompt: 'Match each feature of the Budyko graph to its physical intuition:',
            pairs: [
              { left: 'PET/P < 1 (left side)', right: 'Humid, energy-limited climate' },
              { left: 'PET/P > 1 (right side)', right: 'Dry, water-limited climate' },
              { left: 'Gap above curve to 1.0', right: 'Long-term runoff fraction (Q/P)' },
              { left: '1:1 diagonal boundary', right: 'Energy limit (ET = PET)' },
            ],
            explanation:
              'The Budyko diagram compresses climate, energy balance, and catchment water balance into one crystal-clear visual.',
            conceptTag: 'Budyko Curve Anatomy',
          },
        ],
      },
      {
        id: 'm6-l2',
        moduleId: 'm6',
        order: 2,
        title: 'Climate & Land-Use Shifts on Budyko',
        subtitle: 'Warming vs. deforestation + Pandas catchment ratios',
        estimatedMinutes: 3,
        xpReward: 25,
        includesPython: true,
        sourceUrl: COURSE_URL,
        steps: [
          {
            id: 'm6-l2-s1',
            type: 'concept',
            title: 'Sliding Along vs. Jumping Off the Curve',
            body: 'The Budyko plot separates two kinds of environmental change! Climate change (warming or declining rainfall) alters PET/P, sliding a watershed ALONG the curve—rightward if hotter/drier, leftward if wetter. Land-use change (like deforestation or planting trees) changes how efficiently the basin turns rain into vapor, pushing the point VERTICALLY down (less ET, more runoff) or up (more ET, less runoff).',
            takeaway:
              'Climate change moves a basin sideways along the Budyko curve; land-use change shifts it vertically off the curve.',
            diagramId: 'budyko-shifts',
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm6-l2-s2',
            type: 'mcq',
            prompt:
              'Over 30 years, a Mediterranean watershed becomes hotter and drier (PET/P rises from 1.2 to 1.8) while its vegetation stays unchanged. Which way does it move on the Budyko plot?',
            diagramId: 'budyko-shifts',
            options: [
              'Rightward along the curve toward higher ET/P and a smaller runoff fraction Q/P',
              'Leftward into the energy-limited zone',
              'Straight downward with no change in PET/P',
              'Above the ET/P = 1 ceiling because heat creates extra water',
            ],
            correctIndex: 0,
            explanation:
              'Higher PET and lower P push the Aridity Index PET/P to the right, where the basin evaporates a larger share of its rain and yields a smaller fraction of streamflow.',
            conceptTag: 'Climate Shifts on Budyko',
          },
          {
            id: 'm6-l2-s3',
            type: 'mcq',
            prompt:
              'Suppose a heavily forested watershed is cleared for pasture while the regional climate stays steady. How does its long-term point typically shift?',
            diagramId: 'budyko-shifts',
            options: [
              'Vertically upward: higher ET/P and less river flow',
              'Vertically downward: lower ET/P and higher runoff fraction Q/P',
              'Far to the right because PET triples',
              'It cannot move unless precipitation changes',
            ],
            correctIndex: 1,
            explanation:
              'Deep-rooted trees transpire more water than shallow grass. Clearing forest reduces ET/P at the same PET/P, dropping the point downward and increasing total annual runoff.',
            conceptTag: 'Land-Use Shifts on Budyko',
          },
          {
            id: 'm6-l2-s4',
            type: 'concept',
            title: 'Computing Budyko Coordinates in Pandas',
            body: 'In real hydrology datasets, we rarely measure catchment-wide ET directly—instead we have long-term rainfall P, streamflow Q, and potential demand PET for hundreds of basins. Using long-term ET = P − Q, three clean lines of Pandas place every watershed onto the Budyko diagram!',
            takeaway:
              'With long-term ΔS ≈ 0, Pandas turns measured P, Q, and PET into Budyko coordinates: PET/P and (P − Q)/P.',
            diagramId: 'budyko-shifts',
            codeSnippet: {
              title: 'Catchment Budyko Indices in Pandas',
              code: "df['aridity']  = df['PET'] / df['P']\ndf['evap_idx'] = (df['P'] - df['Q']) / df['P']\ndry_basins = df[df['aridity'] > 1.0]",
              caption:
                'Computes aridity and evaporative indices for every watershed row, then filters water-limited basins.',
            },
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm6-l2-s5',
            type: 'mcq',
            prompt:
              'Trace this short Python snippet for a semi-arid watershed (units in mm/yr). What values do aridity and evap_idx equal?',
            codeSnippet:
              "P, Q, PET = 800, 200, 1200\naridity  = PET / P\nevap_idx = (P - Q) / P",
            options: [
              'aridity = 0.67 and evap_idx = 0.25',
              'aridity = 1.50 and evap_idx = 0.75',
              'aridity = 1.50 and evap_idx = 0.25',
              'aridity = 4.00 and evap_idx = 0.80',
            ],
            correctIndex: 1,
            explanation:
              'PET/P = 1200/800 = 1.50 (water-limited), and ET/P = (800 − 200)/800 = 600/800 = 0.75 (75% of rain becomes ET, leaving 25% as streamflow).',
            conceptTag: 'Pandas Budyko Calculations',
          },
          {
            id: 'm6-l2-s6',
            type: 'true-false',
            diagramId: 'budyko-shifts',
            statement:
              'If a real catchment plots slightly ABOVE the ET/P = 1 ceiling over a decade, it is a clue that extra water is entering (like imported irrigation) or groundwater storage is steadily being mined.',
            correct: true,
            explanation:
              'True! Plotting above the natural Water Limit signals that our simple closed-basin ΔS ≈ 0 assumption is broken—often due to irrigation transfers or aquifer depletion.',
            conceptTag: 'Budyko Anomalies & Human Impact',
          },
          {
            id: 'm6-l2-s7',
            type: 'match',
            prompt: 'Match each environmental change or Pandas line to its Budyko meaning:',
            pairs: [
              { left: 'Warming & drying climate', right: 'Slides rightward along the curve' },
              { left: 'Clear-cutting deep forest', right: 'Drops vertically (lower ET/P, higher Q/P)' },
              { left: "df[df['aridity'] > 1]", right: 'Selects water-limited catchments' },
              { left: '(P - Q) / P', right: 'Long-term evaporative index (ET/P)' },
            ],
            explanation:
              'Combining Budyko physics with quick Pandas ratios turns raw basin tables into actionable climate and land-use diagnostics.',
            conceptTag: 'Budyko Diagnostics',
          },
        ],
      },
      {
        id: 'm6-l3',
        moduleId: 'm6',
        order: 3,
        title: 'Spatial Distribution in Hydrology',
        subtitle: 'Elevation, orographic rain, and why one gauge is not enough',
        estimatedMinutes: 3,
        xpReward: 25,
        sourceUrl: COURSE_URL,
        steps: [
          {
            id: 'm6-l3-s1',
            type: 'concept',
            title: 'Why a Single Rain Gauge Can Fool You',
            body: 'Watersheds are never flat, uniform boxes. As moist air climbs mountain ridges, it cools and dumps heavy orographic rain on windward slopes, then descends warm and dry to create a rain shadow downwind (just like the Judean Hills overlooking the arid Dead Sea). Soil depth, rock, and trees also vary dramatically from peak to valley.',
            takeaway:
              'Precipitation, soil, and vegetation vary sharply across space—especially with elevation and windward vs. leeward slopes.',
            diagramId: 'spatial-elevation-rain',
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm6-l3-s2',
            type: 'mcq',
            prompt:
              'A rain gauge in a low valley records 300 mm/yr while the mountain headwaters feeding the river get 850 mm/yr. What happens if you assume the valley gauge represents the whole watershed?',
            diagramId: 'spatial-elevation-rain',
            options: [
              'Your water balance will be exact because valleys hold the river',
              'You severely underestimate basin rainfall, making the river seem impossibly large for the rain',
              'You overestimate rainfall across the ridge',
              'Potential evapotranspiration drops to zero',
            ],
            correctIndex: 1,
            explanation:
              'Relying on one low-elevation gauge misses heavy mountain precipitation, breaking the basin water budget (sometimes making Q appear larger than P!).',
            conceptTag: 'Spatial Sampling Bias',
          },
          {
            id: 'm6-l3-s3',
            type: 'true-false',
            diagramId: 'spatial-elevation-rain',
            statement:
              'Air warming as it sinks down the leeward (downwind) side of a mountain range creates a drier zone known as a rain shadow.',
            correct: true,
            explanation:
              'True! Most moisture already condensed on the climbing windward slope; descending air warms and dries out, sharply cutting rainfall downwind.',
            conceptTag: 'Orographic Rain & Rain Shadows',
          },
          {
            id: 'm6-l3-s4',
            type: 'concept',
            title: 'From Point Gauges to Basin-Wide Maps',
            body: 'To estimate true areal rainfall across a watershed, hydrologists combine multiple gauges using area-weighting methods (like Thiessen polygons, which assign every point to its nearest gauge) or equal-rain contour maps (isohyets), increasingly paired with weather radar and satellites. Modern distributed models even divide basins into grids with local soils and slopes.',
            takeaway:
              'Good hydrological modeling scales up from point measurements to true spatial basin averages using area weights, elevation, and remote sensing.',
            diagramId: 'watershed-delineation',
            sourceUrl: COURSE_URL,
          },
          {
            id: 'm6-l3-s5',
            type: 'mcq',
            prompt:
              'Why do hydrologists prefer area-weighted or elevation-aware methods over a plain arithmetic average of all rain gauges in a basin?',
            diagramId: 'watershed-delineation',
            options: [
              'Rain gauges are often clustered in populated valleys, so a plain average under-weights wet mountain headwaters',
              'Arithmetic averages cannot handle numbers measured in millimeters',
              'Plain averages always double the true rainfall',
              'Elevation has no effect on rainfall patterns',
            ],
            correctIndex: 0,
            explanation:
              'Human settlements—and rain gauges—cluster in low, accessible valleys. Weighting by area and accounting for elevation corrects that spatial bias.',
            conceptTag: 'Areal Precipitation Estimation',
          },
          {
            id: 'm6-l3-s6',
            type: 'mcq',
            prompt:
              'Inside one watershed, Creek A drains steep rocky headwaters while Creek B drains flat sandy plains. During a storm, how do they contribute to runoff?',
            options: [
              'Every square meter of the watershed produces the exact same runoff',
              'Runoff is patchy: steep rocky headwaters generate rapid quickflow while sandy plains soak up most rain',
              'Only the flat sandy plains can generate storm runoff',
              'Neither creek responds until the entire basin saturates simultaneously',
            ],
            correctIndex: 1,
            explanation:
              'In real basins, runoff comes unevenly from fast-responding "source areas" (steep slopes, thin soils, wet valley bottoms) rather than uniformly everywhere.',
            conceptTag: 'Spatial Heterogeneity of Runoff',
          },
          {
            id: 'm6-l3-s7',
            type: 'match',
            prompt: 'Match each spatial hydrology concept to its intuition:',
            pairs: [
              { left: 'Orographic lift', right: 'Mountains force moist air up, squeezing out rain' },
              { left: 'Rain shadow', right: 'Dry region on the downwind side of a ridge' },
              { left: 'Thiessen polygon', right: 'Weights each gauge by the area closest to it' },
              { left: 'Watershed divide', right: 'Ridgeline separating neighboring river basins' },
            ],
            explanation:
              'Hydrology lives on real 3D terrain—elevation, ridges, and spatial patchiness shape every flux from cloud to outlet.',
            conceptTag: 'Spatial Hydrology Toolkit',
          },
        ],
      },
      {
        id: 'm6-checkpoint',
        moduleId: 'm6',
        order: 4,
        title: 'Grand Course Synthesis Checkpoint',
        subtitle: 'Mastery across all 6 modules: Water Cycle to Budyko',
        estimatedMinutes: 3,
        xpReward: 50,
        isCheckpoint: true,
        includesPython: true,
        sourceUrl: COURSE_URL,
        steps: [
          {
            id: 'm6-cp-s1',
            type: 'mcq',
            prompt:
              '[M1 + M6 Synthesis] Over a 30-year average (ΔS ≈ 0), a catchment receives 1,000 mm/yr of precipitation and loses 650 mm/yr to ET. What is its long-term average runoff Q?',
            diagramId: 'water-budget-box',
            options: ['1,650 mm/yr', '650 mm/yr', '350 mm/yr', '0 mm/yr'],
            correctIndex: 2,
            explanation:
              'With long-term ΔS ≈ 0, the mass balance simplifies to P = ET + Q, so Q = 1,000 − 650 = 350 mm/yr (a runoff ratio Q/P of 35%).',
            conceptTag: 'Long-Term Water Balance',
          },
          {
            id: 'm6-cp-s2',
            type: 'mcq',
            prompt:
              '[Module 2 Synthesis] A river town suffers a "100-year flood" this winter. What is the probability of experiencing another 100-year flood (or bigger) next winter?',
            diagramId: 'return-period-curve',
            options: [
              '0% — the town is safe for 99 years',
              'Still 1% (1/100), because storm years are independent',
              '50%, because floods always come in pairs',
              '10%, because return periods shrink by ten after a flood',
            ],
            correctIndex: 1,
            explanation:
              'Return period T = 1/p is a yearly probability, not a countdown timer. Every year carries the same 1% exceedance risk.',
            conceptTag: 'Return Period Intuition',
          },
          {
            id: 'm6-cp-s3',
            type: 'mcq',
            prompt:
              '[M3 + M6 Synthesis] A watershed plots at Aridity Index PET/P = 2.5 on the Budyko curve. Which regime governs its evapotranspiration?',
            diagramId: 'et-pet-vs-aet',
            options: [
              'Energy-limited: not enough sunlight to evaporate rain',
              'Water-limited: atmospheric demand far exceeds rainfall, so water supply caps ET',
              'Storage-unlimited: ET exceeds P forever',
              'Infiltration-limited: PET equals zero',
            ],
            correctIndex: 1,
            explanation:
              'Whenever PET/P > 1, sunlight could evaporate far more water than falls as rain—making the catchment water-limited.',
            conceptTag: 'Energy vs. Water Limitation',
          },
          {
            id: 'm6-cp-s4',
            type: 'true-false',
            diagramId: 'infiltration-curve',
            statement:
              '[Module 4 Synthesis] Infiltration-excess (Hortonian) runoff occurs whenever rainfall intensity i stays smaller than the soil’s infiltration capacity f(t).',
            correct: false,
            explanation:
              'False! When i < f(t), the soil easily drinks all the rain. Hortonian runoff only starts when rainfall intensity EXCEEDS capacity (i > f(t)).',
            conceptTag: 'Hortonian Runoff Condition',
          },
          {
            id: 'm6-cp-s5',
            type: 'mcq',
            prompt:
              '[M5 + M6 Synthesis] Replacing a deep-rooted forest with pavement and storm drains triggers which paired hydrological response?',
            diagramId: 'urban-vs-forest-hydrograph',
            options: [
              'Lower, slower flood peaks AND an upward jump on the Budyko curve',
              'Flashier, taller storm hydrograph peaks AND a downward shift on the Budyko curve (lower ET/P, higher Q/P)',
              'Higher ET/P AND longer hydrograph lag time',
              'Zero change in either storm hydrographs or annual water balance',
            ],
            correctIndex: 1,
            explanation:
              'Removing trees and paving soil slashes infiltration and transpiration at once—creating flashy flood spikes (M5) and shifting long-term balance toward higher Q/P and lower ET/P (M6).',
            conceptTag: 'Land-Use Synthesis M5–M6',
          },
          {
            id: 'm6-cp-s6',
            type: 'mcq',
            prompt:
              '[Python Data Synthesis] What does this 2-line Pandas snippet report from a table of global watersheds?',
            codeSnippet:
              "df['Q_ratio'] = df['Q'] / df['P']\nprint(df[df['PET'] / df['P'] < 1]['Q_ratio'].mean())",
            options: [
              'The maximum single-day flood across arid deserts',
              'The average runoff ratio (Q/P) of humid, energy-limited catchments (PET/P < 1)',
              'The total rainfall across all dry catchments',
              'The number of rain gauges inside one watershed',
            ],
            correctIndex: 1,
            explanation:
              "df['PET'] / df['P'] < 1 filters humid, energy-limited basins, and ['Q_ratio'].mean() averages their long-term runoff fraction Q/P.",
            conceptTag: 'Hydrological Data Synthesis',
          },
          {
            id: 'm6-cp-s7',
            type: 'match',
            prompt: 'Grand Finale! Match each flagship tool from Surface Hydrology to the big question it answers:',
            pairs: [
              { left: 'Water Budget (P = ET + Q + ΔS)', right: 'Where does every drop of water go?' },
              { left: 'Return Period Curve', right: 'How rare is an extreme storm or flood?' },
              { left: 'Storm & Unit Hydrograph', right: 'How fast and tall will the flood wave be?' },
              { left: 'Budyko Curve', right: 'How does climate split rain into ET vs. river flow?' },
            ],
            explanation:
              'Congratulations, Master Hydrologist! You have connected fluxes, extremes, vapor, soil pores, river waves, and climate synthesis into one unified watershed mental model.',
            conceptTag: 'Course-Wide Mastery',
          },
        ],
      },
    ],
  },
];
