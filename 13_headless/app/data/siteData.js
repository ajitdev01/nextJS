export const siteConfig = {
  name: "Dev On",
  fullName: "Dev On",
  tagline: "Design, Architecture & Creative Leadership",
  description:
    "An independent academy cultivating mastery in spatial design, editorial systems, luxury brand architecture, and bespoke craftsmanship.",
  email: "support@ajitdev.com",
  phone: "+91 6205526784",
  address: "Anathalaya Road, Katihar, Bihar - 854105, India",
  hours: "Monday – Saturday, 09:00 – 19:00 IST",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3599.784791939702!2d87.57483147539331!3d25.545544577488613!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39faa9b9b95d06ad%3A0x20dd05b7166b83a3!2sBrainzima%20Innovation%20Institute!5e0!3m2!1sen!2sin!4v1797424726239!5m2!1sen!2sin",
  mapDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=25.545544577488613,87.57483147539331",
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Courses", href: "/courses" },
  { label: "Contact", href: "/contact" },
];

export const footerLinks = {
  explore: [
    { label: "Home", href: "/" },
    { label: "About Our Atelier", href: "/about" },
    { label: "Curated Gallery", href: "/gallery" },
    { label: "Academic Courses", href: "/courses" },
    { label: "Admissions & Contact", href: "/contact" },
  ],
  programs: [
    { label: "Luxury Brand Architecture", href: "/courses" },
    { label: "Architectural Lighting", href: "/courses" },
    { label: "Editorial Design Systems", href: "/courses" },
    { label: "Bespoke Material Craft", href: "/courses" },
    { label: "Exhibition & Art Curation", href: "/courses" },
  ],
};

export const socialLinks = [
  { name: "Instagram", href: "https://instagram.com/ajitdev01", handle: "@ajitdev01" },
  { name: "LinkedIn", href: "https://linkedin.com/ajitdev01", handle: "Dev On" },
  { name: "X / Twitter", href: "https://x.com/ajitdev01", handle: "@ajitdev01" },
  { name: "YouTube", href: "https://youtube.com/ajitdev01", handle: "Dev On" },
];

export const statistics = [
  { value: "98%", label: "Graduate Placement", detail: "Within leading global houses & studios" },
  { value: "42+", label: "Master Mentors", detail: "Active directors, architects & curators" },
  { value: "14", label: "Global Studios", detail: "Partner residencies across Europe & US" },
  { value: "15 Yrs", label: "Academic Heritage", detail: "Dedicated to timeless design craft" },
];

export const whyChooseUsItems = [
  {
    id: "mentorship",
    title: "Atelier-Scale Mentorship",
    description:
      "Intimate cohorts capped at 14 fellows ensure direct weekly critique with practicing creative directors and principal architects.",
    metric: "1:6 Mentor Ratio",
  },
  {
    id: "curriculum",
    title: "Timeless Over Ephemeral",
    description:
      "Rather than chasing fleeting software trends, every studio grounds you in proportion, materiality, narrative clarity, and execution.",
    metric: "6 Core Studios",
  },
  {
    id: "archive",
    title: "Physical Material Library",
    description:
      "Full studio access to curated stone, brushed brass, archival textiles, custom bindings, and architectural lighting rigs.",
    metric: "3,400+ Specimens",
  },
  {
    id: "network",
    title: "Global Maison Network",
    description:
      "Present your capstone exhibition directly to partner creative houses, luxury hospitality groups, and independent galleries.",
    metric: "85+ Partner Houses",
  },
];

export const coursesData = [
  {
    id: "luxury-brand-architecture",
    title: "Luxury Brand Architecture",
    category: "Brand & Strategy",
    level: "Executive",
    duration: "10 Weeks",
    format: "Hybrid Salon",
    price: "$4,200",
    featured: true,
    instructor: "Elena Vance",
    image: "/images/course-brand.svg",
    description:
      "Master positioning, heritage storytelling, tactile packaging systems, and flagship experiential direction for enduring luxury houses.",
    modules: [
      "Heritage Codes & Semiotic Positioning",
      "Tactile Identity & Packaging Craft",
      "Flagship Retail & Spatial Narrative",
      "Executive Capstone Presentation",
    ],
  },
  {
    id: "architectural-lighting-spatial",
    title: "Architectural Lighting & Spatial Poetics",
    category: "Architecture",
    level: "Intermediate",
    duration: "8 Weeks",
    format: "In-Studio",
    price: "$3,600",
    featured: true,
    instructor: "Julian Mercer",
    image: "/images/course-lighting.svg",
    description:
      "Explore shadow, warm Kelvin calibration, brass fixture detailing, and museum-grade illumination across residential and gallery spaces.",
    modules: [
      "Optics, Shadow & Atmospheric Contrast",
      "Gallery & Hospitality Illumination",
      "Custom Luminaire & Brass Prototyping",
      "Full-Scale Lighting Mockup Critique",
    ],
  },
  {
    id: "editorial-design-systems",
    title: "Editorial Typography & Visual Systems",
    category: "Visual Direction",
    level: "Intermediate",
    duration: "8 Weeks",
    format: "Live & Studio",
    price: "$3,100",
    featured: true,
    instructor: "Henrik Lindqvist",
    image: "/images/course-typography.svg",
    description:
      "Design Swiss-inspired typographic hierarchies, collector monographs, and responsive digital flagships with disciplined grid restraint.",
    modules: [
      "Classical Proportion & Grid Geometry",
      "Serif & Sans-Serif Pairing Mastery",
      "Art Book & Print Production Specs",
      "Digital Editorial Flagship Systems",
    ],
  },
  {
    id: "bespoke-material-craft",
    title: "Bespoke Materiality & Object Craft",
    category: "Craftsmanship",
    level: "Foundation",
    duration: "6 Weeks",
    format: "Atelier Residency",
    price: "$2,800",
    featured: false,
    instructor: "Soraya Al-Mansoor",
    image: "/images/course-craft.svg",
    description:
      "Hands-on material exploration pairing patinated bronze, honed travertine, blackened timber, and hand-stitched saddle leather.",
    modules: [
      "Stone, Metal & Timber Provenance",
      "Surface Patination & Joinery Details",
      "Small-Batch Object Prototyping",
      "Atelier Exhibition & Documentation",
    ],
  },
  {
    id: "digital-experience-direction",
    title: "Digital Experience & Art Direction",
    category: "Visual Direction",
    level: "Advanced",
    duration: "12 Weeks",
    format: "Hybrid Salon",
    price: "$4,500",
    featured: false,
    instructor: "Henrik Lindqvist",
    image: "/images/course-digital.svg",
    description:
      "Translate quiet physical luxury into high-craft interactive web experiences, micro-choreography, and accessible design tokens.",
    modules: [
      "Atmospheric Digital Storytelling",
      "Motion Restraint & Micro-Interactions",
      "Design Token Architecture at Scale",
      "Live Product & Portfolio Launch",
    ],
  },
  {
    id: "exhibition-art-curation",
    title: "Exhibition Design & Art Curation",
    category: "Architecture",
    level: "Executive",
    duration: "8 Weeks",
    format: "In-Studio",
    price: "$3,850",
    featured: false,
    instructor: "Soraya Al-Mansoor",
    image: "/images/course-curation.svg",
    description:
      "Curate cohesive spatial exhibitions from acquisition narrative and plinth geometry to visitor pacing and collector catalogues.",
    modules: [
      "Curatorial Thesis & Artist Selection",
      "Spatial Pacing & Sightline Mapping",
      "Conservation & Archival Framing",
      "Private Salon Opening Critique",
    ],
  },
];

export const galleryData = [
  {
    id: "obsidian-atrium",
    title: "The Obsidian Atrium",
    category: "Architecture",
    year: "2026",
    location: "Katihar Flagship",
    caption:
      "Double-height arched colonnade clad in brushed bronze and honed basalt, illuminated by recessed 2700K architectural grazers.",
    image: "/images/gallery-1.svg",
  },
  {
    id: "gilded-pavilion",
    title: "Gilded Pavilion Study",
    category: "Architecture",
    year: "2026",
    location: "Milan Partner Studio",
    caption:
      "Minimalist geometric study exploring acoustic timber baffles, brass inlays, and natural zenithal daylighting.",
    image: "/images/gallery-2.svg",
  },
  {
    id: "brass-stone-archive",
    title: "Brass & Stone Material Archive",
    category: "Studios",
    year: "2025",
    location: "Material Library, Floor 3",
    caption:
      "Curated tactile specimen drawers featuring unlacquered brass, smoked oak, and Italian pietra serena slabs.",
    image: "/images/gallery-3.svg",
  },
  {
    id: "autumn-thesis-critique",
    title: "Autumn Thesis Salon Critique",
    category: "Workshops",
    year: "2025",
    location: "Main Critique Hall",
    caption:
      "Fellows presenting full-scale identity monographs and custom luminaire prototypes to visiting creative directors.",
    image: "/images/gallery-4.svg",
  },
  {
    id: "nocturne-light-installation",
    title: "Nocturne Light Installation",
    category: "Exhibitions",
    year: "2026",
    location: "Main Exhibition Hall",
    caption:
      "Annual architectural lighting exhibition demonstrating shadow choreography and precision optical beam shaping.",
    image: "/images/gallery-5.svg",
  },
  {
    id: "private-typography-studio",
    title: "Private Typography Studio",
    category: "Studios",
    year: "2025",
    location: "North Wing Studio",
    caption:
      "Dedicated print and monograph lab equipped for letterpress proofing, gold foil stamping, and grid composition.",
    image: "/images/gallery-6.svg",
  },
  {
    id: "monolith-sculpture-hall",
    title: "Monolith Sculpture Hall",
    category: "Exhibitions",
    year: "2025",
    location: "Zurich Exchange",
    caption:
      "Collaborative capstone exhibition showcasing cast bronze vessels and architectural furniture studies.",
    image: "/images/gallery-7.svg",
  },
  {
    id: "masterclass-roundtable",
    title: "Creative Directors Roundtable",
    category: "Workshops",
    year: "2026",
    location: "Boardroom Salon",
    caption:
      "Intimate evening seminar examining craft economics, brand longevity, and editorial restraint.",
    image: "/images/gallery-8.svg",
  },
];

export const testimonialsData = [
  {
    id: "claire-beaumont",
    quote:
      "Dev On transformed how I approach spatial restraint. Within three months of completing the lighting studio, our practice secured two flagship hospitality commissions.",
    author: "Claire Beaumont",
    role: "Principal, Atelier Beaumont Paris",
    program: "Architectural Lighting & Spatial Poetics",
  },
  {
    id: "marcus-keller",
    quote:
      "The mentorship is unlike any conventional degree. Critiques are razor-sharp, deeply thoughtful, and rooted in real-world maison craftsmanship.",
    author: "Marcus Keller",
    role: "Creative Director, Haus Keller",
    program: "Luxury Brand Architecture",
  },
  {
    id: "naomi-takahashi",
    quote:
      "Every detail of the curriculum—from typographic proportion to the physical material archive—elevated my design language to an executive standard.",
    author: "Naomi Takahashi",
    role: "VP of Brand Experience, Kanso Tokyo",
    program: "Editorial Typography & Visual Systems",
  },
];

export const companyStory = [
  {
    year: "2011",
    title: "The Founding Salon",
    description:
      "Established in SoHo as an independent twelve-seat seminar uniting master bookbinders, architectural lighting designers, and brand strategists.",
  },
  {
    year: "2016",
    title: "The Material Archive",
    description:
      "Expanded our flagship campus, inaugurating a 3,400-specimen library of natural stone, metals, textiles, and archival papers.",
  },
  {
    year: "2021",
    title: "European Exchange Studios",
    description:
      "Opened partner residencies in Milan and Zurich, allowing fellows to study heritage craft ateliers alongside modern digital systems.",
  },
  {
    year: "2026",
    title: "Dev On Executive Academy",
    description:
      "Today, Dev On convenes emerging leaders and seasoned creative directors across six flagship disciplines with a 98% placement record.",
  },
];

export const coreValues = [
  {
    title: "Disciplined Restraint",
    description:
      "True luxury is defined by what is thoughtfully omitted. We teach clarity, proportion, and purposeful silence.",
  },
  {
    title: "Material Honesty",
    description:
      "Every digital or physical artifact must respect the integrity of its medium, craft lineage, and structural function.",
  },
  {
    title: "Intimate Mentorship",
    description:
      "Mastery cannot be mass-produced. Small cohorts foster enduring dialogue between fellows and visiting principals.",
  },
  {
    title: "Enduring Relevance",
    description:
      "We prepare leaders to build brands, spaces, and cultural works designed to resonate decades from today.",
  },
];

export const teamData = [
  {
    id: "elena-vance",
    name: "Elena Vance",
    role: "Dean of Design & Strategy",
    bio: "Former Global Brand Director with two decades shaping heritage fashion houses and luxury hospitality identities.",
    image: "/images/team-1.svg",
  },
  {
    id: "julian-mercer",
    name: "Julian Mercer",
    role: "Chair of Spatial Architecture",
    bio: "Award-winning architectural lighting principal known for museum pavilions and quiet residential sanctuaries.",
    image: "/images/team-2.svg",
  },
  {
    id: "soraya-al-mansoor",
    name: "Soraya Al-Mansoor",
    role: "Director of Art Curation",
    bio: "Curator and material historian specializing in contemporary sculpture, architectural craft, and collector monographs.",
    image: "/images/team-3.svg",
  },
  {
    id: "henrik-lindqvist",
    name: "Henrik Lindqvist",
    role: "Head of Editorial & Digital Craft",
    bio: "Typographer and design systems architect bridging Swiss print rigor with tactile modern web flagships.",
    image: "/images/team-4.svg",
  },
];

export const contactFaqs = [
  {
    question: "How selective are Dev On cohorts and how do I apply?",
    answer:
      "Each studio cohort is limited to 14 fellows to preserve direct mentorship. Submit an inquiry via the contact form with your preferred discipline and our admissions director will schedule a portfolio conversation.",
  },
  {
    question: "Are programs available remotely or strictly in-studio?",
    answer:
      "Our Hybrid Salon courses combine live interactive critiques with optional weekend residencies in Katihar, while Atelier Residency studios are hosted exclusively on campus.",
  },
  {
    question: "Do tuition fees include access to the Material Archive and labs?",
    answer:
      "Yes. All enrolled fellows receive full studio access, specimen borrowing privileges, lighting rig hours, and critique salon admission throughout their term.",
  },
  {
    question: "Can studios or organizations sponsor a team member?",
    answer:
      "Yes. Over 40% of our Executive and Visual Direction fellows are sponsored by design practices, luxury brands, and architectural firms.",
  },
];
