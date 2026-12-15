/**
 * Main FAQ (/faq/). Answers may contain simple HTML.
 * Survey-related answers change automatically with site.surveyingEnabled.
 */
import { site, isFilled, rplsNo } from './site';

const S = site.surveyingEnabled;
const accuracyLine = isFilled(site.accuracySpec)
  ? ` Our current accuracy statement for controlled projects is: ${site.accuracySpec}.`
  : '';

export interface FaqItem {
  q: string;
  a: string;
  /** Shown in the home-page preview. */
  home?: boolean;
  group: 'Accuracy & surveying' | 'Flights & airspace' | 'Data & deliverables' | 'Working with us';
}

export const faqs: FaqItem[] = [
  // ---------------------------------------------------------------- Accuracy & surveying
  {
    group: 'Accuracy & surveying',
    home: true,
    q: 'How accurate is drone mapping?',
    a: `It depends on how the job is set up. A map flown with the drone’s own positioning is great for visuals and logistics but can be off by more than you would want for design. A map tied to ground control points and checked against independent checkpoints is far tighter. Either way, we do not hide behind vague claims: every controlled deliverable comes with an accuracy (checkpoint) report that shows how well the map matched points measured on the ground.${accuracyLine}`,
  },
  {
    group: 'Accuracy & surveying',
    home: true,
    q: 'Is a drone map the same as a survey?',
    a: S
      ? `No. A drone map, volume report or progress image set is an aerial data product. It becomes a survey only when the work is performed under the responsible charge of a Texas Registered Professional Land Surveyor and is signed and sealed by them. Need a sealed topographic survey? Our RPLS signs and seals it. Need fast volumes or progress maps? Those come as mapping deliverables with an accuracy report.`
      : `No. Mapping, volume and progress deliverables are aerial data products, not land surveys, unless issued as a signed and sealed survey by a Registered Professional Land Surveyor. Our maps come with an accuracy report so you know how well they line up, but they are not a substitute for a survey where one is required.`,
  },
  {
    group: 'Accuracy & surveying',
    q: 'Can you provide a sealed topographic survey?',
    a: S
      ? `Yes. Our in-house RPLS, ${site.surveyor.name}${rplsNo ? ` (RPLS No. ${rplsNo})` : ''}, signs and seals drone topographic surveys. Our survey team sets ground control and checkpoints, and the RPLS reviews the results before sealing. See <a href="/services/drone-topographic-survey/">drone topographic surveys</a>.`
      : `Not through this website at this time. In Texas, surveying can only be offered to the public by a firm registered with the Texas Board of Professional Engineers and Land Surveyors (TBPELS). Our services listed here are mapping and data deliverables with an accuracy report. If your project needs a sealed survey, tell us when you request a quote and we will talk through the options.`,
  },
  {
    group: 'Accuracy & surveying',
    q: 'Do I need ground control points (GCPs)?',
    a: `For visual maps, logistics plans and marketing, usually not. For volumes, cut/fill, design overlays and anything an engineer will measure from, yes. GCPs are marked targets on the ground whose positions are measured precisely; they pin the drone data to real coordinates. We also set checkpoints, which are not used in processing, so we can test and report the accuracy honestly.`,
  },
  {
    group: 'Accuracy & surveying',
    q: 'What are RTK and PPK?',
    a: `They are two ways to get precise positions for the drone’s photos. RTK corrects the drone’s GPS during the flight; PPK applies the same kind of correction afterward. Both reduce how many ground targets are needed, but neither replaces checkpoints. We still verify results on the ground.`,
  },
  // ---------------------------------------------------------------- Flights & airspace
  {
    group: 'Flights & airspace',
    home: true,
    q: 'Can you fly near DFW Airport or Love Field?',
    a: `Often, yes. Much of DFW sits under controlled airspace around DFW International, Dallas Love Field and several smaller towered airports. We check every site and get FAA authorization through LAANC (often approved quickly) or a FAA DroneZone request when LAANC is not available. Some locations close to runways are limited to lower altitudes, and a few cannot be approved. We check your address before quoting.`,
  },
  {
    group: 'Flights & airspace',
    q: 'How long does a flight take?',
    a: `It depends on the size of the site, the detail needed and the airspace altitude limit. Many single construction sites are flown in one visit of a few hours, including setting ground control. Large tracts may take longer or be split across visits. We give you the plan and time window when we schedule.`,
  },
  {
    group: 'Flights & airspace',
    q: 'What does weather do to the schedule?',
    a: `We do not fly in rain, high wind, low clouds or poor visibility. Wet ground can also affect volumes and cut/fill. If weather cancels a flight, we move to the next safe window and tell you right away. Recurring flights are rescheduled as close to the planned date as we can.`,
  },
  {
    group: 'Flights & airspace',
    q: 'Do you need us to stop work while you fly?',
    a: `Usually not. We coordinate a safe launch area and a flight window with your superintendent. The drone flies a planned grid above the site and we follow FAA rules about flying over people.`,
  },
  {
    group: 'Flights & airspace',
    q: site.insurance.active ? 'Are your pilots licensed and insured?' : 'Are your pilots licensed?',
    a: site.insurance.active
      ? `Yes. ${site.owner.name} is an FAA Part 107 certified remote pilot, and the company is fully insured. A certificate of insurance is available on request.`
      : `Yes. ${site.owner.name} is an FAA Part 107 certified remote pilot, and we handle FAA airspace authorization for every flight that needs it.`,
  },
  // ---------------------------------------------------------------- Data & deliverables
  {
    group: 'Data & deliverables',
    home: true,
    q: 'What file formats do you deliver?',
    a: `Common formats include GeoTIFF orthomosaics and elevation models, KMZ for Google Earth, PDF reports, DXF/DWG contours and surfaces, LandXML, LAS/LAZ point clouds, OBJ 3D models and a shareable web map link that opens in any browser. Tell us what software your team uses and we will match it.`,
  },
  {
    group: 'Data & deliverables',
    q: 'Can my engineer use the data in Civil 3D?',
    a: `Yes. Surfaces come as LandXML or a TIN in DWG, contours and breaklines as DWG/DXF, and point clouds as LAS/LAZ, which Civil 3D reads through ReCap. Everything is delivered in a stated coordinate system, Texas State Plane North Central Zone in US survey feet by default.`,
  },
  {
    group: 'Data & deliverables',
    q: 'How fast do we get the data?',
    a: `Our typical turnaround is ${site.turnaroundDays} business days after the flight, depending on the size of the site and the deliverables. Rush processing is available on request.`,
  },
  {
    group: 'Data & deliverables',
    q: 'How often should we fly progress?',
    a: `Bi-weekly is the most common for active commercial jobs. Weekly fits fast or high-visibility projects; monthly fits longer schedules and lines up with pay apps and lender draws. Many jobs fly more often during sitework and less once the building is dried in. See <a href="/pricing/">monthly plans</a>.`,
  },
  {
    group: 'Data & deliverables',
    q: 'Who owns the data?',
    a: `You do. The maps, models and reports we deliver for your project are yours to use. We keep a copy in the project archive so you can open past flights later. Details are set in your agreement.`,
  },
  // ---------------------------------------------------------------- Working with us
  {
    group: 'Working with us',
    home: true,
    q: 'How much does drone mapping cost?',
    a: `Every project is quoted from site size, deliverables and accuracy needs. Larger sites and recurring plans get lower per-acre pricing. See <a href="/pricing/">packages and monthly plans</a> for what each one includes, then <a href="/contact/">request a quote</a> for a firm number.`,
  },
  {
    group: 'Working with us',
    q: 'What areas do you serve?',
    a: `The whole Dallas–Fort Worth metroplex, including Dallas, Fort Worth, Northlake and the Alliance corridor, Denton, Frisco, McKinney, Plano, Arlington, Irving, Prosper and Celina. We come to the job site. See the <a href="/service-area/">service area</a>.`,
  },
  {
    group: 'Working with us',
    q: 'What do you need from us to quote?',
    a: `The site address or a pin on a map, the approximate acreage, what you need (map, volumes, cut/fill, progress, 3D), whether it is one-time or recurring, and when you want to start. A site plan or design file helps if you have one. The <a href="/contact/">quote form</a> asks for all of it.`,
  },
];

export const faqGroups = ['Accuracy & surveying', 'Flights & airspace', 'Data & deliverables', 'Working with us'] as const;
