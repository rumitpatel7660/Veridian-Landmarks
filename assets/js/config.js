/**
 * VERIDIAN LANDMARKS — Client Customization Panel
 * Edit this single file to update all site content.
 */
const SITE_CONFIG = {
  company: {
    name: "Veridian Landmarks",
    tagline: "Crafting Tomorrow's Landmarks",
    description:
      "A premier luxury real estate developer crafting architectural masterpieces that redefine modern living across India's most coveted addresses.",
    logo: "assets/images/logo.svg",
    logoText: "Veridian",
    logoSubtext: "Landmarks",
    founded: 1998,
  },

  contact: {
    phone: "+91 98765 43210",
    phoneDisplay: "+91 98765 43210",
    whatsapp: "919876543210",
    email: "concierge@veridianlandmarks.com",
    address: "Veridian Tower, Bandra Kurla Complex, Mumbai 400051, India",
    hours: "Mon – Sat: 10:00 AM – 7:00 PM",
  },

  social: {
    instagram: "https://instagram.com/veridianlandmarks",
    facebook: "https://facebook.com/veridianlandmarks",
    linkedin: "https://linkedin.com/company/veridianlandmarks",
    youtube: "https://youtube.com/@veridianlandmarks",
    twitter: "https://twitter.com/veridianlandmarks",
  },

  seo: {
    title: "Veridian Landmarks | Luxury Real Estate Developer",
    description:
      "Discover premium properties, luxury villas, and high-value residential & commercial projects by Veridian Landmarks — India's trusted luxury real estate developer.",
    keywords:
      "Luxury Real Estate, Premium Properties, Luxury Villas, Property Developer, Residential Projects, Commercial Projects",
    url: "https://veridianlandmarks.com",
    ogImage: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
  },

  stats: [
    { value: 25, suffix: "+", label: "Years Experience" },
    { value: 500, suffix: "+", label: "Completed Properties" },
    { value: 1000, suffix: "+", label: "Happy Clients" },
    { value: 50, suffix: "+", label: "Industry Awards" },
  ],

  hero: {
    title: "Building Tomorrow's Landmarks",
    subtitle:
      "Crafting luxury spaces that redefine modern living and elevate the art of architectural excellence.",
    ctaPrimary: { text: "Explore Projects", href: "projects.html" },
    ctaSecondary: { text: "Schedule Consultation", href: "contact.html" },
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=85",
    video: "", // Optional: "assets/videos/hero.mp4"
  },

  featuredProjects: [
    {
      id: "azure-heights",
      name: "Azure Heights",
      location: "Worli, Mumbai",
      type: "Luxury Residences",
      area: "3,200 – 8,500 sq.ft.",
      price: "₹12.5 Cr onwards",
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      featured: true,
    },
    {
      id: "crown-villas",
      name: "Crown Villas",
      location: "Alibaug, Maharashtra",
      type: "Ultra-Luxury Villas",
      area: "5,000 – 12,000 sq.ft.",
      price: "₹18 Cr onwards",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
      featured: true,
    },
    {
      id: "veridian-park",
      name: "Veridian Park",
      location: "Gurugram, NCR",
      type: "Premium Apartments",
      area: "2,800 – 6,200 sq.ft.",
      price: "₹8.5 Cr onwards",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      featured: true,
    },
    {
      id: "platinum-tower",
      name: "Platinum Tower",
      location: "Bandra West, Mumbai",
      type: "Penthouse Collection",
      area: "4,500 – 10,000 sq.ft.",
      price: "₹22 Cr onwards",
      image:
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
      featured: true,
    },
  ],

  architecturalStory: [
    {
      title: "The Vision",
      subtitle: "Where Dreams Take Form",
      description:
        "Every Veridian landmark begins with an uncompromising vision — to create spaces that transcend the ordinary and become timeless expressions of luxury living.",
      image:
        "https://images.unsplash.com/photo-1486718448742-163732cd1544?w=900&q=80",
    },
    {
      title: "The Concept",
      subtitle: "Architecture as Art",
      description:
        "Our design philosophy merges global architectural trends with local heritage, creating concepts that are both avant-garde and deeply rooted in place.",
      image:
        "https://images.unsplash.com/photo-1511818966892-d7d671833344?w=900&q=80",
    },
    {
      title: "The Craftsmanship",
      subtitle: "Perfection in Every Detail",
      description:
        "From Italian marble to bespoke joinery, every material is hand-selected. Every finish is meticulously executed by master artisans.",
      image:
        "https://images.unsplash.com/photo-1600210492496-724fe5c67fb0?w=900&q=80",
    },
    {
      title: "The Experience",
      subtitle: "Living Redefined",
      description:
        "Beyond walls and floors, we craft experiences — private concierge, wellness sanctuaries, and curated community spaces that elevate everyday living.",
      image:
        "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=900&q=80",
    },
  ],

  whyInvest: [
    {
      icon: "location",
      title: "Prime Locations",
      description:
        "Strategically positioned in India's most prestigious addresses with unmatched connectivity and lifestyle amenities.",
    },
    {
      icon: "design",
      title: "Modern Design",
      description:
        "Award-winning architecture by internationally acclaimed designers, setting new benchmarks in luxury living.",
    },
    {
      icon: "trust",
      title: "Trusted Developer",
      description:
        "25+ years of delivering on promises with transparent processes, timely possession, and exceptional after-sales service.",
    },
    {
      icon: "value",
      title: "High Appreciation Value",
      description:
        "Our properties consistently outperform market benchmarks, delivering exceptional returns for discerning investors.",
    },
  ],

  gallery: [
    {
      src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&q=80",
      alt: "Luxury living room interior",
      category: "Interiors",
    },
    {
      src: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&q=80",
      alt: "Modern villa exterior",
      category: "Exteriors",
      tall: true,
    },
    {
      src: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=600&q=80",
      alt: "Infinity pool at sunset",
      category: "Amenities",
    },
    {
      src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&q=80",
      alt: "Premium kitchen design",
      category: "Interiors",
    },
    {
      src: "https://images.unsplash.com/photo-1600047509807-ba8f84d686d5?w=600&q=80",
      alt: "Architectural facade detail",
      category: "Architecture",
      tall: true,
    },
    {
      src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
      alt: "Luxury villa with pool",
      category: "Exteriors",
    },
    {
      src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80",
      alt: "Penthouse terrace view",
      category: "Views",
    },
    {
      src: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600&q=80",
      alt: "Spa and wellness center",
      category: "Amenities",
    },
  ],

  testimonials: [
    {
      name: "Rajesh & Priya Mehta",
      role: "Azure Heights Residents",
      photo:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&q=80",
      rating: 5,
      review:
        "Veridian Landmarks exceeded every expectation. From the initial consultation to handover, the experience was seamless. Our home is a masterpiece.",
    },
    {
      name: "Ananya Sharma",
      role: "Real Estate Investor",
      photo:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&q=80",
      rating: 5,
      review:
        "I've invested in three Veridian projects. Each has delivered exceptional appreciation. Their attention to detail and prime locations make them unmatched.",
    },
    {
      name: "Vikram & Neha Kapoor",
      role: "Crown Villas Owners",
      photo:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80",
      rating: 5,
      review:
        "The craftsmanship is extraordinary. Every corner reflects thoughtful design. Veridian doesn't just build homes — they create legacies.",
    },
    {
      name: "Dr. Arjun Desai",
      role: "Platinum Tower Resident",
      photo:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&q=80",
      rating: 5,
      review:
        "Professional, transparent, and truly luxury-focused. The concierge service and amenities are world-class. Highly recommended for discerning buyers.",
    },
  ],

  services: [
    "Luxury Residential",
    "Commercial Spaces",
    "Premium Villas",
    "Penthouse Collection",
    "Property Management",
    "Investment Advisory",
  ],

  navLinks: [
    { text: "Home", href: "index.html" },
    { text: "About", href: "about.html" },
    { text: "Projects", href: "projects.html" },
    { text: "Properties", href: "projects.html#properties" },
    { text: "Gallery", href: "index.html#gallery" },
    { text: "Contact", href: "contact.html" },
  ],

  footerProjects: [
    { name: "Azure Heights", href: "project-details.html?id=azure-heights" },
    { name: "Crown Villas", href: "project-details.html?id=crown-villas" },
    { name: "Veridian Park", href: "project-details.html?id=veridian-park" },
    { name: "Platinum Tower", href: "project-details.html?id=platinum-tower" },
  ],

  about: {
    headline: "A Legacy of Architectural Excellence",
    intro:
      "For over two decades, Veridian Landmarks has been at the forefront of India's luxury real estate revolution. We don't merely construct buildings — we sculpt landmarks that stand as testaments to visionary design and uncompromising quality.",
    mission:
      "To create extraordinary living spaces that inspire, endure, and deliver exceptional value for generations to come.",
    vision:
      "To be India's most trusted and admired luxury real estate brand, recognized globally for architectural innovation and customer excellence.",
    teamImage:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
    values: [
      {
        title: "Integrity",
        description: "Transparent dealings and ethical practices in every transaction.",
      },
      {
        title: "Excellence",
        description: "Uncompromising standards in design, construction, and service.",
      },
      {
        title: "Innovation",
        description: "Pioneering architectural solutions for tomorrow's lifestyle.",
      },
      {
        title: "Legacy",
        description: "Building properties that appreciate in value and significance.",
      },
    ],
  },

  projectDetails: {
    "azure-heights": {
      name: "Azure Heights",
      location: "Worli, Mumbai",
      type: "Luxury Residences",
      status: "Under Construction",
      possession: "Q4 2027",
      area: "3,200 – 8,500 sq.ft.",
      price: "₹12.5 Cr onwards",
      beds: "3 – 5 BHK",
      floors: "45 Floors",
      units: "180 Residences",
      description:
        "Rising majestically along Mumbai's iconic coastline, Azure Heights offers an unparalleled living experience with panoramic Arabian Sea views, world-class amenities, and interiors curated by renowned designers.",
      heroImage:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80",
        "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80",
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
      ],
      amenities: [
        "Infinity Pool",
        "Private Beach Access",
        "Spa & Wellness Center",
        "Concierge Service",
        "Sky Lounge",
        "Smart Home Integration",
        "EV Charging Stations",
        "Landscaped Gardens",
      ],
      highlights: [
        "Sea-facing residences with floor-to-ceiling windows",
        "Designed by Foster + Partners inspired architecture",
        "LEED Gold certified sustainable building",
        "Private elevator access for select units",
      ],
    },
    "crown-villas": {
      name: "Crown Villas",
      location: "Alibaug, Maharashtra",
      type: "Ultra-Luxury Villas",
      status: "Ready to Move",
      possession: "Immediate",
      area: "5,000 – 12,000 sq.ft.",
      price: "₹18 Cr onwards",
      beds: "4 – 6 BHK",
      floors: "G+2",
      units: "24 Exclusive Villas",
      description:
        "Nestled amidst lush coastal landscapes, Crown Villas represent the pinnacle of private luxury living. Each villa is a standalone architectural masterpiece with private pools, gardens, and direct beach access.",
      heroImage:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
        "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80",
        "https://images.unsplash.com/photo-1600047509807-ba8f84d686d5?w=800&q=80",
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
      ],
      amenities: [
        "Private Infinity Pool",
        "Beach Frontage",
        "Home Theatre",
        "Wine Cellar",
        "Staff Quarters",
        "Landscaped Gardens",
        "Outdoor Kitchen",
        "24/7 Security",
      ],
      highlights: [
        "Only 24 villas ensuring absolute privacy",
        "Customizable interior layouts",
        "Imported Italian marble throughout",
        "Private jetty access for yacht owners",
      ],
    },
    "veridian-park": {
      name: "Veridian Park",
      location: "Gurugram, NCR",
      type: "Premium Apartments",
      status: "Under Construction",
      possession: "Q2 2028",
      area: "2,800 – 6,200 sq.ft.",
      price: "₹8.5 Cr onwards",
      beds: "3 – 4 BHK",
      floors: "32 Floors",
      units: "320 Residences",
      description:
        "Veridian Park redefines urban luxury in the heart of Gurugram's premium corridor. Thoughtfully designed residences surrounded by 15 acres of central parkland and world-class lifestyle amenities.",
      heroImage:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1600210492496-724fe5c67fb0?w=800&q=80",
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80",
        "https://images.unsplash.com/photo-1486718448742-163732cd1544?w=800&q=80",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
      ],
      amenities: [
        "Central Park",
        "Clubhouse",
        "Swimming Pool",
        "Tennis Courts",
        "Kids Play Area",
        "Co-working Spaces",
        "Retail Boulevard",
        "Multi-level Parking",
      ],
      highlights: [
        "15-acre central park — largest in the corridor",
        "Metro connectivity within 500 meters",
        "Premium clubhouse spanning 50,000 sq.ft.",
        "Smart city integrated infrastructure",
      ],
    },
    "platinum-tower": {
      name: "Platinum Tower",
      location: "Bandra West, Mumbai",
      type: "Penthouse Collection",
      status: "Pre-Launch",
      possession: "Q1 2029",
      area: "4,500 – 10,000 sq.ft.",
      price: "₹22 Cr onwards",
      beds: "4 – 5 BHK Penthouses",
      floors: "38 Floors",
      units: "76 Residences + 12 Penthouses",
      description:
        "The crown jewel of Bandra West, Platinum Tower offers an exclusive collection of full-floor residences and duplex penthouses with 360-degree city and sea views.",
      heroImage:
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80",
        "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80",
        "https://images.unsplash.com/photo-1600047509807-ba8f84d686d5?w=800&q=80",
      ],
      amenities: [
        "Rooftop Infinity Pool",
        "Private Helipad",
        "Cigar Lounge",
        "Art Gallery",
        "Personal Butler Service",
        "Private Garage",
        "Observatory Deck",
        "Michelin-star Restaurant",
      ],
      highlights: [
        "Full-floor penthouses with private terraces",
        "360-degree panoramic views",
        "Limited edition — only 12 penthouses",
        "Architecture by Zaha Hadid Architects alumni",
      ],
    },
  },
};
