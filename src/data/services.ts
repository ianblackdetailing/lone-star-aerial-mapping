/**
 * Service pages (/services/[slug]/). Copy lives here; the template is
 * src/pages/services/[slug].astro. Answers and body copy may contain simple HTML.
 *
 * `survey: true` pages only build when site.surveyingEnabled === true.
 * Boundary, ALTA/NSPS, construction staking and as-built SURVEY pages are
 * intentionally NOT here: add them only after the RPLS confirms they are offered.
 */
import { site } from './site';

export interface Deliverable {
  name: string;
  format: string;
}
export interface Service {
  slug: string;
  name: string;
  /** Short name for cards and nav. */
  short: string;
  icon: string;
  survey?: boolean;
  /** <title>, ≤ 60 chars */
  title: string;
  /** meta description, ≤ 155 chars */
  description: string;
  h1: string;
  serviceType: string;
  /** One or two sentences for cards. */
  summary: string;
  intro: string;
  whatItIs: string;
  whoFor: { lead: string; items: string[] };
  /** Extra sections specific to this service. */
  sections: { h2: string; body: string }[];
  deliverables: Deliverable[];
  accuracy: string;
  /** Short mapping-only note shown on the page (always shown where set). */
  mappingNote?: boolean;
  related: string[];
  faqs: { q: string; a: string }[];
  sampleLabel: string;
  sampleCaption: string;
}


export const allServices: Service[] = [
  // ------------------------------------------------------------------ 1
  {
    slug: 'orthomosaic-site-mapping',
    name: 'Orthomosaic Site Mapping',
    short: 'Orthomosaic Maps',
    icon: 'map',
    title: 'Drone Orthomosaic Mapping in DFW | Lone Star Aerial',
    description:
      'High-resolution, georeferenced drone orthomosaic maps of DFW construction sites for pre-bid, logistics, records and owner updates. GeoTIFF, KMZ, web map.',
    h1: 'Drone Orthomosaic Mapping for Construction Sites',
    serviceType: 'Drone orthomosaic mapping',
    summary:
      'A single, measurable top-down map of the whole site, built from hundreds of overlapping drone photos and tied to real-world coordinates.',
    intro:
      'One flight gives you a sharp, scaled, top-down map of the entire site. Measure distances and areas, check where things are, and keep a dated record of what the ground looked like that day.',
    whatItIs: `<p>An orthomosaic is a map stitched together from hundreds of overlapping drone photos. Processing software corrects each photo for camera tilt, lens distortion and changes in ground height, then blends them into one image. The result looks like an aerial photo, but it is true to scale: a foot at one corner of the site is a foot at the other.</p>
<p>Because the map is georeferenced, every pixel has a real-world coordinate. That means it drops straight into Google Earth, your GIS, or CAD on top of your site plan, and you can measure lengths, areas and positions right on the screen. It is not a pretty picture you squint at. It is a working map.</p>
<p>Compared with satellite imagery, a drone map is far sharper and it is current. Satellite and online aerials can be months or years old and rarely show the detail you need on an active jobsite. We fly when you need it, so the map shows your site as it is this week.</p>`,
    whoFor: {
      lead: 'Orthomosaic maps are the base layer for nearly everything else we do. Teams use them for:',
      items: [
        '<strong>Estimators and preconstruction</strong> pricing a job who want current site conditions before the bid: existing pavement, trees, fences, drainage paths and access points.',
        '<strong>Superintendents and project managers</strong> planning site logistics: laydown yards, crane locations, haul routes, trailer placement and fire lanes.',
        '<strong>Owners, developers and lenders</strong> who want a clear, dated record of the site without driving out to it.',
        '<strong>Marketing and business development</strong> teams who need clean aerial imagery of completed work for proposals and the company website.',
        '<strong>Safety and risk managers</strong> keeping a record of site conditions in case of a claim or dispute.',
      ],
    },
    sections: [
      {
        h2: 'Common uses on DFW jobs',
        body: `<h3>Pre-bid site walk without the drive</h3>
<p>A current map lets the whole estimating team see the site at once. Mark up access points, existing utilities that are visible at the surface, and areas that will need demo or clearing. It is easier to price what you can see.</p>
<h3>Site logistics plans</h3>
<p>Draw your logistics plan on an actual map of the site instead of a blank CAD sheet. Show subs where the laydown yard, dumpsters and parking go. When the site changes, fly it again and update the plan.</p>
<h3>Records and disputes</h3>
<p>Every map is dated. If there is a question later about when a pond was dug, when an area was paved, or what a neighbor's property looked like before work started, you have a scaled record to point to.</p>
<h3>Owner and lender updates</h3>
<p>A single image of the whole site answers most "where are we?" questions in seconds. Pair it with a few oblique photos and you have a better monthly update than a page of text.</p>`,
      },
      {
        h2: 'How we fly it',
        body: `<p>We plan an automated grid flight over the site so every part of the ground is photographed several times from different positions. The flight height and photo overlap are set for the detail you need and the size of the site. Before we fly, we check the airspace, get FAA authorization if the site is in controlled airspace, and look at the weather and wind.</p>
<p>For maps that need to line up tightly with design files or other surveys, we add ground control points: marked targets on the ground whose positions are measured on the ground with high-precision GNSS receivers. For quick visual maps, the drone's onboard positioning is often enough. We will tell you which one your job needs and why.</p>`,
      },
    ],
    deliverables: [
      { name: 'Georeferenced orthomosaic', format: 'GeoTIFF (with world file and coordinate system)' },
      { name: 'Google Earth overlay', format: 'KMZ' },
      { name: 'Shareable web map with measuring tools', format: 'Browser link, no software needed' },
      { name: 'Lower-resolution image for email and reports', format: 'JPG / PDF' },
      { name: 'Accuracy report (when ground control is used)', format: 'PDF' },
    ],
    accuracy: `<p>Every map is delivered in a stated coordinate system (Texas State Plane, North Central Zone, US survey feet, unless you ask for something else). When we use ground control, we also measure independent checkpoints that are not used in processing, then compare the map against them. Those results go in the accuracy report so you know exactly how well the map lines up. We do not use vague marketing claims about accuracy.</p>`,
    mappingNote: true,
    related: ['construction-progress-monitoring', 'site-plan-overlays-as-builts', 'stockpile-volume-measurement'],
    faqs: [
      {
        q: 'What is the difference between an orthomosaic and an aerial photo?',
        a: 'An aerial photo is taken at an angle and its scale changes across the frame. An orthomosaic is corrected so the scale is consistent everywhere, which is why you can measure on it and overlay it on a site plan.',
      },
      {
        q: 'Can I open the map without special software?',
        a: 'Yes. You get a shareable web link that opens in any browser and includes basic measuring tools. You also get the GeoTIFF for GIS or CAD and a KMZ for Google Earth.',
      },
      {
        q: 'Do I need ground control points for an orthomosaic?',
        a: 'Not always. For logistics plans, marketing and visual records, the drone’s own positioning is usually fine. If the map needs to line up with design files or be used for measurements that matter, we add ground control and checkpoints.',
      },
      {
        q: 'How big a site can you map in one visit?',
        a: 'It depends on airspace, weather and the detail you need. Most single construction sites are flown in one visit. For large land tracts, we plan the job in sections and tell you the schedule up front.',
      },
      {
        q: 'What coordinate system will the map be in?',
        a: 'By default, Texas State Plane North Central Zone in US survey feet, which is what most DFW civil plans use. Tell us if your engineer needs something different.',
      },
    ],
    sampleLabel: '[ADD SAMPLE ORTHOMOSAIC]',
    sampleCaption: 'Sample orthomosaic from a DFW job site (add once a client approves sharing).',
  },

  // ------------------------------------------------------------------ 2 (survey)
  {
    slug: 'drone-topographic-survey',
    name: 'Drone Topographic Surveys',
    short: 'Topographic Surveys',
    icon: 'topo',
    survey: true,
    title: 'Drone Topographic Survey in DFW | RPLS-Sealed',
    description:
      'Drone topographic surveys for Dallas–Fort Worth sites, signed and sealed by our Texas RPLS. Ground control, checkpoints, contours and CAD-ready DWG/DXF.',
    h1: 'Drone Topographic Surveys, Sealed by Our Texas RPLS',
    serviceType: 'Drone topographic survey',
    summary:
      'Aerial topo with ground control set by our survey team, contours and surfaces in CAD, signed and sealed by our Registered Professional Land Surveyor.',
    intro:
      'Most drone companies hand you a map and tell you to find a surveyor. We fly the site and our Texas RPLS signs and seals the topographic survey. One flight, one team, one point of contact.',
    whatItIs: `<p>A drone topographic survey measures the shape of the ground: elevations, contours, slopes, drainage paths and the edges of features like curbs, ditches and pads. The drone captures dense imagery (and LiDAR where the site calls for it), and processing turns it into a 3D model of the ground surface. From that model we produce a digital terrain model (DTM), contours, spot elevations and breaklines.</p>
<p>The part that makes it a survey, and not just a map, is the work done under the responsible charge of a licensed surveyor. Our RPLS plans the control, our survey team sets and measures ground control points and checkpoints on the ground, the RPLS reviews the results against those checkpoints, and then signs and seals the final deliverable. That is what your engineer, your lender or the city may be asking for when they say "survey".</p>
<p>Need a sealed topographic survey? Our RPLS signs and seals it. Need fast volumes or progress maps? Those come as mapping deliverables with an accuracy report.</p>`,
    whoFor: {
      lead: 'Drone topo works best on open or lightly vegetated sites where you need a lot of ground covered quickly:',
      items: [
        '<strong>Civil engineers and designers</strong> who need existing-ground surfaces and contours to start grading and drainage design.',
        '<strong>Developers and land planners</strong> evaluating a tract before purchase or before a zoning or platting submittal.',
        '<strong>Earthwork and site-work contractors</strong> who need an accurate original-ground surface before they move dirt, so quantities can be checked later.',
        '<strong>General contractors</strong> on design-build or CMAR work who need topo early to keep the schedule moving.',
      ],
    },
    sections: [
      {
        h2: 'Ground control and checkpoints, in plain language',
        body: `<p><strong>Ground control points (GCPs)</strong> are marked targets laid out on the ground across the site. Our survey crew measures the exact position and elevation of each one with survey GNSS equipment. During processing, those targets pin the drone data to real coordinates, the same way a surveyor ties into known monuments.</p>
<p><strong>Checkpoints</strong> look just like GCPs, but they are held back. They are not used to build the model. After processing, we compare the model to the checkpoints. The difference is the honest answer to "how accurate is it?" and it goes in the accuracy report with every deliverable.</p>
<p><strong>RTK and PPK</strong> are two ways the drone itself gets precise positions. RTK (real-time kinematic) corrects the drone's GPS position during the flight using a base station or network. PPK (post-processed kinematic) does the same correction after the flight. Both reduce how many ground targets you need, but neither replaces checkpoints. We still verify every topo on the ground.</p>`,
      },
      {
        h2: 'Where drone topo works, and where it does not',
        body: `<p>Drones see the ground they can see. On cleared pads, pastures, farm fields, stockpile yards and mass-graded sites, drone topo is fast and dense. Under heavy tree canopy or tall brush, photo-based mapping cannot see the ground, and LiDAR may only partly see through. In those areas the RPLS will add conventional ground shots, or recommend a traditional survey for that portion.</p>
<p>Hard edges like curb lines, retaining walls and building corners are drawn as breaklines from the imagery and checked in the field where precision matters. We will tell you before the job what the drone will capture well and what needs ground work, so there are no surprises in the deliverable.</p>`,
      },
      {
        h2: 'Ready for Civil 3D and other CAD software',
        body: `<p>Deliverables are set up for the people who will use them: contours and breaklines in DWG/DXF on clean layers, a TIN or DTM surface, and a point file. They are in Texas State Plane North Central Zone, US survey feet, on the vertical datum your project uses, unless your engineer asks for something else. We will coordinate with your engineer directly on layer names, contour intervals and file versions.</p>`,
      },
    ],
    deliverables: [
      { name: 'Signed and sealed topographic survey drawing', format: 'PDF (sealed by our RPLS)' },
      { name: 'Contours and breaklines', format: 'DWG / DXF' },
      { name: 'Digital terrain model / surface', format: 'DWG (TIN), LandXML, GeoTIFF DEM' },
      { name: 'Spot elevations / point file', format: 'CSV / DXF' },
      { name: 'Orthomosaic of the site', format: 'GeoTIFF / KMZ' },
      { name: 'Classified point cloud (on request)', format: 'LAS / LAZ' },
      { name: 'Accuracy (checkpoint) report', format: 'PDF' },
    ],
    accuracy: `<p>Accuracy on a topographic survey is measured, not assumed. Ground control and independent checkpoints are set and measured by our survey team. The RPLS reviews the checkpoint results before sealing the survey, and the checkpoint report is included with the deliverable. Accuracy targets are agreed before the flight based on what your engineer needs.</p>`,
    related: ['orthomosaic-site-mapping', 'cut-fill-earthwork-tracking', '3d-site-models-point-clouds'],
    faqs: [
      {
        q: 'Is a drone topographic survey a real survey?',
        a: 'When it is performed under the responsible charge of a Texas RPLS and signed and sealed by them, yes. Ours are. A drone map by itself, without that, is a mapping product, not a survey.',
      },
      {
        q: 'Do I need ground control points?',
        a: 'For a sealed topographic survey, yes. Even with RTK or PPK on the drone, we set ground control and independent checkpoints so the results can be verified and reported.',
      },
      {
        q: 'Can my engineer use the data in Civil 3D?',
        a: 'Yes. Contours and breaklines come as DWG/DXF, and the surface comes as a TIN or LandXML. We can match your engineer’s layer standards and contour interval.',
      },
      {
        q: 'What about trees and heavy brush?',
        a: 'Photo-based mapping cannot see through canopy. Our RPLS adds conventional ground shots in those areas, or recommends a traditional survey for that part of the site. We will tell you before the job.',
      },
      {
        q: 'Is this a boundary survey?',
        a: 'No. A topographic survey shows the shape of the ground and visible features. Boundary work involves deed and record research and field work by the RPLS to locate property lines, and is a separate service.',
      },
    ],
    sampleLabel: '[ADD SAMPLE TOPO SHEET]',
    sampleCaption: 'Sample sealed topographic survey sheet (add once available).',
  },

  // ------------------------------------------------------------------ 3
  {
    slug: 'stockpile-volume-measurement',
    name: 'Stockpile & Volume Measurement',
    short: 'Stockpile Volumes',
    icon: 'pile',
    title: 'Drone Stockpile Volume Measurement | DFW',
    description:
      'Drone stockpile volume measurements for dirt, aggregate and sand in DFW. Clear PDF volume reports, repeatable monthly counts, no one climbing the piles.',
    h1: 'Drone Stockpile Volume Measurement',
    serviceType: 'Stockpile volume measurement',
    summary:
      'Volumes for dirt, aggregate, sand and spoil piles from a single flight, with a clear PDF report and the same method every month.',
    intro:
      'Stop guessing at pile sizes or sending someone up a pile with a rod. We fly the yard, measure every stockpile, and send a PDF volume report you can hand to accounting, the owner or the plant.',
    whatItIs: `<p>A drone flies a grid over the stockpiles and captures overlapping photos from several angles. Processing software turns those photos into a dense 3D surface of each pile. We then define the base of each pile (where the pile meets the ground) and calculate the volume between that base and the pile surface.</p>
<p>The key decisions are how the base is drawn and what it is measured against. A pile sitting on a flat concrete pad is simple. A pile on uneven ground, against a wall or in a bin needs more care. We document how each base was defined in the report so the numbers can be repeated next month and checked by anyone who asks.</p>
<p>Drone measurement collects hundreds of thousands of points on each pile. Walking a pile with a GPS rover might collect a few dozen. The drone method captures the real shape, including the slumps, ruts and benches that rough estimates miss.</p>`,
    whoFor: {
      lead: 'Volume reports are used by anyone who has to know how much material is on the ground:',
      items: [
        '<strong>Earthwork and site-work contractors</strong> tracking imported fill, topsoil stockpiled for reuse, and spoil waiting for haul-off.',
        '<strong>Aggregate yards, ready-mix and asphalt plants</strong> doing month-end or quarter-end inventory.',
        '<strong>General contractors</strong> verifying quantities claimed by subs before approving pay applications.',
        '<strong>Owners and developers</strong> who want an independent number on material that is being paid for by the yard or ton.',
      ],
    },
    sections: [
      {
        h2: 'Safer than climbing the pile',
        body: `<p>Walking a stockpile with a rover means walking on loose, unstable material next to running equipment. A drone keeps people on the ground and away from the loader. On most yards we do not need to stop operations to fly. We coordinate a safe launch spot and flight window with your site lead.</p>`,
      },
      {
        h2: 'Repeatable monthly measurements',
        body: `<p>Inventory numbers are most useful when they are measured the same way every time. On a monthly plan, we fly on a set schedule, keep the same coordinate system and base-definition method, and report each pile against the prior month. You see what came in, what went out, and where the numbers do not add up.</p>
<p>Recurring measurement also costs less per flight than one-off visits. See <a href="/pricing/">monthly plans</a> for how recurring work is priced.</p>`,
      },
      {
        h2: 'Volumes to tons',
        body: `<p>Drones measure volume, not weight. If you need tonnage, give us the density or conversion factor you use for each material and we will show both cubic yards and tons in the report. We do not guess at densities; the factor you provide is listed so anyone reading the report knows where the tonnage came from.</p>`,
      },
    ],
    deliverables: [
      { name: 'Stockpile volume report with pile IDs, volumes and base method', format: 'PDF' },
      { name: 'Volume table for your spreadsheet or ERP', format: 'CSV / XLSX' },
      { name: 'Orthomosaic of the yard with piles outlined', format: 'GeoTIFF / KMZ / PDF' },
      { name: 'Shareable web map with 3D view of each pile', format: 'Browser link' },
      { name: 'Month-over-month comparison (on monthly plans)', format: 'PDF' },
    ],
    accuracy: `<p>Volume accuracy depends mostly on how the base of each pile is defined and how well the ground under it is known. We use the same method every flight, state it in the report, and include checkpoint results whenever ground control is used. If a pile sits on ground we cannot see (for example, it was placed before we ever flew the site), the report says so.</p>`,
    mappingNote: true,
    related: ['cut-fill-earthwork-tracking', 'construction-progress-monitoring', 'orthomosaic-site-mapping'],
    faqs: [
      {
        q: 'How accurate are drone stockpile volumes?',
        a: 'On well-defined piles with a good base, drone volumes are much more consistent than visual estimates or a handful of rover shots. The biggest variable is how the pile base is defined, which is why we document the method and keep it the same every month.',
      },
      {
        q: 'Do you need to stop work on the yard while you fly?',
        a: 'Usually not. We coordinate a safe launch area and a short flight window with your site lead. The drone flies above the equipment, not around it.',
      },
      {
        q: 'Can you report tons instead of cubic yards?',
        a: 'Yes, if you provide the density or conversion factor for each material. The report lists the factor used next to the tonnage.',
      },
      {
        q: 'How many piles can you measure in one flight?',
        a: 'All of the piles in the flight area. Each pile gets its own ID, outline and volume in the report.',
      },
      {
        q: 'Is a stockpile report a survey?',
        a: 'No. A volume report is a mapping and measurement deliverable with an accuracy report, not a land survey.',
      },
    ],
    sampleLabel: '[ADD SAMPLE VOLUME REPORT]',
    sampleCaption: 'Sample stockpile volume report page (add once available).',
  },

  // ------------------------------------------------------------------ 4
  {
    slug: 'cut-fill-earthwork-tracking',
    name: 'Cut/Fill & Earthwork Tracking',
    short: 'Cut/Fill Tracking',
    icon: 'cutfill',
    title: 'Drone Cut and Fill & Earthwork Tracking | DFW',
    description:
      'Drone cut/fill maps and earthwork quantities for DFW sites. Compare flights to each other or to design surfaces to verify pay quantities and haul-off.',
    h1: 'Drone Cut/Fill and Earthwork Tracking',
    serviceType: 'Cut and fill analysis',
    summary:
      'Compare today’s ground to last month or to the design surface. See where you are high, where you are low, and how many yards have moved.',
    intro:
      'Know where the dirt is. We compare drone surfaces against each other or against your design grades and show you, in color and in cubic yards, what has been cut, what has been filled and what is left.',
    whatItIs: `<p>Every drone flight produces a 3D surface of the site. Cut/fill analysis compares two surfaces and calculates the difference. Where the new surface is lower, material was cut. Where it is higher, material was filled. The result is a color-coded map plus cut and fill volumes, broken out by area if you need them.</p>
<p>There are two kinds of comparison, and most earthwork jobs use both:</p>
<ul>
<li><strong>Flight to flight.</strong> Compare this month's site to last month's to see how much dirt actually moved in the period. Good for pay applications and production tracking.</li>
<li><strong>Flight to design.</strong> Compare the current ground to the design finished-grade surface from your engineer's model. Good for seeing what is left to cut or fill, and where the site is high or low.</li>
</ul>`,
    whoFor: {
      lead: 'Cut/fill tracking is built for the people who move dirt and the people who pay for it:',
      items: [
        '<strong>Earthwork and site-work contractors</strong> checking production, planning equipment and backing up pay quantities.',
        '<strong>General contractors</strong> verifying a sub’s claimed quantities before approving a pay app.',
        '<strong>Owners and owner’s reps</strong> who want an independent number on unit-price earthwork.',
        '<strong>Civil engineers</strong> who want to see how the field compares to their grading plan before the final surveys.',
      ],
    },
    sections: [
      {
        h2: 'Pay-quantity verification',
        body: `<p>On unit-price earthwork, the yards claimed drive the money. A drone comparison between two dated flights gives the GC and the earthwork sub the same number from the same data. When everyone is looking at the same surface, quantity arguments get shorter.</p>
<p>The key is having a good original-ground surface before work starts. If you are about to break ground, fly it first. Without a starting surface, any later quantity is an estimate.</p>`,
      },
      {
        h2: 'Haul-off and import checks',
        body: `<p>Truck counts are only as good as the tickets and the assumed load size. A flight-to-flight comparison shows the in-place volume that left or arrived. Comparing that to the truck count is a simple way to spot a problem with load size, swell factors or tickets.</p>
<p>Remember that drones measure in-place (bank) volume on the ground. Material in a truck is loose and takes up more space. We report in-place volumes and you apply the swell or shrink factors you use.</p>`,
      },
      {
        h2: 'Working from your design files',
        body: `<p>Send us the design surface from Civil 3D (LandXML or a TIN in DWG) and the grading plan. We line the drone surface up with the design in the same coordinate system and run the comparison. If the design file needs cleanup, such as missing breaklines or a surface that does not cover the whole site, we will flag it before reporting numbers.</p>`,
      },
    ],
    deliverables: [
      { name: 'Color cut/fill heat map with legend', format: 'PDF / GeoTIFF' },
      { name: 'Cut, fill and net volumes by area', format: 'PDF report + CSV' },
      { name: 'Current surface for your CAD or machine control team', format: 'LandXML / DWG (TIN)' },
      { name: 'Contours of the current ground', format: 'DXF / DWG' },
      { name: 'Orthomosaic for the same date', format: 'GeoTIFF / KMZ' },
      { name: 'Accuracy (checkpoint) report', format: 'PDF' },
    ],
    accuracy: `<p>Comparisons are only as good as the surfaces being compared. Every flight used for quantities is tied to ground control, and independent checkpoints are measured and reported. We keep the same control network from flight to flight so changes reflect real dirt movement, not shifts in the data.</p>`,
    mappingNote: true,
    related: ['stockpile-volume-measurement', 'construction-progress-monitoring', '3d-site-models-point-clouds'],
    faqs: [
      {
        q: 'Can you compare to our engineer’s design surface?',
        a: 'Yes. Send the design surface as LandXML or a TIN in DWG. We compare it to the current ground and report what is left to cut and fill.',
      },
      {
        q: 'What if nobody flew the site before work started?',
        a: 'Then there is no true original-ground surface from the drone. We can compare against an existing survey surface if you have one, or start tracking from today so every later period is measured.',
      },
      {
        q: 'Do you report bank or loose yards?',
        a: 'Drone data measures in-place volume on the ground. We report those numbers and list them clearly so you can apply your own swell and shrink factors.',
      },
      {
        q: 'How often should we fly an earthwork job?',
        a: 'Most mass-grading jobs fly monthly to match the pay cycle. Fast-moving jobs fly every two weeks. We can match your pay-app dates.',
      },
      {
        q: 'Can my machine control team use the surface?',
        a: 'We deliver the current ground as LandXML or a DWG surface. Your machine control or GPS team can load it like any other surface.',
      },
    ],
    sampleLabel: '[ADD SAMPLE CUT/FILL MAP]',
    sampleCaption: 'Sample cut/fill heat map and volume table (add once available).',
  },

  // ------------------------------------------------------------------ 5
  {
    slug: 'construction-progress-monitoring',
    name: 'Construction Progress Monitoring',
    short: 'Progress Monitoring',
    icon: 'calendar',
    title: 'Drone Construction Progress Monitoring | DFW',
    description:
      'Scheduled drone flights for DFW construction: weekly, bi-weekly or monthly maps, photos and video in a timestamped archive for OAC meetings and pay apps.',
    h1: 'Drone Construction Progress Monitoring',
    serviceType: 'Construction progress monitoring',
    summary:
      'Weekly, bi-weekly or monthly flights that build a dated visual record of the whole job: maps, photos and video for OAC meetings, pay apps and owner updates.',
    intro:
      'Same site, same angles, on a schedule. We fly your project weekly, every two weeks or monthly and deliver a map, photos and video in a timestamped archive the whole team can open.',
    whatItIs: `<p>Progress monitoring is a recurring flight plan for an active job. On each visit we fly an orthomosaic of the whole site and capture a standard set of oblique photos from the same positions and angles, so every month lines up with the last. Short video clips are added when you want them for owner updates or marketing.</p>
<p>Everything goes into a dated archive with a web viewer. Anyone on the project team can open a link, pick a date, and see the site as it was. You can put two dates side by side and see what changed.</p>
<p>Because the schedule is set up front, you do not have to remember to call us. We put the flights on the calendar around your pay cycle or OAC meetings and handle the airspace authorization each time.</p>`,
    whoFor: {
      lead: 'Progress plans are used by the whole project team, each for different reasons:',
      items: [
        '<strong>Project managers</strong> who need current images for OAC meetings and monthly reports.',
        '<strong>Superintendents</strong> coordinating subs, laydown and logistics on large sites.',
        '<strong>Owners, developers and lenders</strong> who want proof of progress before releasing a draw.',
        '<strong>Project engineers</strong> backing up pay applications with dated images.',
        '<strong>Claims and risk teams</strong> who need a timestamped record if a delay or damage dispute comes up later.',
      ],
    },
    sections: [
      {
        h2: 'What each visit includes',
        body: `<ul>
<li>A full-site orthomosaic, dated and georeferenced</li>
<li>A standard set of oblique photos from the same positions every visit</li>
<li>Optional short video flyover for owner updates and marketing</li>
<li>Upload to the shared archive and web viewer, with a link sent to your list</li>
<li>Optional add-ons: stockpile volumes, cut/fill comparison or a design overlay on the same flight</li>
</ul>`,
      },
      {
        h2: 'How often should you fly?',
        body: `<p><strong>Weekly</strong> fits fast-moving or high-stakes jobs: large tilt-wall and logistics buildings, multifamily podiums, and sites where the owner wants close visibility.</p>
<p><strong>Bi-weekly</strong> is the most common choice for active commercial projects. It catches the big changes and lines up with most two-week look-ahead schedules.</p>
<p><strong>Monthly</strong> works well for longer schedules and for matching monthly pay applications and lender draws.</p>
<p>Many jobs fly more often during sitework and less once the building is dried in. We can change the schedule as the job changes. See <a href="/pricing/">monthly plans</a>.</p>`,
      },
      {
        h2: 'Records that hold up later',
        body: `<p>When there is a dispute about when work happened, what condition an area was in, or whether a sub was on schedule, a dated, scaled map is hard to argue with. Our archive keeps every flight with its date and time, so the record is there when you need it, even months after the fact.</p>`,
      },
    ],
    deliverables: [
      { name: 'Dated orthomosaic of each visit', format: 'GeoTIFF / KMZ / web viewer' },
      { name: 'Standard oblique photo set', format: 'JPG (high resolution)' },
      { name: 'Short video flyover (optional)', format: 'MP4' },
      { name: 'Side-by-side date comparison', format: 'Web viewer' },
      { name: 'Timestamped archive for the life of the job', format: 'Shareable link' },
      { name: 'Monthly summary sheet for OAC or lender (optional)', format: 'PDF' },
    ],
    accuracy: `<p>Progress maps are visual records first. Each one is georeferenced so it lines up with your site plan and with earlier flights. When a visit also includes volumes or cut/fill, we tie that flight to ground control and include an accuracy (checkpoint) report.</p>`,
    mappingNote: true,
    related: ['orthomosaic-site-mapping', 'site-plan-overlays-as-builts', 'cut-fill-earthwork-tracking'],
    faqs: [
      {
        q: 'How often should we fly progress?',
        a: 'Bi-weekly is the most common. Weekly for fast or high-visibility jobs, monthly to match pay apps and lender draws. You can change frequency as the job moves from sitework to vertical.',
      },
      {
        q: 'Who can see the flights?',
        a: 'Anyone you send the link to. Owners, lenders, architects and subs can open the archive in a browser without an account or software.',
      },
      {
        q: 'What happens if weather cancels a flight?',
        a: 'We reschedule to the next safe flying window and tell you right away. Rain, high wind and low clouds are the usual reasons. We keep the visit as close to the planned date as we can.',
      },
      {
        q: 'Can you add volumes to a progress flight?',
        a: 'Yes. Stockpile volumes and cut/fill comparisons can be added to any scheduled visit, so you get both from one flight.',
      },
      {
        q: 'Is there a minimum term?',
        a: `Progress plans have a minimum term so we can plan the schedule and keep pricing low. Current terms are on the <a href="/pricing/">pricing page</a>.`,
      },
    ],
    sampleLabel: '[ADD SAMPLE PROGRESS SERIES]',
    sampleCaption: 'Sample month-by-month progress series (add once a client approves sharing).',
  },

  // ------------------------------------------------------------------ 6
  {
    slug: 'site-plan-overlays-as-builts',
    name: 'Site Plan Overlays & As-Built Documentation',
    short: 'Overlays & As-Builts',
    icon: 'layers',
    title: 'Drone Site Plan Overlays & As-Built Mapping | DFW',
    description:
      'Overlay CAD site plans on current drone maps and document underground utilities before backfill. As-built drone mapping for DFW construction sites.',
    h1: 'Site Plan Overlays and As-Built Drone Mapping',
    serviceType: 'As-built drone mapping',
    summary:
      'Your CAD site plan laid over a current drone map, plus a dated record of underground work before it gets buried.',
    intro:
      'See the plan on the ground. We overlay your CAD site plan on a current drone map so you can spot conflicts early, and we document utilities and underground work before backfill so there is a record of where things went.',
    whatItIs: `<p>A site plan overlay places your design drawings (site plan, grading, utility or paving plan) on top of a georeferenced drone map in the same coordinate system. Building pads, curb lines, utilities and property lines from the plan appear over the real site. Misalignments, encroachments and conflicts that are hard to see in CAD alone become obvious.</p>
<p>As-built documentation uses the same tools to record what was actually built. The most valuable time to fly is before backfill: once a trench is closed, the pipe is gone from view for good. A quick flight while it is open captures its location on a measurable map, with photos you can zoom into.</p>`,
    whoFor: {
      lead: 'Overlays and as-built mapping help teams catch problems early and keep better records:',
      items: [
        '<strong>Superintendents and project managers</strong> checking that layout matches the plan before concrete or paving.',
        '<strong>Utility and underground contractors</strong> documenting lines, structures and stub-outs before backfill.',
        '<strong>Owners and facility managers</strong> who want a visual record of what is under the ground for future work.',
        '<strong>Civil engineers</strong> reviewing field conditions against design during construction.',
      ],
    },
    sections: [
      {
        h2: 'Catch problems while they are cheap to fix',
        body: `<p>An overlay can show a detention pond excavated in the wrong place, a drive approach that will not meet the street where the plan says, or a building pad that does not line up with the setback. Finding that from a map is far cheaper than finding it after the forms are set or the paving is down.</p>`,
      },
      {
        h2: 'Before-backfill flights',
        body: `<p>Call us when a utility run, a storm system or a foundation is open and ready to cover. We fly it quickly, usually without holding up the crew, and add the images and map to your project record. On progress plans, we can time scheduled visits around major underground work.</p>
<p>These records are visual and measurable, which is useful for locating lines later. They are not a substitute for a sealed as-built survey where one is required by your contract or the city.</p>`,
      },
      {
        h2: 'Common conflicts an overlay catches',
        body: `<ul>
<li>Building pads or foundations staked a few feet off the plan</li>
<li>Detention ponds, swales and inlets that do not match the grading plan</li>
<li>Drive approaches, curb returns and sidewalks that will not tie into existing streets as drawn</li>
<li>Laydown, stockpiles or trailers sitting in future building, pavement or utility areas</li>
<li>Existing features, such as fences, power poles or trees, that the plan does not show</li>
</ul>
<p>None of these replace your layout surveyor's checks. They give the superintendent an early warning, while there is still time to fix the problem cheaply.</p>`,
      },
      {
        h2: 'What we need from you',
        body: `<p>Send the CAD files (DWG or DXF) and tell us the coordinate system they are drawn in. If the plan is in a local or assumed coordinate system, we will need a few tie points to line it up. We will let you know if the files need adjusting before we can overlay them correctly.</p>`,
      },
    ],
    deliverables: [
      { name: 'Site plan overlaid on drone orthomosaic', format: 'PDF / GeoTIFF' },
      { name: 'Overlay in Google Earth', format: 'KMZ' },
      { name: 'Shareable web map with plan layers', format: 'Browser link' },
      { name: 'Before-backfill photo set and map', format: 'JPG / GeoTIFF' },
      { name: 'Orthomosaic for use in your CAD', format: 'GeoTIFF / ECW on request' },
      { name: 'Accuracy (checkpoint) report when control is used', format: 'PDF' },
    ],
    accuracy: `<p>How tightly the overlay lines up depends on the accuracy of both the drone map and the CAD file. For overlays and as-built records that need to be measured from, we use ground control, measure checkpoints and include the results with the deliverable.</p>`,
    mappingNote: true,
    related: ['orthomosaic-site-mapping', 'construction-progress-monitoring', '3d-site-models-point-clouds'],
    faqs: [
      {
        q: 'What files do you need for an overlay?',
        a: 'DWG or DXF site, grading or utility plans, and the coordinate system they are drawn in. If the plan uses an assumed coordinate system, we need a few tie points to align it.',
      },
      {
        q: 'How fast can you fly before backfill?',
        a: 'Tell us as early as you can when a trench will be open. We fit short before-backfill flights into the schedule and keep the visit short so the crew is not held up.',
      },
      {
        q: 'Is a drone as-built the same as an as-built survey?',
        a: 'No. A drone as-built map is a visual, measurable record. Where your contract or the city requires a sealed as-built survey, that must be done by a licensed surveyor.',
      },
      {
        q: 'Can you overlay the plan on older flights too?',
        a: 'Yes. Any flight in your archive can be used with the overlay, which is useful for comparing work over time.',
      },
    ],
    sampleLabel: '[ADD SAMPLE PLAN OVERLAY]',
    sampleCaption: 'Sample site plan overlay on a drone map (add once available).',
  },

  // ------------------------------------------------------------------ 7
  {
    slug: '3d-site-models-point-clouds',
    name: '3D Site Models & Point Clouds',
    short: '3D Models',
    icon: 'cube',
    title: 'Drone 3D Site Models & Point Clouds | DFW',
    description:
      'Drone 3D mesh models and LAS/LAZ point clouds of DFW construction sites for engineers, VDC and BIM teams. OBJ, LAS/LAZ and shareable 3D viewer.',
    h1: 'Drone 3D Site Models and Point Clouds',
    serviceType: 'Drone 3D site model',
    summary:
      'Textured 3D models and dense point clouds of the site and structures for engineers, VDC/BIM teams and anyone who needs to see the job in three dimensions.',
    intro:
      'A 3D model lets you walk the site from your desk. We build textured mesh models and dense point clouds from drone data, ready for your VDC, BIM or engineering software.',
    whatItIs: `<p>When the drone photographs a site from many positions and angles, processing software finds the same points in different photos and works out where each one sits in 3D space. The result is a <strong>point cloud</strong>: millions of measured points, each with a position and a color. From the point cloud, we can build a <strong>mesh</strong>: a continuous 3D surface with the photo texture draped on it.</p>
<p>The point cloud is the measurement data. Engineers and VDC teams use it to extract surfaces, check clearances and compare against design models. The mesh is the visual model. It is what owners, architects and marketing teams use to see the site and building from any angle.</p>`,
    whoFor: {
      lead: '3D data is most useful when the shape of things matters, not just their position on a map:',
      items: [
        '<strong>VDC and BIM teams</strong> bringing existing conditions into Navisworks, Revit or similar tools for coordination.',
        '<strong>Civil and structural engineers</strong> who need existing-condition geometry for renovation, expansion or tie-in work.',
        '<strong>General contractors</strong> planning crane picks, staging and logistics around existing structures.',
        '<strong>Owners and developers</strong> who want an interactive model for presentations and investor updates.',
      ],
    },
    sections: [
      {
        h2: 'Nadir plus oblique for better models',
        body: `<p>A standard mapping flight looks straight down. That is ideal for maps but weak on vertical faces such as building walls, retaining walls and tank sides. For 3D work we add oblique passes (camera tilted) and, where needed, orbits around structures. The model comes out with cleaner walls, edges and rooflines.</p>`,
      },
      {
        h2: 'Working with your software',
        body: `<p>Point clouds come as LAS or LAZ, the standard formats that Civil 3D, ReCap, Navisworks, Global Mapper and most GIS tools read. Meshes come as OBJ (with textures) or other common formats on request. Everything is in a stated coordinate system so it lines up with your other project data. If your team has a preferred format or coordinate setup, tell us before the flight.</p>
<p>For people who do not have 3D software, we also provide a browser link to view, orbit and measure the model.</p>`,
      },
      {
        h2: 'How teams use 3D models',
        body: `<p>VDC teams use point clouds to check new work against existing structures, such as a canopy tying into an existing building or a new road meeting an existing bridge. Engineers use them to pull elevations and clearances without another site visit. Superintendents use the mesh to plan crane locations, picks and staging around tight existing conditions. Owners and developers use the model in presentations, because a 3D view of the real site tells the story faster than a set of drawings.</p>`,
      },
      {
        h2: 'Limits worth knowing',
        body: `<p>Photo-based models need texture and light to work well. Glass, water, shiny metal roofs and deep shadow can produce gaps or noise. Thin objects such as power lines, rebar and fences often do not model well. We plan flights around these issues and tell you up front if part of the site is likely to be weak in the model.</p>`,
      },
    ],
    deliverables: [
      { name: 'Dense point cloud (colorized)', format: 'LAS / LAZ' },
      { name: 'Textured 3D mesh', format: 'OBJ (others on request)' },
      { name: 'Shareable 3D viewer with measuring tools', format: 'Browser link' },
      { name: 'Orthomosaic and elevation model from the same flight', format: 'GeoTIFF' },
      { name: 'Accuracy (checkpoint) report when control is used', format: 'PDF' },
    ],
    accuracy: `<p>3D models used for measurement or design are tied to ground control, and independent checkpoints are compared against the model and reported. Models used only for visualization can be flown without control. We will agree on which one you need before the flight.</p>`,
    mappingNote: true,
    related: ['orthomosaic-site-mapping', 'site-plan-overlays-as-builts', 'cut-fill-earthwork-tracking'],
    faqs: [
      {
        q: 'What is the difference between a point cloud and a mesh?',
        a: 'A point cloud is millions of measured 3D points and is used for measurement and design. A mesh is a continuous textured surface built from those points and is used mostly for viewing.',
      },
      {
        q: 'What file formats do you deliver?',
        a: 'LAS or LAZ for point clouds, OBJ for meshes, GeoTIFF for the orthomosaic and elevation model, and a browser link for viewing. Other formats are available on request.',
      },
      {
        q: 'Can we bring the model into Revit or Navisworks?',
        a: 'Yes. Point clouds in LAS/LAZ can be indexed with Autodesk ReCap and brought into Revit or Navisworks. Tell us your coordinate setup and we will match it.',
      },
      {
        q: 'Do you use LiDAR?',
        a: `We choose the sensor based on the site and what you need. Ask us when you request a quote and we will tell you what we plan to use and why.`,
      },
    ],
    sampleLabel: '[ADD SAMPLE 3D MODEL VIEW]',
    sampleCaption: 'Sample 3D site model screenshot (add once available).',
  },
];

/** Services that are live with the current settings. */
export const services: Service[] = allServices.filter((s) => !s.survey || site.surveyingEnabled);
export const getService = (slug: string) => services.find((s) => s.slug === slug);

/** Choices for the quote form's "Services needed" checkboxes. */
export const serviceOptions: string[] = [...services.map((s) => s.name), 'Not sure yet'];
