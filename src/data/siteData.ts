export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
  detail: string;
  image?: string;
  imageAlt?: string;
  projectTypeValue: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  category: 'Custom Home Design' | 'Renovation & Extension' | '3D Visualisation';
  filterKey: 'custom' | 'renovation' | 'visualisation';
  location: string;
  image: string;
  aspect: 'wide' | 'landscape' | 'portrait';
  summary: string;
  story: string;
  highlights: string[];
  enquiryType: string;
  visualNote: string;
}

export interface ProcessStage {
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export const BRAND_ASSETS = {
  heroResidence: '/src/assets/images/hero_queensland_residence_1795330488145.jpg',
  approachCourtyard: '/src/assets/images/approach_courtyard_detail_1795330485760.jpg',
  joshPortrait: '/src/assets/images/founders_josh_portrait_1795330487672.jpg',
  jessePortrait: '/src/assets/images/founders_jesse_portrait_1795330487968.jpg',
  projectLaurel: '/src/assets/images/project_laurel_featured_1795330488636.jpg',
  projectRichmond: '/src/assets/images/project_richmond_renovation_1795330488088.jpg',
  projectGracie: '/src/assets/images/project_gracie_pavilion_1795330487438.jpg',
  projectCamber: '/src/assets/images/project_camber_residence_1795330487318.jpg',
  visualisationClay: '/src/assets/images/visualisation_concept_clay_1795330487849.jpg',
  visualisationPhotoreal: '/src/assets/images/visualisation_photoreal_render_1795330486835.jpg',
  interiorArcArlo: '/src/assets/images/interior_arcarlo_living_1795330486230.jpg',
  studioAlbion: '/src/assets/images/studio_albion_materials_1795330487500.jpg',
} as const;

export const BUSINESS_INFO = {
  name: 'Ironside Designer Homes',
  shortName: 'IRONSIDE',
  tagline: 'Designer Homes',
  email: 'info@ironsidedh.com.au',
  website: 'https://www.ironsidedh.com.au/',
  instagram: 'https://www.instagram.com/ironside.designer.homes/',
  locationShort: 'Albion, Brisbane',
  locationFull: 'Albion, Brisbane QLD 4010, Australia',
  qbccDesigner: '1282335',
  qbccBuilder: '15150279',
  experienceStatement: '35+ Years of Combined Design & Construction Experience',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'approach', label: 'Our Approach', href: '#approach' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'visualisation', label: '3D Visualisation', href: '#visualisation' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const FOUNDERS = [
  {
    name: 'Josh Ironside',
    role: 'Building Designer + Site Supervisor',
    image: BRAND_ASSETS.joshPortrait,
    imageAlt: 'Editorial portrait representing Josh Ironside in a Brisbane residential design studio with architectural plans',
    bio: 'Josh leads the creative and technical direction of Ironside Designer Homes. His work brings together residential building design, photorealistic 3D visualisation, technical documentation, and practical construction knowledge.',
    focus: ['Residential Building Design', '3D Visualisation', 'Technical Documentation', 'Site Supervision'],
  },
  {
    name: 'Jesse Ironside',
    role: 'Builder + Construction Manager',
    image: BRAND_ASSETS.jessePortrait,
    imageAlt: 'Editorial portrait representing Jesse Ironside on an architectural concrete and timber residential site',
    bio: 'Jesse brings hands-on building expertise and construction knowledge to the business, supporting practical design decisions, buildability assessments, and project delivery.',
    focus: ['Construction Management', 'Buildability Guidance', 'Structural Coordination', 'Project Delivery'],
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Custom Home Design',
    summary: 'Residential designs shaped around your site, lifestyle, ideas, and aspirations.',
    detail: 'Every new residence begins with orientation, natural ventilation, subtropical light, and the daily rhythm of the people who will inhabit it.',
    image: BRAND_ASSETS.projectLaurel,
    imageAlt: 'Sculptural contemporary two-storey custom home residence in Brisbane with curved rendered facade and swimming pool',
    projectTypeValue: 'New Home Design',
  },
  {
    number: '02',
    title: 'Renovations & Extensions',
    summary: 'Transform existing spaces through thoughtful design that improves how your home looks and functions.',
    detail: 'Respecting character fabric while introducing contemporary architectural clarity, better flow, and seamless indoor-outdoor connection.',
    image: BRAND_ASSETS.projectRichmond,
    imageAlt: 'Brisbane character home renovation with a matte charcoal steel and glass rear architectural extension',
    projectTypeValue: 'Renovation',
  },
  {
    number: '03',
    title: 'Concept Design',
    summary: 'Explore the possibilities of your property and develop a clear architectural direction.',
    detail: 'Spatial planning, massing studies, and site-responsive layouts that establish a confident vision early in the journey.',
    projectTypeValue: 'New Home Design',
  },
  {
    number: '04',
    title: 'Planning & Approvals',
    summary: 'Navigate the relevant planning requirements, documentation, and approval processes with experienced design guidance.',
    detail: 'Coordinating local council considerations, overlays, consultants, and building approval pathways with clarity.',
    projectTypeValue: 'New Home Design',
  },
  {
    number: '05',
    title: 'Technical Documentation',
    summary: 'Detailed design documentation that helps translate concepts into practical, buildable projects.',
    detail: 'Precise working drawings and construction details informed by hands-on building experience to reduce ambiguity on site.',
    projectTypeValue: 'Builder or Developer Enquiry',
  },
  {
    number: '06',
    title: 'Interior Design',
    summary: 'Thoughtful interior layouts, material selections, colour palettes, and finishes through collaboration with interior design expertise.',
    detail: 'Working alongside Veronica Crewe of Arc+Arlo Interior Design so exterior architecture and interior materiality feel unified.',
    image: BRAND_ASSETS.interiorArcArlo,
    imageAlt: 'Minimalist Brisbane residential kitchen and living interior featuring honed travertine island and fluted oak joinery',
    projectTypeValue: 'Interior Design',
  },
  {
    number: '07',
    title: 'Design & Construct',
    summary: 'Explore a connected design-and-construction approach with the flexibility to work with your preferred builder where appropriate.',
    detail: 'One cohesive architectural vision backed by both QBCC Designer and Builder licences — giving you choice in how your project is delivered.',
    image: BRAND_ASSETS.projectCamber,
    imageAlt: 'Contemporary sloping-site concrete and timber residence in Brisbane overlooking the city skyline',
    projectTypeValue: 'Design & Construct',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'laurel',
    name: 'Laurel',
    category: 'Custom Home Design',
    filterKey: 'custom',
    location: 'Brisbane, Queensland',
    image: BRAND_ASSETS.projectLaurel,
    aspect: 'wide',
    summary: 'A sculpted contemporary residence balancing curved rendered form, warm timber soffits, and seamless poolside living.',
    story: 'Part of the Ironside Designer Homes residential portfolio in Brisbane, Laurel explores softened architectural geometry paired with grounded natural stonework and sheltered subtropical entertaining zones.',
    highlights: [
      'Site-responsive orientation for Brisbane sunlight and breezes',
      'Sculptural upper facade balanced with stone ground-level plinth',
      'Integrated indoor-outdoor entertaining terrace overlooking lap pool',
      'Detailed architectural documentation and 3D spatial modelling',
    ],
    enquiryType: 'New Home Design',
    visualNote: 'Architectural concept study representing the Laurel portfolio aesthetic.',
  },
  {
    id: 'richmond',
    name: 'Richmond',
    category: 'Renovation & Extension',
    filterKey: 'renovation',
    location: 'Brisbane, Queensland',
    image: BRAND_ASSETS.projectRichmond,
    aspect: 'landscape',
    summary: 'A considered character home transformation uniting classic Queenslander charm with a crisp contemporary rear pavilion.',
    story: 'Richmond celebrates the dialogue between heritage timber architecture and bold modern form — opening the rear of the residence to garden terraces, generous glazing, and practical family living.',
    highlights: [
      'Respectful retention and integration of character street frontage',
      'Contemporary steel-and-glass rear living pavilion',
      'Elevated concrete alfresco terrace stepping down to level lawn',
      'Practical construction detailing connecting existing and new structure',
    ],
    enquiryType: 'Renovation',
    visualNote: 'Architectural concept study representing the Richmond portfolio aesthetic.',
  },
  {
    id: 'gracie',
    name: 'Gracie',
    category: 'Custom Home Design',
    filterKey: 'custom',
    location: 'Brisbane, Queensland',
    image: BRAND_ASSETS.projectGracie,
    aspect: 'portrait',
    summary: 'Tactile natural stone, vertical timber screening, and refined arrival sequence designed for quiet everyday luxury.',
    story: 'Gracie places emphasis on materiality and threshold — framing the arrival experience with dry-stacked stone, charred timber battens, and warm architectural lighting suited to Brisbane living.',
    highlights: [
      'Tactile facade palette of natural stone and vertical timber battens',
      'Considered arrival sequence with sheltered entry threshold',
      'Coordinated interior and exterior material selection',
      'Built for longevity in Queensland coastal and subtropical conditions',
    ],
    enquiryType: 'New Home Design',
    visualNote: 'Architectural concept study representing the Gracie portfolio aesthetic.',
  },
  {
    id: 'camber',
    name: 'Camber',
    category: 'Custom Home Design',
    filterKey: 'custom',
    location: 'Brisbane, Queensland',
    image: BRAND_ASSETS.projectCamber,
    aspect: 'landscape',
    summary: 'Layered concrete planes and warm timber screening stepping gracefully across an elevated Brisbane site.',
    story: 'Camber demonstrates how creative building design and practical construction knowledge solve sloping-site challenges — transforming level changes into elevated living terraces and framed skyline vistas.',
    highlights: [
      'Sloping-site structural response with clean cantilevered concrete planes',
      'Timber privacy louvres moderating western sun and outlook',
      'Elevated living terrace designed for year-round entertaining',
      'Integrated design-and-build technical documentation',
    ],
    enquiryType: 'Design & Construct',
    visualNote: 'Architectural concept study representing the Camber portfolio aesthetic.',
  },
  {
    id: 'ithaca',
    name: 'Ithaca',
    category: '3D Visualisation',
    filterKey: 'visualisation',
    location: 'Brisbane, Queensland',
    image: BRAND_ASSETS.visualisationPhotoreal,
    aspect: 'wide',
    summary: 'Photorealistic exterior and spatial visualisation bringing material textures, lighting, and proportions to life before construction.',
    story: 'Through detailed 3D visualisation, Ithaca allows homeowners to experience the interplay of board-formed concrete, spotted gum eaves, water reflections, and evening interior warmth prior to committing on site.',
    highlights: [
      'Photorealistic exterior and dusk lighting studies',
      'Accurate material texture and glazing reflection modelling',
      'Clear spatial understanding for confident pre-construction decisions',
      'Seamless alignment between 3D visual model and construction drawings',
    ],
    enquiryType: '3D Visualisation',
    visualNote: 'Architectural 3D visualisation study representing the Ithaca portfolio showcase.',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'Discovery',
    description: 'Understand the site, lifestyle, ideas, and project requirements.',
    deliverable: 'Site & Brief Alignment',
  },
  {
    number: '02',
    title: 'Concept Design',
    description: 'Develop the initial design direction and explore possibilities.',
    deliverable: 'Spatial Layouts & Massing',
  },
  {
    number: '03',
    title: 'Design Development',
    description: 'Refine layouts, materials, details, and architectural decisions.',
    deliverable: '3D Visualisation & Refinement',
  },
  {
    number: '04',
    title: 'Documentation',
    description: 'Prepare relevant technical documentation and coordinate required consultants.',
    deliverable: 'Detailed Working Drawings',
  },
  {
    number: '05',
    title: 'Planning & Approvals',
    description: 'Coordinate relevant planning and building approval requirements.',
    deliverable: 'Council & Certification Pathways',
  },
  {
    number: '06',
    title: 'Construction Collaboration',
    description: 'Support the transition from design to construction, with construction services available for selected projects.',
    deliverable: 'Preferred Builder or Ironside Build',
  },
];

export const INTERIOR_PILLARS = [
  {
    title: 'Interior Layouts',
    description: 'Spatial zoning and joinery proportions calibrated for effortless daily movement.',
  },
  {
    title: 'Material Selection',
    description: 'Natural stone, warm Australian timbers, and tactile surfaces chosen for longevity.',
  },
  {
    title: 'Colour Palettes',
    description: 'Restrained, timeless tonal schemes that calm a space and elevate natural light.',
  },
  {
    title: 'Finishes & Fixtures',
    description: 'Coordinated hardware, tapware, stone profiles, and architectural lighting details.',
  },
  {
    title: 'Interior Styling',
    description: 'Thoughtful curation of textures and forms so every room feels considered and resolved.',
  },
  {
    title: 'Architectural Cohesion',
    description: 'Seamless visual continuity from the exterior facade right through to the finest interior junction.',
  },
] as const;

export const STUDIO_GALLERY = [
  {
    id: 'materials',
    caption: 'Physical Material Selections',
    subcaption: 'Honed travertine, Australian timber veneers, and brushed architectural hardware curated in natural light.',
    image: BRAND_ASSETS.studioAlbion,
    alt: 'Albion Brisbane architectural design studio table laid with travertine stone, timber swatches, brass hardware, and architectural scale model',
  },
  {
    id: 'courtyard',
    caption: 'Architectural Proportions & Light',
    subcaption: 'Evaluating shadow lines, privacy screening, and natural subtropical ventilation across every elevation.',
    image: BRAND_ASSETS.approachCourtyard,
    alt: 'Minimalist Australian residential courtyard showing sunlit concrete texture and vertical hardwood screening',
  },
  {
    id: 'interiors',
    caption: 'Interior & Joinery Detailing',
    subcaption: 'Collaborative review sessions uniting building design documentation with interior finishes.',
    image: BRAND_ASSETS.interiorArcArlo,
    alt: 'Refined interior living and kitchen joinery composition in stone, oak, and warm brass',
  },
] as const;

export const TRUST_PILLARS = [
  {
    index: '01',
    label: 'Family-Owned Practice',
    value: 'Led by Brothers',
    detail: 'Direct personal collaboration with Josh and Jesse Ironside from early concepts through technical resolution.',
  },
  {
    index: '02',
    label: 'Combined Heritage',
    value: '35+ Years',
    detail: 'Over 35 years of combined residential design and hands-on construction experience across Brisbane.',
  },
  {
    index: '03',
    label: 'Multi-Licensed Capability',
    value: 'Design + Build',
    detail: 'Creative architectural building design informed directly by practical construction knowledge and buildability.',
  },
  {
    index: '04',
    label: 'QBCC Designer Licence',
    value: '1282335',
    detail: 'Licensed Queensland residential building design and technical documentation practice.',
  },
  {
    index: '05',
    label: 'QBCC Builder Licence',
    value: '15150279',
    detail: 'Open Builder licence enabling connected design-and-construct delivery for selected projects.',
  },
] as const;

export const PROJECT_TYPE_OPTIONS = [
  'New Home Design',
  'Renovation',
  'Extension',
  '3D Visualisation',
  'Interior Design',
  'Design & Construct',
  'Builder or Developer Enquiry',
  'Other',
] as const;
