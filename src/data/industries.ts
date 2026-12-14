/** Industry pages (/industries/[slug]/). Body copy may contain simple HTML. */
export interface Industry {
  slug: string;
  name: string;
  short: string;
  icon: string;
  title: string;
  description: string;
  h1: string;
  summary: string;
  intro: string;
  sections: { h2: string; body: string }[];
  /** Service slugs most relevant to this customer (non-survey ones always exist). */
  services: string[];
  faqs: { q: string; a: string }[];
}

export const industries: Industry[] = [
  {
    slug: 'general-contractors',
    name: 'General Contractors',
    short: 'General Contractors',
    icon: 'shield',
    title: 'Drone Mapping for General Contractors | DFW',
    description:
      'Drone progress flights, site maps and volume checks for DFW general contractors. Better OAC meetings, backed-up pay apps and fewer site walks.',
    h1: 'Drone Mapping for General Contractors',
    summary: 'Progress records for OAC meetings and pay apps, logistics maps and quantity checks on subs.',
    intro:
      'You are coordinating a dozen subs, an owner, an architect and a lender, and every one of them wants to know where the job stands. A scheduled drone flight answers that question with a dated map instead of a paragraph.',
    sections: [
      {
        h2: 'Better OAC meetings',
        body: `<p>Owner-architect-contractor meetings go faster when everyone is looking at the same current picture. Put this week's orthomosaic on the screen and walk the site from the conference room: where the pad is, which buildings are dried in, where paving stands, and where the laydown yard moved. Questions that used to need a site walk get answered in the meeting.</p>
<p>Because every flight is archived with its date, you can also put two dates side by side. That is a simple, honest way to show progress over the last period, or to show where a delay started.</p>`,
      },
      {
        h2: 'Pay applications that are easier to approve',
        body: `<p>Owners and lenders release money faster when they can see the work. A dated map and a standard photo set attached to each pay application gives the owner's rep and the lender's inspector something concrete to check against the schedule of values. On sitework-heavy jobs, add cut/fill or stockpile volumes to back up unit-price quantities.</p>
<p>It works the other way too. Before you approve a sub's pay request for earthwork or import, check the yards against a flight-to-flight comparison. It is your money on the line.</p>`,
      },
      {
        h2: 'Sub coordination and site logistics',
        body: `<p>Large commercial and industrial sites change every week. A current map is the easiest way to show a new sub where to stage, where the haul route runs, where the fire lane must stay clear, and where the crane will sit. Draw the logistics plan on the map, send the link, and update it when the site changes.</p>
<p>Superintendents also use flights to catch problems early: ponding after a rain, erosion control that needs repair, material stored in the wrong place, or trades working in each other's way.</p>`,
      },
      {
        h2: 'Records for claims and closeout',
        body: `<p>When a dispute comes up, the side with the better records usually does better. A timestamped archive of the whole job, from clearing to final paving, documents conditions, sequence and timing. Fly before backfill on underground work and you also have a record of where utilities were placed, which helps at closeout and for the owner's facility team later.</p>`,
      },
      {
        h2: 'Preconstruction and the first flight',
        body: `<p>The most useful flight on any job is the first one. A map of the site before mobilization documents existing conditions: the state of neighboring properties, existing pavement and curbs, drainage, trees and anything left behind by the last owner. If a neighbor later claims damage, or the owner asks what the site looked like at notice to proceed, you have a dated, scaled answer.</p>
<p>The same flight gives your estimators and project team a current base map for logistics planning, and gives the earthwork sub an original-ground surface to measure against later.</p>`,
      },
      {
        h2: 'How GCs usually set it up',
        body: `<p>Most GCs start with a <a href="/services/construction-progress-monitoring/">progress monitoring plan</a> at bi-weekly or monthly frequency, timed to the pay cycle. Volumes, cut/fill and overlays are added to scheduled visits when sitework calls for them. One point of contact handles every flight, so your project team does not have to manage another vendor. See <a href="/pricing/">monthly plans</a>.</p>`,
      },
    ],
    services: ['construction-progress-monitoring', 'orthomosaic-site-mapping', 'site-plan-overlays-as-builts', 'stockpile-volume-measurement'],
    faqs: [
      {
        q: 'Can the owner and lender see the flights directly?',
        a: 'Yes. Send them the archive link. It opens in a browser with no account or software, so they can check progress whenever they want.',
      },
      {
        q: 'Can you time flights to our pay-app dates?',
        a: 'Yes. We set the schedule around your pay cycle or OAC meetings so the images are current when you need them.',
      },
    ],
  },
  {
    slug: 'civil-earthwork-contractors',
    name: 'Civil & Earthwork Contractors',
    short: 'Civil & Earthwork',
    icon: 'cutfill',
    title: 'Drone Cut/Fill & Volumes for Earthwork Contractors',
    description:
      'Drone cut/fill maps, stockpile volumes and haul checks for DFW civil, earthwork and site-work contractors. Know where the dirt is; back up quantities.',
    h1: 'Drone Data for Civil and Earthwork Contractors',
    summary: 'Cut/fill against design, haul-off checks, stockpile volumes and surfaces for machine control.',
    intro:
      'Dirt is money. On a mass-grading job, the difference between the yards you think you moved and the yards you actually moved shows up in your margin. Drone surfaces give you a fast, repeatable number for both.',
    sections: [
      {
        h2: 'Cut/fill against the design',
        body: `<p>Compare the current ground to the design finished-grade surface and see, in color, where the site is high and where it is low. The report gives cut and fill volumes still remaining, so you can plan equipment and decide whether you are long or short on material before it becomes an import or export problem.</p>
<p>Fly early, before you break ground. An accurate original-ground surface is the foundation of every quantity you will claim on the job.</p>`,
      },
      {
        h2: 'Haul verification',
        body: `<p>Truck tickets and load counts are only estimates of what left the site. A flight-to-flight comparison measures the in-place change. When the two numbers do not agree, you know to look at load sizes, swell factors or tickets. Some contractors check every month; others check whenever the numbers feel off.</p>`,
      },
      {
        h2: 'Stockpiles and material on hand',
        body: `<p>Topsoil saved for reuse, select fill brought in for pads, spoil waiting for haul-off, base material for paving: every pile on the job is money. A <a href="/services/stockpile-volume-measurement/">stockpile volume report</a> measures all of them from one flight, without anyone climbing the piles.</p>`,
      },
      {
        h2: 'Pay quantities that stand up',
        body: `<p>When the GC or owner questions your quantities, a comparison of two dated surfaces with a checkpoint accuracy report is hard to argue with. Both sides see the same data. That tends to turn a long argument into a short conversation.</p>`,
      },
      {
        h2: 'Start with original ground',
        body: `<p>Every quantity on the job is measured against the original ground. If the first flight happens after the scrapers are already working, the starting surface is gone for good and every later number becomes an argument. A flight before you break ground costs little compared with the yards it protects. If you are bidding a job, put the first flight in your schedule.</p>`,
      },
      {
        h2: 'Wet weather and rework',
        body: `<p>North Texas clay does not forgive rain. After a wet stretch, flights show where water is standing, where the pad needs rework and how much material was lost or has to be brought back. Dated maps also document weather impacts if you need to support a time extension or a change order for rework.</p>`,
      },
      {
        h2: 'Surfaces your team can use',
        body: `<p>We deliver the current ground as LandXML or a DWG surface, ready for your estimator, your engineer, or your GPS and machine-control team. Contours come as DXF. Everything is in Texas State Plane North Central Zone, US survey feet, unless you need something else.</p>
<p>Most earthwork contractors fly monthly to match the pay cycle, and every two weeks during heavy mass grading. Recurring flights cost less per visit; see <a href="/pricing/">monthly plans</a>.</p>`,
      },
    ],
    services: ['cut-fill-earthwork-tracking', 'stockpile-volume-measurement', '3d-site-models-point-clouds', 'orthomosaic-site-mapping'],
    faqs: [
      {
        q: 'Can you use our engineer’s design surface?',
        a: 'Yes. Send it as LandXML or a TIN in DWG and we will compare it to the current ground.',
      },
      {
        q: 'Do drone volumes account for swell and shrink?',
        a: 'Drone volumes are in-place measurements. We report them clearly so you can apply the swell and shrink factors you use for each material.',
      },
      {
        q: 'Can you match our pay-app cutoff dates?',
        a: 'Yes. We schedule flights a few days before your pay-app or progress-estimate cutoff, so the quantities in the report are current when you submit them. If weather pushes a flight, we fly at the next safe window and note the date in the report.',
      },
    ],
  },
  {
    slug: 'developers-land-planners',
    name: 'Developers & Land Planners',
    short: 'Developers & Land',
    icon: 'pin',
    title: 'Drone Mapping for Developers & Land Planners | DFW',
    description:
      'Current aerial maps and 3D site context for DFW developers and land planners: pre-purchase review, planning exhibits, investor updates and progress.',
    h1: 'Drone Mapping for Developers and Land Planners',
    summary: 'Current site context before you buy, exhibits for planning, and progress updates for investors.',
    intro:
      'Land in DFW moves fast, and online aerials are often a year or more out of date. A fresh drone map shows what is on the ground today, before you close, before you design, and while you build.',
    sections: [
      {
        h2: 'Before you buy',
        body: `<p>Due diligence is easier with a current, high-resolution map of the whole tract. See existing structures, fences, drainage paths, ponds, tree lines, dumping, access points and adjacent development. Overlay the property line from a survey or plat to see what falls inside it. Share the link with your partners, engineer and broker so everyone is working from the same picture.</p>
<p>For a quick look at terrain, an elevation model from the same flight shows high and low areas and where water goes. It is not a survey, but it helps you ask the right questions before you spend money on one.</p>`,
      },
      {
        h2: 'Planning and entitlement exhibits',
        body: `<p>A clean, current aerial is the best background for concept plans, zoning exhibits and community meetings. Lay your concept plan over the drone map and people can see exactly what you propose, where, and how it relates to the neighbors. We deliver the map in formats your land planner and civil engineer can use directly.</p>`,
      },
      {
        h2: 'Investor and lender updates',
        body: `<p>Investors want to see their money at work. A monthly progress package with a map, a set of photos taken from the same spots each month, and a short video tells the story better than a written report. Lenders can use the same archive to check progress before releasing a draw.</p>`,
      },
      {
        h2: 'Keeping an eye on multiple sites',
        body: `<p>If you have several projects across the metroplex, a scheduled flight plan gives you a consistent look at all of them without driving from Frisco to Fort Worth. Every site is flown the same way, archived the same way, and opened from the same kind of link.</p>`,
      },
      {
        h2: 'Phased communities',
        body: `<p>Master-planned communities are built in phases: mass grading, then streets and utilities, then lots, amenities and the next phase. A scheduled flight across the whole community shows each phase at a glance, which helps when you are coordinating several contractors and builders, answering questions from the city, or reporting lot delivery dates to builders and partners.</p>`,
      },
      {
        h2: 'Marketing',
        body: `<p>Aerial images and video of a finished development, or of a pad-ready site, are strong marketing for leasing and sales. We can capture marketing-grade stills and video on the same visit as a mapping flight.</p>
<p>Most developers start with a single site map during due diligence, then move to a <a href="/services/construction-progress-monitoring/">progress monitoring plan</a> once construction starts.</p>`,
      },
    ],
    services: ['orthomosaic-site-mapping', 'construction-progress-monitoring', '3d-site-models-point-clouds', 'site-plan-overlays-as-builts'],
    faqs: [
      {
        q: 'Can you map land we do not own yet?',
        a: 'We need the property owner’s permission to launch and land on the property, and we follow FAA rules for the flight. Tell us the situation and we will tell you what is possible.',
      },
      {
        q: 'Is a drone map enough for due diligence?',
        a: 'It is a fast way to see current conditions. It does not replace a boundary survey, title work or environmental reports. Use it alongside those.',
      },
      {
        q: 'Can we use the imagery in marketing materials?',
        a: 'Yes. The imagery we capture for your project is yours to use in brochures, websites, leasing packages and investor decks. If you want marketing-quality stills or video, tell us when you book so we can plan the flight and lighting for it.',
      },
    ],
  },
  {
    slug: 'commercial-industrial-logistics',
    name: 'Commercial, Industrial & Logistics',
    short: 'Commercial & Industrial',
    icon: 'layers',
    title: 'Drone Mapping for Industrial & Logistics Projects',
    description:
      'Drone progress maps, volumes and 3D models for DFW commercial, industrial and logistics construction: big pads, distribution centers, business parks.',
    h1: 'Drone Mapping for Commercial, Industrial and Logistics Projects',
    summary: 'Large-pad progress, paving and site tracking on distribution centers, logistics parks and commercial sites.',
    intro:
      'Distribution centers and industrial buildings are big, flat and fast. A crew walking a 50-acre site cannot see it all. A drone flight can, in one visit, and it shows the whole site in one picture.',
    sections: [
      {
        h2: 'Large-pad progress',
        body: `<p>On a big tilt-wall or pre-engineered building, the critical path often runs through the pad: mass grading, lime or cement stabilization, proof rolling, under-slab utilities, and the slab pours. A scheduled flight shows exactly how far each step has gone across the whole footprint. Compare dates to see the pace and where crews need to be next.</p>`,
      },
      {
        h2: 'Paving, truck courts and site work',
        body: `<p>Truck courts, trailer parking, drive aisles and detention ponds make up a big share of an industrial site. Progress maps show paving placed by area, where curb and gutter is in, and where storm structures stand. Add cut/fill for the earthwork phases and stockpile volumes for base and fill material on site.</p>`,
      },
      {
        h2: 'Multi-building logistics parks',
        body: `<p>On a park with several buildings at different stages, one flight covers all of them. The archive becomes the shared record for the developer, the GC, the lender and future tenants. When a building leases up, the same imagery makes a strong marketing piece.</p>`,
      },
      {
        h2: 'Commercial and multifamily',
        body: `<p>Retail centers, medical office, hospitality and multifamily projects tend to have tighter sites with more trades working on top of each other. Here the value is in logistics, sub coordination and dated records. Oblique photos and short video work well for owner updates, and 3D models help with tight-site crane and staging plans.</p>`,
      },
      {
        h2: 'Lender draws on spec buildings',
        body: `<p>Speculative industrial buildings are financed on draws, and lenders want proof of progress before releasing money. A dated orthomosaic and a standard photo set at each draw date give the lender's inspector a clear view of the whole site, not just the parts visible from the gate. Developers can share the same archive link with equity partners.</p>`,
      },
      {
        h2: 'Records for tenants and closeout',
        body: `<p>When a building is leased, the tenant often wants to know what is under the truck court, where utilities run and how the site drains. Before-backfill flights and a final as-built map give the owner a record to hand over. Facility teams use the same imagery years later when they plan expansions or repairs.</p>`,
      },
      {
        h2: 'Working around active operations',
        body: `<p>Expansions at existing plants, warehouses and campuses come with live traffic, security rules and safety programs. We follow your site-specific safety plan, coordinate launch areas and flight times with your team, and fly when it least disrupts operations.</p>
<p>Much of the industrial growth in DFW sits under busy airspace, especially near DFW International, Alliance and Love Field. We handle FAA authorization on every job. See <a href="/how-it-works/">how it works</a>.</p>`,
      },
    ],
    services: ['construction-progress-monitoring', 'cut-fill-earthwork-tracking', 'stockpile-volume-measurement', '3d-site-models-point-clouds'],
    faqs: [
      {
        q: 'Can you fly a large logistics site in one visit?',
        a: 'Most single-building sites are flown in one visit. Very large parks may be split across visits; we tell you the plan before we start.',
      },
      {
        q: 'Can you follow our site safety program?',
        a: 'Yes. We attend orientation where required, follow your PPE and site rules, and coordinate launch areas with your team.',
      },
      {
        q: 'Can tenants or brokers see the progress archive?',
        a: 'Yes, if you want them to. The archive is shared by link, so you decide who receives it. Many developers share a separate link with brokers and prospective tenants during lease-up, showing the building and site as they come together.',
      },
    ],
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
