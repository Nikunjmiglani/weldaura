import { img } from "./img";

/* ------------------------------------------------------------------ */
/* Site-wide                                                           */
/* ------------------------------------------------------------------ */

export const SITE = {
  name: "Weldaura",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://weldaura.com",
  tagline: "Designer metal gates, staircases, railings and pergolas in Delhi NCR",
  phones: [
    { label: "99107 17120", tel: "+919910717120" },
    { label: "98998 90157", tel: "+919899890157" },
  ],
  // wa.me needs the country code; the old site linked without it.
  whatsapp: "https://wa.me/919910717120",
  email: "info@weldaura.com",
  address: {
    full: "105, Pearl Business Park, Netaji Subhash Place, Pitampura, Delhi – 110034",
    street: "105, Pearl Business Park, Netaji Subhash Place",
    locality: "Pitampura",
    region: "Delhi",
    postal: "110034",
    country: "IN",
    directions:
      "https://www.google.com/maps/search/?api=1&query=105+Pearl+Business+Park+Netaji+Subhash+Place+Pitampura+Delhi+110034",
  },
  socials: [
    { name: "Facebook", href: "https://facebook.com/weldaura" },
    { name: "Instagram", href: "https://instagram.com/weldaura" },
    { name: "YouTube", href: "https://www.youtube.com/@weldaura" },
    { name: "Pinterest", href: "https://pinterest.com/weldaura" },
    { name: "WhatsApp", href: "https://wa.me/919910717120" },
  ],
};

export const NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-us" },
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions", children: true },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact us", href: "/contact-us" },
];

/* ------------------------------------------------------------------ */
/* Images                                                              */
/* ------------------------------------------------------------------ */

export const IMAGES = {
  logo: img("logo-weldaura.png"),
  heroGate: img("designer-metal-gate-manufacturar.webp"),
  practiceSustain: img("best-metal-manufacturar-delhi-weldaura.webp"),
  practiceOnTime: img("famous-metal-manufacturar-delhi-weldaura.webp"),
  practiceLatest: img("top-metal-manufacturar-delhi-weldaura.webp"),
};

/* ------------------------------------------------------------------ */
/* Products (kept at /property/[slug] to preserve existing URLs)       */
/* ------------------------------------------------------------------ */

export type Material = { slug: string; label: string };

export const MATERIALS: Material[] = [
  { slug: "stainless-steel", label: "Stainless steel" },
  { slug: "wpc-material", label: "WPC Material" },
  { slug: "main-gate", label: "Main Gate" },
  { slug: "mild-steel", label: "Mild Steel" },
];

export type Product = {
  slug: string;
  title: string;
  type: string;
  material: string; // Material.slug
  image: string;
  alt: string;
  summary: string;
  specs: string[];
};

export const PRODUCTS: Product[] = [
  {
    slug: "metal-wall-partition-wings",
    title: "Metal Wall Partition – Wings",
    type: "Metal wall Partition",
    material: "stainless-steel",
    image: img("3d-metal-designer-wall-partitions.jpg"),
    alt: "latest metal wall partition designs",
    summary:
      "A stainless steel wall partition crafted with precision and a premium finish, made to divide and define modern interiors.",
    specs: ["Stainless steel construction", "Premium finishes", "Made to fit your space"],
  },
  {
    slug: "modern-gazebo-for-terrace",
    title: "Modern Gazebo for terrace",
    type: "Gazebo- Pargola",
    material: "wpc-material",
    image: img("letast-pargola-design.jpg"),
    alt: "Designer Gazebo Manufacturer in Delhi ncr",
    summary:
      "A weather-resistant gazebo for terraces and rooftops, built on a premium metal frame and finished in WPC material.",
    specs: [
      "WPC Material with 10 years warranty",
      "Outdoor furniture",
      "Ambient lighting with smart controls",
    ],
  },
  {
    slug: "stainless-steel-inlay-main-gate-ssin01",
    title: "Stainless Steel Inlay Main Gate – SSIN01",
    type: "SS main Gate",
    material: "main-gate",
    image: img("modern-main-gate-design.jpg"),
    alt: "Designer Metal Gates Manufacturer in Delhi up",
    summary:
      "A stainless steel main gate with brass inlay work and a matt black coating, made to give a villa a strong first impression.",
    specs: ["Stainless steel frame", "Italian Matt Black coating", "Brass inlay work"],
  },
  {
    slug: "designer-mild-steel-staircase",
    title: "Designer Mild Steel Staircase",
    type: "Mild Steel Staircase",
    material: "mild-steel",
    image: img("ms-designer-staircase.jpg"),
    alt: "Designer Metal Gates Manufacturer in Delhi mp",
    summary:
      "A designer staircase with a strong mild steel structure, wooden steps and lighting that responds to movement.",
    specs: ["Crafted with mild steel", "Wooden steps with LED lights", "Sensor control lighting"],
  },
  {
    slug: "aluminium-profile-gate-br01",
    title: "Aluminium Profile Gate -BR01",
    type: "Aluminium profile gate",
    material: "main-gate",
    image: img("latest-aluminium-profile-gates.jpg"),
    alt: "aluminium profile gates",
    summary:
      "A modern aluminium profile gate with a rust-free finish, built on a stainless steel frame for stylish homes and commercial spaces.",
    specs: [
      "304 Stainless steel frame",
      "Rose gold PVD Coating",
      "Aluminium Profile Panels",
    ],
  },
];

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const getMaterial = (slug: string) => MATERIALS.find((m) => m.slug === slug);

/* ------------------------------------------------------------------ */
/* Home                                                                */
/* ------------------------------------------------------------------ */

export const WHY = [
  { title: "Talk to an expert", text: "Personalised help from our design experts, from first idea to final detail." },
  { title: "Turnkey delivery", text: "Design consultation, site measurement, fabrication and installation, handled by one team." },
  { title: "Eco-friendly", text: "Long-lasting, sustainable design that balances modern looks with environmental responsibility." },
  { title: "High-end materials", text: "Premium-grade steel, aluminium and designer finishes." },
  { title: "Top know-how", text: "Modern technology and artistic craftsmanship in the same workshop." },
  { title: "Awarded company", text: "15 years of undefeated success in metal fabrication." },
  { title: "Certifications", text: "Built to the highest industry standards on every project." },
];

export const PRACTICES = [
  {
    title: "Sustainability",
    text: "We craft durable metal gates, aluminium profile gates, railings, and staircases with long-lasting, sustainable design practices.",
    image: IMAGES.practiceSustain,
    alt: "metal fabricator in delhi",
    href: "/about-us",
  },
  {
    title: "Project on Time",
    text: "We deliver timeless creations — sustainably crafted, precisely engineered, and flawlessly delivered on time, every time.",
    image: IMAGES.practiceOnTime,
    alt: "on time metal fabricator delhi",
    href: "/services",
  },
  {
    title: "Latest Designs",
    text: "We create modern designer metal works with innovative detailing, premium finishes, and trending architectural design excellence.",
    image: IMAGES.practiceLatest,
    alt: "delhi famous metal fabicator",
    href: "/portfolio",
  },
];

export const TESTIMONIALS = [
  {
    quote: "Impressed with Weldaura’s steel main gate — elegant design, strong build, and excellent installation service.",
    name: "Ankit Mittal",
    role: "Project Manager, Gurgaon",
  },
  {
    quote: "Weldaura beautifully designed and installed our pergola in Punjabi Bagh — elegant, sturdy, and perfectly finished!",
    name: "Ram Prakash Gupta",
    role: "Owner, Billwon Media",
  },
  {
    quote: "Weldaura created a stunning designer staircase with flawless finishing, modern aesthetics, and top-quality craftsmanship.",
    name: "Mohan Sharma",
    role: "Manager, Buildcon Infra",
  },
];

export const BRANDS = [
  { name: "Jindal Steel", file: "1.png" },
  { name: "Hettich", file: "2.png" },
  { name: "Häfele", file: "3.png" },
  { name: "APL Apollo Pipes", file: "4.png" },
  { name: "MRF Metal Coat", file: "5.png" },
].map((b) => ({ ...b, src: img(b.file) }));

export const HOME_FAQS = [
  {
    q: "Why choose Weldaura for custom steel fabrication in Delhi NCR?",
    a: "Weldaura stands out as a **premium steel fabrication brand in Delhi NCR**, known for delivering **designer-quality gates, railings, pergolas, and staircases** with unmatched precision. Our expert team combines **modern technology, superior materials, and artistic craftsmanship** to create durable and stylish metal designs tailored to your space. From **luxury villas to commercial projects**, we ensure every fabrication reflects **strength, elegance, and long-term reliability**. With **on-time delivery, custom design options, and flawless finishing**, Weldaura is the **trusted choice for high-end steel fabrication in Delhi NCR**.",
  },
  {
    q: "Does Weldaura provide on-site installation and design consultation?",
    a: "Yes, Weldaura offers **end-to-end services** including design consultation, site measurement, fabrication, and professional installation. Our experts ensure every product — from **main gates** to **railings and pergolas** — fits perfectly with your space and design preferences.",
  },
  {
    q: "What makes Weldaura’s designer steel gates unique?",
    a: "Weldaura specializes in **custom-designed steel gates** that blend aesthetics with durability. Each gate is crafted using **premium-grade metal**, **advanced welding techniques**, and **modern finishes** to enhance both **security and style** for homes, villas, and commercial spaces in **Delhi NCR**.",
  },
  {
    q: "Can Weldaura create custom pergola designs for rooftops and terraces?",
    a: "Absolutely! Weldaura specializes in **custom pergola designs** crafted for **rooftops, terraces, and outdoor lounges**. Each pergola is made with **premium-grade steel or aluminum**, ensuring **weather resistance, strength, and long-lasting beauty**. Our design team tailors every structure to match your **space, style, and architecture**, whether you prefer a **modern minimalist look** or a **luxury designer finish**. With **precise fabrication, sleek powder coating, and professional installation**, Weldaura transforms your terrace into an elegant, shaded retreat — perfect for both **residential and commercial spaces in Delhi NCR**.",
  },
  {
    q: "Can Weldaura customize metal pergolas and railings for modern homes?",
    a: "Absolutely! Weldaura designs and fabricates **custom metal pergolas, railings, and partitions** that match your architectural theme. We use **weather-resistant materials** and **powder-coated finishes** to ensure lasting beauty and strength, ideal for **luxury interiors and exteriors**.",
  },
  {
    q: "Does Weldaura work with architects and interior designers for custom projects?",
    a: "Yes, Weldaura proudly collaborates with **architects, interior designers, and builders** to deliver **custom steel fabrication projects** that align perfectly with design vision and site requirements. Our expert team offers **end-to-end support** — from 3D design concepts and material selection to fabrication and installation. Whether it’s **designer gates, railings, pergolas, or staircases**, we ensure every creation reflects **architectural precision, aesthetic balance, and long-lasting quality**. That’s why top design professionals in **Delhi NCR** trust Weldaura for their **premium metal design and fabrication needs**.",
  },
];

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

// CONFIRM WITH CLIENT: the old site showed these counters as "0+" (template placeholder).
export const STATS = [
  { label: "Realized projects", value: 500 },
  { label: "Staff members", value: 40 },
  { label: "Offices", value: 1 },
  { label: "Local experts", value: 25 },
];

export const VALUES = [
  {
    title: "Our Mission",
    text: "At Weldaura, our mission is simple — to transform metal into art through precision fabrication, innovative design, and reliable execution. We aim to be the most trusted name in custom metal fabrication in Delhi NCR, known for craftsmanship, creativity, and customer satisfaction.",
  },
  {
    title: "Our Promise — Timely Delivery, Every Time",
    text: "We understand that time is as valuable as quality. That’s why every project at Weldaura follows a strict timeline, ensuring on-time completion without compromising craftsmanship. Whether it’s a small residential job or a large commercial project, our team delivers with consistency, speed, and perfection.",
  },
  {
    title: "Experience the Aura of Design & Strength",
    text: "At Weldaura, we don’t just fabricate metal — we sculpt visions into reality. Each creation carries a touch of artistry and engineering brilliance that stands the test of time. Discover why homeowners, builders, and architects across Delhi NCR trust Weldaura for their designer metal gates, staircases, and railings.",
  },
];

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export const SERVICES = [
  {
    name: "Aluminium Profile Gates",
    text: "Modern design, rust-free durability and premium finishes for stylish homes and commercial spaces.",
  },
  {
    name: "Designer Metal Staircase",
    text: "Modern aesthetics, strong structure, precise detailing and durable finishes for interiors and exteriors.",
  },
  {
    name: "Modern Metal Partitions",
    text: "Wall partitions in premium finishes, crafted to your space.",
  },
  {
    name: "Luxury Mild Steel Gates",
    text: "Custom mild steel gates with protective coatings and powder finishes, designed around your property.",
  },
  {
    name: "MS & SS Railings",
    text: "Mild and stainless steel railings in modern, contemporary or luxury styles.",
  },
  {
    name: "Metal Facade Fabrication",
    text: "Fabricated metal facades that pair modern architecture with weather-resistant finishes.",
  },
  {
    name: "Mild/Stainless Steel Gates",
    text: "Designer gates in mild or stainless steel, built with advanced welding techniques for security and style.",
  },
  {
    name: "Gazebo for Terrace",
    text: "Weather-resistant gazebos and pergolas with premium metal frames for rooftops, terraces and gardens.",
  },
  {
    name: "HPL/Wooden Facade",
    text: "HPL and wood-finish facade work that sits alongside our metal fabrication.",
  },
];

export const SERVICE_FEATURES = [
  {
    kicker: "Aluminium Profile Gates",
    title: "Aluminium Profile Gates — Modern, Sleek & Durable",
    text: "Weldaura’s aluminium profile gates offer modern design, rust-free durability, and premium finishes — perfect for stylish homes and commercial spaces.",
    image: img("latest-aluminium-profile-gates.jpg"),
    alt: "aluminium profile gates",
  },
  {
    kicker: "Metal Stair case",
    title: "Elegant & Durable Designer Metal Staircases",
    text: "Weldaura designs premium metal staircases with modern aesthetics, strong structure, precise detailing, and durable finishes for elegant interiors and exteriors.",
    image: img("ms-designer-staircase.jpg"),
    alt: "Designer Metal Gates Manufacturer in Delhi mp",
  },
  {
    kicker: "Gazebo - Pargola",
    title: "Stylish Outdoor Gazebo & Pergola Designs",
    text: "Weldaura creates elegant, weather-resistant gazebos and pergolas with premium metal frames, perfect for luxury rooftops, terraces, and gardens.",
    image: img("letast-pargola-design.jpg"),
    alt: "Designer Gazebo Manufacturer in Delhi ncr",
  },
];

export const SERVICE_FAQS = [
  {
    q: "What makes Weldaura the best metal fabrication brand in Delhi NCR?",
    a: "Weldaura is known for **premium-quality fabrication**, **timely project delivery**, and **custom designer metalwork** including gates, railings, staircases, and pergolas. Our expert team combines **modern design with durable materials** to deliver long-lasting elegance for homes and commercial spaces across **Delhi NCR**.",
  },
  {
    q: "Does Weldaura offer custom design options for gates and railings?",
    a: "Yes, Weldaura provides **fully customized designs** for **metal gates, grills, and railings**. You can choose from **modern, contemporary, or luxury styles**, and our team will tailor every detail to match your property’s architecture and design vision.",
  },
  {
    q: "Are Weldaura products rustproof and weather-resistant?",
    a: "Absolutely! All **Weldaura metal products** are crafted using **high-grade steel and aluminium**, treated with **protective coatings and powder finishes** for long-term **rust, corrosion, and weather resistance** — ensuring beauty and durability in every climate.",
  },
  {
    q: "How long does Weldaura take to complete a project?",
    a: "Project timelines depend on design complexity, but Weldaura is trusted for its **timely delivery and efficient execution**. Our team follows a structured process — from design approval to installation — ensuring **on-time completion without quality compromise**.",
  },
  {
    q: "Does Weldaura provide installation and after-sales service?",
    a: "Yes, Weldaura offers **end-to-end support**, including **professional installation and post-installation service**. Our goal is to ensure every client enjoys a **seamless experience** with lasting satisfaction and premium craftsmanship.",
  },
];

/* ------------------------------------------------------------------ */
/* Solutions                                                           */
/* ------------------------------------------------------------------ */

export const SOLUTION_PILLARS = [
  { tag: "Solutions", title: "Turnkey delivery" },
  { tag: "Production", title: "High-end materials" },
  { tag: "Concept", title: "Quality Design" },
  { tag: "Concept", title: "Sustainability" },
];

export const SOLUTIONS = [
  { title: "Gazebo-Pargola", product: "modern-gazebo-for-terrace", bullets: ["WPC Material with 10 years warranty", "Outdoor furniture", "Ambient lighting with smart controls"] },
  { title: "Mild-steel Staircase", product: "designer-mild-steel-staircase", bullets: ["Crafted with mild-steel", "Wooden steps with LED Lights", "Sensor control lighting"] },
  { title: "Luxury Main Gate", product: "stainless-steel-inlay-main-gate-ssin01", bullets: ["Stainless steel Frame", "Italian Matt Black coating", "Brass Inlay work"] },
  { title: "Aluminium Profile Gate", product: "aluminium-profile-gate-br01", bullets: ["304 Stainless steel frame", "Rose gold PVD Coating", "Aluminium Profile Panels"] },
];

/* ------------------------------------------------------------------ */
/* Portfolio                                                           */
/* ------------------------------------------------------------------ */

export type Work = { src: string; alt: string; title: string; category: "Gates" | "Staircases" | "Pergolas" | "Partitions" };

export const WORKS: Work[] = [
  { src: img("designer-metal-gate-manufacturar.webp"), alt: "latest metal gates", title: "Designer metal gate", category: "Gates" },
  { src: img("3d-metal-designer-wall-partitions.jpg"), alt: "Designer Metal Gates Manufacturer in Delhi", title: "Metal wall partition", category: "Partitions" },
  { src: img("letast-pargola-design.jpg"), alt: "Designer Gazebo Manufacturer in Delhi ncr", title: "Terrace gazebo", category: "Pergolas" },
  { src: img("ms-designer-staircase.jpg"), alt: "Designer Metal Gates Manufacturer in Delhi mp", title: "Mild steel staircase", category: "Staircases" },
  { src: img("modern-main-gate-design.jpg"), alt: "Designer Metal Gates Manufacturer in Delhi up", title: "Stainless steel inlay main gate", category: "Gates" },
  { src: img("designer-steel-staircase.webp"), alt: "metal staircase latest", title: "Designer steel staircase", category: "Staircases" },
  { src: img("latest-aluminium-profile-gates.jpg"), alt: "aluminium profile gates", title: "Aluminium profile gate", category: "Gates" },
];

/* ------------------------------------------------------------------ */
/* Contact form options                                                */
/* ------------------------------------------------------------------ */

export const ENQUIRY_TYPES = [
  "Aluminium profile gate",
  "Gazebo / Pergola",
  "Main Gate",
  "Metal wall Partition",
  "Mild Steel Staircase",
  "SS main Gate",
  "MS & SS Railings",
  "Metal facade",
  "Something else",
];

export const ENQUIRER_ROLES = ["Homeowner", "Architect or interior designer", "Builder or developer"];
