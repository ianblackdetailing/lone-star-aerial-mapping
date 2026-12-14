/**
 * City pages (/drone-mapping/[slug]/). Each city has its own copy so pages are
 * genuinely local and not "doorway" pages. Local context is kept general and
 * accurate: corridors, growth areas, nearby airports. No invented projects.
 */
export interface City {
  slug: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  /** City-specific market/corridor paragraphs. */
  local: { h2: string; body: string };
  /** City-specific airspace paragraph. */
  airspace: string;
  /** What we see / do most in this city. */
  work: { h2: string; body: string };
  neighbors: string[];
  faqs: { q: string; a: string }[];
  lat: number;
  lon: number;
}

export const cities: City[] = [
  {
    slug: 'dallas',
    name: 'Dallas',
    title: 'Drone Mapping in Dallas, TX | Construction Sites',
    description:
      'Construction drone mapping in Dallas, TX: orthomosaics, stockpile volumes, cut/fill and progress monitoring. FAA airspace authorization on every job.',
    h1: 'Drone Mapping in Dallas, TX',
    intro:
      'From downtown infill to big distribution buildings in southern Dallas County, we map Dallas construction sites with one flight and one point of contact. Maps, volumes and progress records, delivered in formats your team already uses.',
    local: {
      h2: 'Building in Dallas',
      body: `<p>Dallas has every kind of construction in one city limit. Tight infill and mid-rise work in and around downtown, Uptown and the Design District. Redevelopment along the I-35E and US-75 corridors. Large industrial and distribution projects along I-20 and I-45 in southern Dallas and the surrounding parts of Dallas County, where warehouse pads can run dozens of acres.</p>
<p>Those jobs need different things. On a tight urban site, the map is mostly about logistics, neighbors and records. On a southern Dallas County logistics pad, it is about earthwork, stockpiles and tracking a big footprint from week to week. We set up each job for what it actually needs.</p>`,
    },
    airspace: `<p>Dallas is one of the most airspace-heavy places to fly in Texas. Dallas Love Field sits in the middle of the city, DFW International is just to the west, and Dallas Executive Airport serves the south side. Much of the city sits inside Class B or Class D airspace at drone altitudes. That does not mean you cannot map a Dallas site. It means the authorization has to be done right, every time. We check every site, get FAA authorization through LAANC or a FAA DroneZone request where needed, and plan the flight within the approved altitude.</p>`,
    work: {
      h2: 'What Dallas contractors use us for',
      body: `<p>On urban projects, the most requested deliverable is a <a href="/services/construction-progress-monitoring/">progress monitoring plan</a> for OAC meetings and lender draws, plus a pre-construction map to document neighboring properties before work begins. On larger sites in southern Dallas, contractors add <a href="/services/cut-fill-earthwork-tracking/">cut/fill tracking</a> and <a href="/services/stockpile-volume-measurement/">stockpile volumes</a> during sitework.</p>`,
    },
    neighbors: ['irving', 'plano', 'arlington'],
    faqs: [
      {
        q: 'Can you fly near Dallas Love Field?',
        a: 'Often, yes, with FAA authorization. Sites close to Love Field may be limited to lower altitudes, and a few spots near the runways may not be approved. We check your exact address before we quote.',
      },
      {
        q: 'Do you work on tight downtown sites?',
        a: 'Yes. We plan launch areas, flight paths and timing around neighbors, traffic and building heights, and follow FAA rules about flying over people.',
      },
    ],
    lat: 32.7767,
    lon: -96.797,
  },
  {
    slug: 'fort-worth',
    name: 'Fort Worth',
    title: 'Drone Mapping in Fort Worth, TX | Construction Sites',
    description:
      'Drone mapping for Fort Worth construction: Alliance and I-35W logistics sites, earthwork volumes, cut/fill and progress monitoring. Airspace handled.',
    h1: 'Drone Mapping in Fort Worth, TX',
    intro:
      'Fort Worth is growing in every direction, and a lot of that growth is big: logistics parks, master-planned communities and new roads. We map Fort Worth sites for the GCs, earthwork contractors and developers building them.',
    local: {
      h2: 'Building in Fort Worth',
      body: `<p>North Fort Worth, along I-35W and around AllianceTexas, has become one of the largest industrial and logistics areas in the country. Distribution centers there sit on huge, flat pads, and they go from raw ground to tilt-wall fast. That is exactly the kind of site where drone volumes and scheduled progress flights pay off.</p>
<p>Growth is not only up north. West Fort Worth along I-30 and south Fort Worth along the Chisholm Trail Parkway corridor are seeing new residential and commercial development, and closer in, redevelopment continues around downtown and the near south side. Each brings its own mix of earthwork, utilities and vertical work.</p>`,
    },
    airspace: `<p>Fort Worth has several controlled airports of its own: Fort Worth Alliance Airport in the north, Fort Worth Meacham International near the Northside, Spinks Airport to the south, and Naval Air Station Joint Reserve Base Fort Worth on the west side. The eastern edge of the city is also close to DFW International. We check each site's airspace, get FAA authorization when it is needed, and coordinate any special requirements near the military field before we schedule the flight.</p>`,
    work: {
      h2: 'What Fort Worth contractors use us for',
      body: `<p>On Alliance-area logistics work, the common setup is <a href="/services/cut-fill-earthwork-tracking/">cut/fill tracking</a> through mass grading, <a href="/services/stockpile-volume-measurement/">stockpile volumes</a> on imported fill and base, then <a href="/services/construction-progress-monitoring/">progress flights</a> once the building goes vertical. Developers of master-planned communities use <a href="/services/orthomosaic-site-mapping/">current site maps</a> to track phases of infrastructure and lots.</p>`,
    },
    neighbors: ['arlington', 'northlake', 'irving'],
    faqs: [
      {
        q: 'Can you fly near Alliance Airport?',
        a: 'In many cases, yes, with FAA authorization. Some areas close to the runways are limited to low altitudes. We check the exact site before quoting.',
      },
      {
        q: 'Do you cover the whole Fort Worth area?',
        a: 'Yes, including north Fort Worth, Alliance, west Fort Worth along I-30, and south Fort Worth, plus nearby cities like Haslet, Keller and Benbrook.',
      },
    ],
    lat: 32.7555,
    lon: -97.3308,
  },
  {
    slug: 'northlake',
    name: 'Northlake',
    title: 'Drone Mapping in Northlake, TX | I-35W Corridor',
    description:
      'Construction drone mapping in Northlake, TX and the Alliance/I-35W corridor: large logistics pads, earthwork volumes and scheduled progress flights.',
    h1: 'Drone Mapping in Northlake, TX',
    intro:
      'Northlake sits right in the middle of the Alliance/I-35W growth corridor in Denton County. Big distribution buildings and new neighborhoods are going up fast, and we map them from the first cut to the final paving.',
    local: {
      h2: 'The Alliance/I-35W corridor',
      body: `<p>Northlake is a small town that has grown quickly along I-35W, just north of AllianceTexas and near Texas Motor Speedway. Much of the new construction here is industrial: large distribution and logistics buildings with wide truck courts and big pads. Alongside the industrial work, master-planned residential communities are bringing new roads, utilities and lots.</p>
<p>Both kinds of projects move a lot of dirt in a short time. On sites this size, walking the job to see where things stand takes hours. A single flight shows the whole site.</p>`,
    },
    airspace: `<p>Northlake sits close to Fort Worth Alliance Airport, and parts of the area fall under its controlled airspace at drone altitudes. Other parts sit under higher airspace layers where no authorization is needed below 400 feet. The difference can come down to which side of the highway a site is on, so we check every address and get FAA authorization through LAANC where it is required.</p>`,
    work: {
      h2: 'What we do most in Northlake',
      body: `<p>The most common jobs here are <a href="/services/cut-fill-earthwork-tracking/">cut/fill tracking</a> against the design grade on industrial pads, <a href="/services/stockpile-volume-measurement/">stockpile volumes</a> for select fill and base, and bi-weekly <a href="/services/construction-progress-monitoring/">progress monitoring</a> for developers and lenders who are not on site every day. Residential developers also use <a href="/services/orthomosaic-site-mapping/">site maps</a> to track infrastructure across phases.</p>`,
    },
    neighbors: ['fort-worth', 'denton'],
    faqs: [
      {
        q: 'Do you also cover Justin, Roanoke and Haslet?',
        a: 'Yes. We work across the whole corridor, including Justin, Roanoke, Haslet and the Alliance area of north Fort Worth.',
      },
      {
        q: 'How often should a logistics building be flown?',
        a: 'Bi-weekly is common during sitework and slab work, then monthly once the building is dried in. You can adjust as the job moves.',
      },
    ],
    lat: 33.0857,
    lon: -97.2481,
  },
  {
    slug: 'denton',
    name: 'Denton',
    title: 'Drone Mapping in Denton, TX | Construction Sites',
    description:
      'Drone mapping for Denton, TX construction along I-35 and US-380: orthomosaic maps, stockpile volumes, cut/fill and progress monitoring for contractors.',
    h1: 'Drone Mapping in Denton, TX',
    intro:
      'Denton sits where I-35E and I-35W meet, with US-380 running east toward some of the fastest-growing towns in North Texas. We map Denton-area sites for contractors and developers working along those corridors.',
    local: {
      h2: 'Building in Denton',
      body: `<p>Denton has a different mix than the cities closer to Dallas. As the Denton County seat and home to two universities, it has public, institutional and campus work alongside new residential, commercial and industrial projects. Industrial development has been growing on the south side and along the I-35 corridors, and US-380 carries growth east toward Little Elm, Prosper and McKinney.</p>
<p>A lot of land around Denton is still open, which means many projects start from raw ground. That makes an early, accurate original-ground surface especially valuable for earthwork tracking later. Campus and public projects, on the other hand, usually sit among occupied buildings, where flights are scheduled around classes, events and foot traffic.</p>`,
    },
    airspace: `<p>Denton Enterprise Airport on the west side of town has a control tower, so sites around it are in Class D airspace and need FAA authorization. Much of the rest of Denton sits outside controlled airspace at drone altitudes. We check every site, and if authorization is needed we request it through LAANC as part of the job.</p>`,
    work: {
      h2: 'What Denton projects use us for',
      body: `<p>On land development and earthwork-heavy jobs, contractors use <a href="/services/cut-fill-earthwork-tracking/">cut/fill tracking</a> and <a href="/services/stockpile-volume-measurement/">stockpile volumes</a>. Institutional and commercial projects tend to use <a href="/services/construction-progress-monitoring/">progress monitoring</a> for owner and board updates, and <a href="/services/3d-site-models-point-clouds/">3D models</a> when work ties into existing buildings.</p>`,
    },
    neighbors: ['northlake', 'frisco', 'prosper'],
    faqs: [
      {
        q: 'Do you fly campus or institutional projects?',
        a: 'Yes, with the owner’s permission and coordination with campus or facility staff. We follow FAA rules about flying over people and plan flights around busy times.',
      },
      {
        q: 'Do you cover the US-380 corridor east of Denton?',
        a: 'Yes. We work along US-380 from Denton through Cross Roads, Little Elm, Prosper and McKinney.',
      },
    ],
    lat: 33.2148,
    lon: -97.1331,
  },
  {
    slug: 'frisco',
    name: 'Frisco',
    title: 'Drone Mapping in Frisco, TX | Construction Sites',
    description:
      'Drone mapping for Frisco, TX construction along the Dallas North Tollway: progress monitoring, site maps, overlays and 3D models for GCs and developers.',
    h1: 'Drone Mapping in Frisco, TX',
    intro:
      'Frisco keeps building along the Dallas North Tollway and SH 121: mixed-use districts, offices, retail and multifamily. We give Frisco project teams current maps and scheduled progress records of the whole site.',
    local: {
      h2: 'Building in Frisco',
      body: `<p>Frisco's growth has followed the Dallas North Tollway north from SH 121 toward US-380. Large mixed-use developments, corporate offices, sports and entertainment venues, retail and multifamily have filled in much of the corridor, and new projects keep pushing north. Many of these jobs are high-profile, with owners and investors who want to see progress often.</p>
<p>Mixed-use sites also tend to be busy: several buildings, several trades, and phased work happening at once. A current map is the simplest way to keep everyone on the same page.</p>`,
    },
    airspace: `<p>Frisco sits farther from DFW International and Love Field than the inner cities, and many Frisco sites are under higher airspace layers where no FAA authorization is needed at drone altitudes. That is not true everywhere, so we check every address. Where a site does fall in controlled airspace, we get authorization through LAANC before the flight.</p>`,
    work: {
      h2: 'What Frisco project teams use us for',
      body: `<p>The most common setup in Frisco is a <a href="/services/construction-progress-monitoring/">progress monitoring plan</a> with photos and short video for owner and investor updates. GCs on mixed-use sites add <a href="/services/site-plan-overlays-as-builts/">site plan overlays</a> to check layout and phasing, and developers use <a href="/services/3d-site-models-point-clouds/">3D models</a> for presentations and leasing.</p>`,
    },
    neighbors: ['plano', 'prosper', 'mckinney'],
    faqs: [
      {
        q: 'Can you capture marketing video on the same visit?',
        a: 'Yes. We can add short flyover video and high-resolution stills to a mapping or progress visit.',
      },
      {
        q: 'Do you need authorization for most Frisco sites?',
        a: 'Many Frisco sites do not, but some do. We check your exact address and handle any authorization before the flight.',
      },
    ],
    lat: 33.1507,
    lon: -96.8236,
  },
  {
    slug: 'mckinney',
    name: 'McKinney',
    title: 'Drone Mapping in McKinney, TX | Construction Sites',
    description:
      'Drone mapping for McKinney, TX construction along US-75, US-380 and SH 121: site maps, volumes, cut/fill and progress monitoring with airspace handled.',
    h1: 'Drone Mapping in McKinney, TX',
    intro:
      'McKinney is growing west along US-380 and south along SH 121, with new neighborhoods, commercial centers and industrial work. We map McKinney sites from first grading to final paving.',
    local: {
      h2: 'Building in McKinney',
      body: `<p>As the Collin County seat, McKinney combines a historic downtown with some of the fastest suburban growth in DFW. West McKinney, along US-380 and toward the Dallas North Tollway, has seen a lot of new residential and retail. The SH 121 corridor on the south side carries commercial and medical development, and the area around McKinney National Airport has seen industrial and business-park growth.</p>
<p>Many McKinney projects are large land-development jobs, which means a lot of earthwork, streets and utilities before any buildings go up. Closer to downtown, work is more often renovation, infill and public projects, where the priority is documenting existing conditions and keeping neighbors and the city informed.</p>`,
    },
    airspace: `<p>McKinney National Airport on the east side of the city has a control tower, so the surrounding area is Class D airspace and needs FAA authorization at drone altitudes. Other parts of McKinney sit outside controlled airspace. We check each site and handle any authorization through LAANC as part of the job.</p>`,
    work: {
      h2: 'What McKinney projects use us for',
      body: `<p>Land developers and site contractors use <a href="/services/cut-fill-earthwork-tracking/">cut/fill tracking</a> and <a href="/services/stockpile-volume-measurement/">stockpile volumes</a> through grading, and <a href="/services/orthomosaic-site-mapping/">site maps</a> to track streets, utilities and lots by phase. Commercial GCs use <a href="/services/construction-progress-monitoring/">progress monitoring</a> for OAC meetings and pay apps.</p>`,
    },
    neighbors: ['prosper', 'plano', 'frisco'],
    faqs: [
      {
        q: 'Can you fly near McKinney National Airport?',
        a: 'Usually, yes, with FAA authorization. Sites very close to the runway may be limited to lower altitudes. We check before we quote.',
      },
      {
        q: 'Do you cover Allen, Melissa and Anna?',
        a: 'Yes. We work across Collin County, including Allen and the US-75 corridor north of McKinney.',
      },
    ],
    lat: 33.1972,
    lon: -96.6398,
  },
  {
    slug: 'plano',
    name: 'Plano',
    title: 'Drone Mapping in Plano, TX | Construction Sites',
    description:
      'Drone mapping for Plano, TX construction: redevelopment, corporate campus and infill projects. Progress monitoring, plan overlays and 3D site models.',
    h1: 'Drone Mapping in Plano, TX',
    intro:
      'Most of Plano is built out, so most construction here is redevelopment, infill and work on existing campuses. Those jobs need tight logistics and good records, and a drone map delivers both.',
    local: {
      h2: 'Building in Plano',
      body: `<p>Plano sits between the Dallas North Tollway, US-75, SH 121 and the President George Bush Turnpike. Corporate campuses and office parks, including the Legacy area in west Plano, sit alongside established neighborhoods and retail centers. With little raw land left, new projects tend to replace or add to what is already there: mixed-use redevelopment, campus expansions, parking structures and retail renovations.</p>
<p>On redevelopment sites, documenting existing conditions before work starts is as important as tracking progress. Neighbors, existing utilities and active tenants all need to be considered.</p>`,
    },
    airspace: `<p>Southwest Plano is close to Addison Airport, which has a control tower and Class D airspace, and parts of the city fall under the DFW Class B airspace. Other areas do not need authorization at drone altitudes. We check every Plano address and get FAA authorization through LAANC when it is needed.</p>`,
    work: {
      h2: 'What Plano project teams use us for',
      body: `<p>On redevelopment and campus work, teams use a pre-construction <a href="/services/orthomosaic-site-mapping/">site map</a> to document existing conditions, <a href="/services/site-plan-overlays-as-builts/">site plan overlays</a> to check new work against what is there, and <a href="/services/3d-site-models-point-clouds/">3D models</a> when new work ties into existing buildings. <a href="/services/construction-progress-monitoring/">Progress monitoring</a> keeps owners and tenants informed.</p>`,
    },
    neighbors: ['frisco', 'mckinney', 'dallas'],
    faqs: [
      {
        q: 'Can you fly over an occupied campus?',
        a: 'We plan flights to follow FAA rules about flying over people and coordinate with facility and security staff. Timing and flight paths are set around building occupants.',
      },
      {
        q: 'Can you document existing conditions before demolition?',
        a: 'Yes. A pre-demo map and photo set, plus a 3D model if needed, gives you a dated record of the site and neighboring properties.',
      },
    ],
    lat: 33.0198,
    lon: -96.6989,
  },
  {
    slug: 'arlington',
    name: 'Arlington',
    title: 'Drone Mapping in Arlington, TX | Construction Sites',
    description:
      'Drone mapping for Arlington, TX construction: industrial, commercial and redevelopment sites. Site maps, volumes, cut/fill and scheduled progress flights.',
    h1: 'Drone Mapping in Arlington, TX',
    intro:
      'Arlington sits in the middle of the metroplex, between Dallas and Fort Worth, with I-30, I-20 and SH 360 running through it. We map Arlington construction sites of every size, from industrial pads to redevelopment.',
    local: {
      h2: 'Building in Arlington',
      body: `<p>Arlington's central location and highway access make it a natural spot for industrial and distribution work, especially along SH 360 and I-20 on the south side. The entertainment district near I-30 brings large commercial and hospitality projects, and older parts of the city are seeing redevelopment and infill.</p>
<p>That mix means Arlington projects range from big earthwork-heavy pads to tight sites surrounded by traffic and active businesses. We plan each one differently. Industrial sites in south Arlington usually need volumes and grading checks, while jobs near the entertainment district need careful timing around events, crowds and road closures.</p>`,
    },
    airspace: `<p>North Arlington is close to DFW International, and Arlington Municipal Airport in the south has a control tower, so a good share of the city sits in controlled airspace at drone altitudes. We check each address and request FAA authorization through LAANC as a normal part of the job. Event days in the entertainment district can also bring temporary flight restrictions, which we check before every flight.</p>`,
    work: {
      h2: 'What Arlington projects use us for',
      body: `<p>Industrial jobs use <a href="/services/cut-fill-earthwork-tracking/">cut/fill tracking</a> and <a href="/services/stockpile-volume-measurement/">stockpile volumes</a> through sitework, then <a href="/services/construction-progress-monitoring/">progress flights</a>. Commercial and redevelopment work leans on <a href="/services/orthomosaic-site-mapping/">site maps</a> for logistics and dated records.</p>`,
    },
    neighbors: ['fort-worth', 'irving', 'dallas'],
    faqs: [
      {
        q: 'What about stadium event days?',
        a: 'Major events can bring temporary flight restrictions. We check for restrictions before every flight and schedule around them.',
      },
      {
        q: 'Do you cover Grand Prairie and Mansfield?',
        a: 'Yes. We work across Tarrant County and the mid-cities, including Grand Prairie, Mansfield and Grapevine.',
      },
    ],
    lat: 32.7357,
    lon: -97.1081,
  },
  {
    slug: 'irving',
    name: 'Irving',
    title: 'Drone Mapping in Irving, TX | Near DFW Airport',
    description:
      'Drone mapping for Irving, TX construction next to DFW Airport and Las Colinas. Experienced with tight airspace; maps, overlays and progress monitoring.',
    h1: 'Drone Mapping in Irving, TX',
    intro:
      'Irving shares a border with DFW International Airport, which makes it one of the trickiest places in the metroplex to fly a drone. Airspace planning is part of every Irving job we do.',
    local: {
      h2: 'Building in Irving',
      body: `<p>Irving sits between Dallas and DFW Airport, crossed by SH 114, SH 183, SH 161 and I-635. Las Colinas brings corporate offices, mixed-use and multifamily, and the areas near the airport have data centers, hotels, logistics and office development. Much of the work is infill and redevelopment on sites surrounded by active roads and buildings.</p>
<p>Those jobs need careful logistics, and owners on corporate and data center projects often expect detailed, frequent progress records.</p>`,
    },
    airspace: `<p>Large parts of Irving sit inside the DFW Class B airspace at drone altitudes, some of it close to the runways, and Love Field is not far to the east. Many sites can still be flown with FAA authorization through LAANC, sometimes at reduced altitudes. A few spots near the airport need a longer FAA review or cannot be approved. We check every address before we quote so there are no surprises, and we plan the flight to fit the approved altitude.</p>`,
    work: {
      h2: 'What Irving project teams use us for',
      body: `<p><a href="/services/construction-progress-monitoring/">Progress monitoring</a> is the most common service here, for corporate, multifamily and data center owners who want frequent updates. <a href="/services/site-plan-overlays-as-builts/">Overlays and before-backfill records</a> are popular on utility-heavy jobs, and <a href="/services/orthomosaic-site-mapping/">site maps</a> help with logistics on tight sites.</p>`,
    },
    neighbors: ['dallas', 'arlington', 'fort-worth'],
    faqs: [
      {
        q: 'Can you really fly next to DFW Airport?',
        a: 'Many Irving sites can be flown with FAA authorization, sometimes at lower altitudes. Some locations close to the runways cannot. We check your address before quoting.',
      },
      {
        q: 'Does lower altitude affect the map?',
        a: 'Flying lower usually means more photos and a longer flight, but the map is still complete. We plan the flight around the approved altitude.',
      },
    ],
    lat: 32.814,
    lon: -96.9489,
  },
  {
    slug: 'prosper',
    name: 'Prosper',
    title: 'Drone Mapping in Prosper & Celina, TX | US-380',
    description:
      'Drone mapping for Prosper and Celina, TX construction along US-380 and the Dallas North Tollway: land development, earthwork volumes and progress flights.',
    h1: 'Drone Mapping in Prosper and Celina, TX',
    intro:
      'Prosper and Celina are some of the fastest-growing towns in North Texas. New neighborhoods, schools, roads and commercial centers are going in on what was recently open land, and we map them as they are built.',
    local: {
      h2: 'Building in Prosper and Celina',
      body: `<p>Growth here follows the Dallas North Tollway as it extends north and US-380 as it runs east-west along Prosper's southern edge. Large master-planned communities, new school campuses, retail centers and the roads and utilities that serve them are all under construction at once. Celina, just to the north, is following the same pattern, with farmland turning into subdivisions and new arterial roads almost season by season.</p>
<p>Most of this work starts from open land, so a lot of it is land development and earthwork. That makes an early original-ground surface and regular volume tracking especially useful. New school campuses and town facilities add public projects to the mix, where boards and residents want regular, easy-to-read updates.</p>`,
    },
    airspace: `<p>Prosper and Celina sit away from the busiest airports, and many sites here do not need FAA authorization at drone altitudes. Some do, depending on where the site sits relative to nearby airports and airspace layers. We check every address and handle authorization through LAANC where it is needed.</p>`,
    work: {
      h2: 'What Prosper and Celina projects use us for',
      body: `<p>Developers and site contractors use <a href="/services/cut-fill-earthwork-tracking/">cut/fill tracking</a> and <a href="/services/stockpile-volume-measurement/">stockpile volumes</a> during grading, and <a href="/services/orthomosaic-site-mapping/">site maps</a> to track paving, utilities and lots by phase. School and commercial GCs use <a href="/services/construction-progress-monitoring/">progress monitoring</a> for owner and board updates.</p>`,
    },
    neighbors: ['frisco', 'mckinney', 'denton'],
    faqs: [
      {
        q: 'Do you cover Celina and the area north of US-380?',
        a: 'Yes. We work across Prosper, Celina, Little Elm and the growth areas along the tollway extension.',
      },
      {
        q: 'Do you fly school construction projects?',
        a: 'Yes, with the district’s permission and coordination with campus staff. Progress flights are useful for board and bond updates.',
      },
    ],
    lat: 33.2362,
    lon: -96.8011,
  },
];

export const getCity = (slug: string) => cities.find((c) => c.slug === slug);
