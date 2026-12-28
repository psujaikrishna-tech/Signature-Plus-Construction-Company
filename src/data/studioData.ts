export const BUSINESS = {
  shortName: 'Signature Plus',
  fullName: 'Signature Plus Construction Company',
  category: 'Real estate builders & construction company',
  city: 'Chennai, Tamil Nadu',
  neighborhood: 'Shastri Nagar, Thiruvanmiyur',
  rating: '4.8',
  reviewCount: 22,
  addressLines: [
    'Flat No 16, Astalakshmi Apartment, No. 11,',
    'Mahatma Gandhi Rd, Shastri Nagar, Thiruvanmiyur,',
    'Chennai, Tamil Nadu 600041',
  ],
  fullAddress:
    'Flat No 16, Astalakshmi Apartment, No. 11, Mahatma Gandhi Rd, Shastri Nagar, Thiruvanmiyur, Chennai, Tamil Nadu 600041',
  phoneDisplay: '098842 38888',
  phoneHref: 'tel:09884238888',
  hoursSummary: 'Open · Closes 7:30 PM',
  directionsHref:
    'https://www.google.com/maps/search/?api=1&query=Signature+Plus+Construction+Company+Flat+No+16+Astalakshmi+Apartment+No+11+Mahatma+Gandhi+Rd+Shastri+Nagar+Thiruvanmiyur+Chennai+600041',
} as const;

export interface DisciplineItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  spanWide?: boolean;
  toleranceNote: string;
  coordinationFocus: string[];
  deliverables: string[];
  idealFor: string;
}

export const DISCIPLINES: DisciplineItem[] = [
  {
    id: 'turnkey-residential',
    index: '01',
    title: 'Turnkey Residential Builds',
    subtitle: 'Ground-up homes & apartments · Chennai',
    summary:
      'Complete structural and finishing execution from soil verification and plinth casting through coastal-grade envelope sealing and final interior handover.',
    spanWide: true,
    toleranceNote: 'Laser-aligned grid datum maintained from excavation through final skirting.',
    coordinationFocus: [
      'Early slab-drop marking for sunken wet areas and recessed shower linear drains',
      'Aligned structural column offsets to keep interior wall planes uninterrupted',
      'Pre-planned ceiling conduit sleeves for cove lighting and concealed HVAC diffusers',
      'Integrated window sill heights calibrated directly to stone jamb and drapery pockets',
    ],
    deliverables: [
      'Site grid & plinth level benchmark log',
      'Stage-wise structural & waterproofing sign-off',
      'Consolidated as-built MEP routing drawings',
      'Clean-site handover prepared for loose furniture',
    ],
    idealFor: 'Independent villas, boutique residences, and architectural rebuilds across South Chennai.',
  },
  {
    id: 'interior-shells',
    index: '02',
    title: 'Interior-Ready Shells',
    subtitle: 'True plumb walls · Concealed services',
    summary:
      'Built specifically for interior designers who refuse to lose weeks correcting wavy plaster, misaligned switch boxes, or exposed beam drops.',
    toleranceNote: 'Right-angle corner verification and flat plaster checks prior to millwork templating.',
    coordinationFocus: [
      'Recessed 10mm shadow-gap channels formed cleanly before final wall coat',
      'Levelled floor screeds calibrated to mixed material thicknesses (stone to timber)',
      'Back-boxes ganged accurately to modular joinery and fluted panel datums',
      'Acoustic and damp-proof wall preparation behind full-height cabinetry',
    ],
    deliverables: [
      'Room-by-room wall squareness verification',
      'Concealed electrical & plumbing pressure test notes',
      'Prepared ceiling soffits for curtain tracks & profiles',
    ],
    idealFor: 'Design studios taking over bare-shell apartments or full-home renovations.',
  },
  {
    id: 'structural-envelope',
    index: '03',
    title: 'Structural & Waterproofing',
    subtitle: 'Coastal climate detailing · Terrace protection',
    summary:
      'Thoughtful concrete cover, saline-air protection, and multi-stage terrace and wet-area waterproofing tailored to Thiruvanmiyur and Chennai weather.',
    toleranceNote: 'Ponding tests and slope verification before any finished stone or tile is laid.',
    coordinationFocus: [
      'Proper screed gradients towards scupper and courtyard floor traps',
      'Expansion joint detailing compatible with natural stone and exterior plaster',
      'Concealed rainwater downpipes integrated within architectural masonry chases',
    ],
    deliverables: [
      'Waterproofing membrane application record',
      'Slope & drainage flow check before finish stage',
      'Exterior façade drip-edge and flashing details',
    ],
    idealFor: 'Terrace residences, coastal plots, and structural strengthening projects.',
  },
  {
    id: 'stone-millwork',
    index: '04',
    title: 'Finish & Joinery Coordination',
    subtitle: 'Stone setting · Hardware alignment',
    summary:
      'Careful on-site sequencing so natural stone floors, teak frames, brass hardware, and lime finishes arrive in the right order without rework.',
    toleranceNote: 'Dry-lay review of natural stone slabs for grain continuity prior to wet bedding.',
    coordinationFocus: [
      'Vein-matched stone layout verification across thresholds and living expanses',
      'Doorframe plumbness checked alongside floor finish levels for tight reveal margins',
      'Protective floor boarding laid immediately after grinding and sealing',
      'Final snag walkthrough addressing silicone joints, shadow lines, and brass edges',
    ],
    deliverables: [
      'Dry-lay stone map approval sheet',
      'Sequence calendar linking mason, carpenter, and painter',
      'Protective handover wrap for finished floors',
    ],
    idealFor: 'Detail-driven interiors featuring bespoke stonework and custom timber carpentry.',
  },
];

export interface MaterialSpec {
  id: string;
  name: string;
  origin: string;
  application: string;
  swatchClass: string;
  finishType: string;
  jointDetail: string;
  substratePrep: string;
  designerNote: string;
  code: string;
}

export const MATERIALS: MaterialSpec[] = [
  {
    id: 'kota',
    name: 'Honed Kota Stone',
    origin: 'Natural sedimentary limestone',
    application: 'Living floors · Courtyards · Stair treads',
    swatchClass: 'swatch-kota',
    finishType: 'Matte honed with subtle satin seal',
    jointDetail: '2mm pigment-matched epoxy butt joint',
    substratePrep: 'Rigid 40mm levelling bed with zero-hollow tapping verification before polishing.',
    designerNote:
      'Stays cool underfoot through Chennai summers and pairs quietly with lime walls and warm timber frames.',
    code: 'MAT-01',
  },
  {
    id: 'plaster',
    name: 'Lime Araish Plaster',
    origin: 'Slaked lime & marble dust mineral coat',
    application: 'Feature walls · Double-height volumes',
    swatchClass: 'swatch-plaster',
    finishType: 'Soft velvet matte · Hand-trowelled movement',
    jointDetail: 'Clean corner beadless return with 10mm skirting reveal',
    substratePrep: 'Damp-proof base coat cured fully to avoid efflorescence behind breathable mineral finishes.',
    designerNote:
      'Diffuses harsh afternoon coastal glare into calm shadow gradients without synthetic sheen.',
    code: 'MAT-02',
  },
  {
    id: 'teak',
    name: 'Fluted Burma Teak',
    origin: 'Quarter-sawn seasoned hardwood',
    application: 'Entry screens · Millwork · Pivot doors',
    swatchClass: 'swatch-teak',
    finishType: 'Open-pore matte oil · Tactile vertical flute',
    jointDetail: 'Concealed steel stiffener frame with 3mm expansion gap',
    substratePrep: 'Sub-frames fixed only after wet plaster cures and relative site humidity settles.',
    designerNote:
      'Brings acoustic warmth and vertical rhythm to stone-heavy contemporary floor plans.',
    code: 'MAT-03',
  },
  {
    id: 'brass',
    name: 'Patinated Brass',
    origin: 'Architectural brushed solid brass',
    application: 'Thresholds · Pull handles · Floor inlays',
    swatchClass: 'swatch-brass',
    finishType: 'Directional hairline brush · Unlacquered living finish',
    jointDetail: 'Flush T-profile set precisely between stone and timber beds',
    substratePrep: 'Installed strictly post-acid-wash and heavy site movement to prevent premature pitting.',
    designerNote:
      'Used sparingly at material transitions and touchpoints so aging enhances the interior character.',
    code: 'MAT-04',
  },
  {
    id: 'concrete',
    name: 'Board-Formed Concrete',
    origin: 'Architectural fair-faced RCC',
    application: 'Ceiling soffits · Shear walls · Overhangs',
    swatchClass: 'swatch-concrete',
    finishType: 'Raw matte with crisp form-tie rhythm',
    jointDetail: 'True recessed drip groove along external balcony edge',
    substratePrep: 'Conduit positions, fan hooks, and curtain tracks locked prior to reinforcement sign-off.',
    designerNote:
      'Provides honest structural calm when balanced with woven textiles, timber louvers, and planting.',
    code: 'MAT-05',
  },
  {
    id: 'terrazzo',
    name: 'Madras Terrazzo',
    origin: 'In-situ cast marble & granite aggregate',
    application: 'Powder rooms · Verandahs · Bench tops',
    swatchClass: 'swatch-terrazzo',
    finishType: 'Micro-ground satin finish · Exposed mineral chip',
    jointDetail: 'Brass divider strip aligned strictly to room structural grid',
    substratePrep: 'Moisture barrier and crack-isolation mesh laid prior to aggregate pour and grinding.',
    designerNote:
      'Honors South Indian residential craft while allowing custom chip ratios tuned to each room palette.',
    code: 'MAT-06',
  },
];

export interface ProcessPhase {
  id: string;
  index: string;
  title: string;
  summary: string;
  checkpoint: string;
  alignmentNote: string;
}

export const PROCESS_PHASES: ProcessPhase[] = [
  {
    id: 'survey',
    index: '01',
    title: 'Site Study & Brief',
    summary:
      'Walk the Thiruvanmiyur or Chennai site together with homeowner and designer. Document plot orientation, breeze corridors, structural limits, and material ambition before estimating.',
    checkpoint: 'Verified dimensions, datum levels & sunlight exposure notes',
    alignmentNote: 'Prevents late drawing revisions once excavation or demolition starts.',
  },
  {
    id: 'structure-mep',
    index: '02',
    title: 'Core & Concealed Services',
    summary:
      'Execute RCC structure, masonry, waterproofing, and concealed MEP chases strictly against coordinated GFC drawings so beams, pipes, and switch grids vanish inside clean planes.',
    checkpoint: 'Pressure-tested lines, plumb masonry & slab-drop approval',
    alignmentNote: 'Every electrical box and AC sleeve aligns with future furniture elevations.',
  },
  {
    id: 'surfaces',
    index: '03',
    title: 'Stone, Plaster & Joinery',
    summary:
      'Sequence wet finishes cleanly ahead of fine carpentry. Dry-lay stone slabs, verify shadow-gap reveals, and maintain dust-controlled zones during lime plaster and millwork installation.',
    checkpoint: 'Flat-wall plaster check, dry-lay grain approval & protected floors',
    alignmentNote: 'Delivers crisp architectural junctions with minimal filler or patchwork.',
  },
  {
    id: 'handover',
    index: '04',
    title: 'Snag Walkthrough & Handover',
    summary:
      'Joint close-out inspection with designer and client covering lighting throws, door clearances, hardware feel, and drainage slopes—leaving a composed, move-in-ready space.',
    checkpoint: 'Room-by-room snag sign-off & as-built drawing folder',
    alignmentNote: 'A serene transition from construction site to lived-in architecture.',
  },
];
