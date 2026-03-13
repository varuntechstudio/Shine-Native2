import { useEffect, useState, type ComponentType, type FormEvent, type ReactNode } from "react";

type IconProps = {
  className?: string;
};

type Property = {
  id: number;
  title: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  area: string;
  image: string;
  tag: string;
};

type Category = {
  title: string;
  description: string;
  icon: ComponentType<IconProps>;
};

type Feature = {
  title: string;
  description: string;
  icon: ComponentType<IconProps>;
};

type Agent = {
  name: string;
  role: string;
  closed: string;
  image: string;
};

type Testimonial = {
  name: string;
  detail: string;
  review: string;
  image: string;
};

const navItems = [
  { label: "Home", id: "home" },
  { label: "Properties", id: "properties" },
  { label: "Buy", id: "buy" },
  { label: "Sell", id: "sell" },
  { label: "Agents", id: "agents" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
] as const;

const stats = [
  {
    value: "1200+",
    label: "Properties Sold",
    icon: BuildingIcon,
    description: "Luxury homes, penthouses, and signature residences successfully closed.",
  },
  {
    value: "500+",
    label: "Happy Clients",
    icon: UsersIcon,
    description: "Families, investors, and global buyers served with tailored clarity.",
  },
  {
    value: "15+",
    label: "Years Experience",
    icon: ShieldCheckIcon,
    description: "Deep local market knowledge with timeless advisory discipline.",
  },
  {
    value: "50+",
    label: "Expert Agents",
    icon: SparkleIcon,
    description: "A refined network of trusted specialists across premium districts.",
  },
] as const;

const featuredProperties: Property[] = [
  {
    id: 1,
    title: "Oceanview Crest Villa",
    location: "Palm Jumeirah, Dubai",
    price: "$4.8M",
    beds: 5,
    baths: 6,
    area: "6,200 sq ft",
    image:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=80",
    tag: "Featured",
  },
  {
    id: 2,
    title: "Parkline Residence",
    location: "Mayfair, London",
    price: "$3.2M",
    beds: 3,
    baths: 3,
    area: "2,450 sq ft",
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
    tag: "New Listing",
  },
  {
    id: 3,
    title: "Harbor Glass Penthouse",
    location: "Miami Beach, Florida",
    price: "$5.6M",
    beds: 4,
    baths: 5,
    area: "4,980 sq ft",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
    tag: "Waterfront",
  },
  {
    id: 4,
    title: "Verde Court Estate",
    location: "Beverly Hills, California",
    price: "$7.1M",
    beds: 6,
    baths: 7,
    area: "8,140 sq ft",
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
    tag: "Private Access",
  },
  {
    id: 5,
    title: "Blue Horizon Apartment",
    location: "Marina Bay, Singapore",
    price: "$2.4M",
    beds: 2,
    baths: 2,
    area: "1,860 sq ft",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    tag: "City View",
  },
  {
    id: 6,
    title: "Cedar Ridge Smart Home",
    location: "Austin Hills, Texas",
    price: "$1.95M",
    beds: 4,
    baths: 4,
    area: "3,420 sq ft",
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80",
    tag: "Smart Living",
  },
];

const categories: Category[] = [
  {
    title: "Luxury Villas",
    description: "Grand estates with architectural distinction and expansive privacy.",
    icon: HomeIcon,
  },
  {
    title: "Modern Apartments",
    description: "Sophisticated urban residences in the most connected districts.",
    icon: BuildingIcon,
  },
  {
    title: "Commercial Spaces",
    description: "Premium investment-grade assets positioned for long-term value.",
    icon: BriefcaseIcon,
  },
  {
    title: "Beach Houses",
    description: "Curated coastal homes designed around light, view, and retreat.",
    icon: WavesIcon,
  },
  {
    title: "Smart Homes",
    description: "Technology-enhanced living with comfort, security, and control.",
    icon: CpuIcon,
  },
];

const whyChooseUs: Feature[] = [
  {
    title: "Trusted Property Experts",
    description: "Senior advisors who understand both the emotional and financial side of property decisions.",
    icon: UsersIcon,
  },
  {
    title: "Verified Listings",
    description: "Every featured property is screened for authenticity, quality, and market fit before presentation.",
    icon: FileCheckIcon,
  },
  {
    title: "Transparent Pricing",
    description: "Clear deal structures, honest valuation conversations, and insight you can act on confidently.",
    icon: ScaleIcon,
  },
  {
    title: "Full Legal Assistance",
    description: "From due diligence to final signature, our process is guided with reliable legal coordination.",
    icon: ShieldCheckIcon,
  },
];

const agents: Agent[] = [
  {
    name: "Sophia Carter",
    role: "Senior Luxury Advisor",
    closed: "82 closings",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Daniel Mercer",
    role: "Private Client Director",
    closed: "67 closings",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Amelia Stone",
    role: "Waterfront Specialist",
    closed: "54 closings",
    image:
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Noah Bennett",
    role: "Investment Property Lead",
    closed: "73 closings",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80",
  },
];

const testimonials: Testimonial[] = [
  {
    name: "Olivia Bennett",
    detail: "Purchased a waterfront villa",
    review:
      "Shine Native brought calm to a complex search. Every shortlist felt intentional, every conversation was clear, and the final result exceeded what we thought was possible.",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Marcus Lee",
    detail: "Sold a penthouse residence",
    review:
      "Their pricing strategy and presentation quality were exceptional. We felt guided at every step, and the sale closed faster than expected with remarkable professionalism.",
    image:
      "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Ananya Patel",
    detail: "Acquired an investment apartment",
    review:
      "The team translated market data into practical decisions. Shine Native feels less like a brokerage and more like a trusted long-term advisory partner.",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "James Holloway",
    detail: "Relocated with family to a smart home estate",
    review:
      "From neighborhood guidance to legal coordination, everything felt polished and transparent. The clarity in their process gave us complete confidence to move forward.",
    image:
      "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?auto=format&fit=crop&w=600&q=80",
  },
];

const footerColumns = [
  {
    title: "Company",
    links: ["About Us", "Careers", "Blog", "Press"],
  },
  {
    title: "Properties",
    links: ["Buy", "Sell", "Rent", "New Projects"],
  },
  {
    title: "Support",
    links: ["Contact Us", "Help Center", "Schedule Visit", "FAQs"],
  },
  {
    title: "Legal",
    links: ["Privacy Policy", "Terms of Service", "RERA Compliance", "Cookie Policy"],
  },
] as const;

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setPrefersReducedMotion(mediaQuery.matches);

    onChange();
    mediaQuery.addEventListener("change", onChange);

    return () => {
      mediaQuery.removeEventListener("change", onChange);
    };
  }, []);

  return prefersReducedMotion;
}

function IconBase({ className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function MenuIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </IconBase>
  );
}

function CloseIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M6 6l12 12" />
      <path d="M18 6L6 18" />
    </IconBase>
  );
}

function SearchIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4.5 4.5" />
    </IconBase>
  );
}

function MapPinIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M12 21s6-5.2 6-11a6 6 0 10-12 0c0 5.8 6 11 6 11z" />
      <circle cx="12" cy="10" r="2.2" />
    </IconBase>
  );
}

function BuildingIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M4 20V6.5A1.5 1.5 0 015.5 5H12v15" />
      <path d="M12 9h6.5A1.5 1.5 0 0120 10.5V20" />
      <path d="M8 9v1" />
      <path d="M8 13v1" />
      <path d="M16 13v1" />
      <path d="M16 17v1" />
      <path d="M12 20H4" />
      <path d="M20 20h-8" />
    </IconBase>
  );
}

function HomeIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M4 11.5L12 5l8 6.5" />
      <path d="M6 10.5V20h12v-9.5" />
      <path d="M10 20v-5h4v5" />
    </IconBase>
  );
}

function BriefcaseIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <rect x="3.5" y="7.5" width="17" height="11" rx="2" />
      <path d="M9 7.5V6a1.5 1.5 0 011.5-1.5h3A1.5 1.5 0 0115 6v1.5" />
      <path d="M3.5 12.5h17" />
    </IconBase>
  );
}

function WavesIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M3 10c1.5 1.2 3 1.2 4.5 0S10.5 8.8 12 10s3 1.2 4.5 0S19.5 8.8 21 10" />
      <path d="M3 14c1.5 1.2 3 1.2 4.5 0s3-1.2 4.5 0 3 1.2 4.5 0 3-1.2 4.5 0" />
    </IconBase>
  );
}

function CpuIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <rect x="7" y="7" width="10" height="10" rx="2" />
      <path d="M9 3v4" />
      <path d="M15 3v4" />
      <path d="M9 17v4" />
      <path d="M15 17v4" />
      <path d="M3 9h4" />
      <path d="M3 15h4" />
      <path d="M17 9h4" />
      <path d="M17 15h4" />
    </IconBase>
  );
}

function ShieldCheckIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M12 3l7 3v5c0 4.7-3 8.6-7 10-4-1.4-7-5.3-7-10V6l7-3z" />
      <path d="M9.2 12.1l2 2 3.9-4.2" />
    </IconBase>
  );
}

function FileCheckIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M8 3.5h6l4 4V19a1.5 1.5 0 01-1.5 1.5h-9A1.5 1.5 0 016 19V5A1.5 1.5 0 017.5 3.5H8z" />
      <path d="M14 3.5V8h4" />
      <path d="M9 14l2 2 4-4" />
    </IconBase>
  );
}

function ScaleIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M12 4v16" />
      <path d="M7 8h10" />
      <path d="M5 8l-2.5 5a3 3 0 006 0L6 8" />
      <path d="M18 8l-2.5 5a3 3 0 006 0L19 8" />
      <path d="M8 20h8" />
    </IconBase>
  );
}

function UsersIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M9 11a3 3 0 100-6 3 3 0 000 6z" />
      <path d="M15.5 12a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />
      <path d="M4.5 19a4.5 4.5 0 019 0" />
      <path d="M13 19a3.5 3.5 0 017 0" />
    </IconBase>
  );
}

function SparkleIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3z" />
      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z" />
      <path d="M5 15l.7 1.8L7.5 17l-1.8.7L5 19.5l-.7-1.8L2.5 17l1.8-.2L5 15z" />
    </IconBase>
  );
}

function BedIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M4 18v-7.5A1.5 1.5 0 015.5 9H18a2 2 0 012 2v7" />
      <path d="M4 14h16" />
      <path d="M7.5 9V7.5A1.5 1.5 0 019 6h2a1.5 1.5 0 011.5 1.5V9" />
      <path d="M4 18v2" />
      <path d="M20 18v2" />
    </IconBase>
  );
}

function BathIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M5 12h14v2a4 4 0 01-4 4H9a4 4 0 01-4-4v-2z" />
      <path d="M7 12V8.5A2.5 2.5 0 019.5 6H11" />
      <path d="M11 6a1.5 1.5 0 110 3H9.5" />
    </IconBase>
  );
}

function RulerIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M5 18.5L18.5 5a1.5 1.5 0 012 0l.5.5a1.5 1.5 0 010 2L7.5 21a1.5 1.5 0 01-2 0l-.5-.5a1.5 1.5 0 010-2z" />
      <path d="M14 6l4 4" />
      <path d="M11.5 8.5l2 2" />
      <path d="M9 11l2 2" />
      <path d="M6.5 13.5l2 2" />
    </IconBase>
  );
}

function HeartIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M12 20s-7-4.4-7-10.2A4.2 4.2 0 019.2 5.5c1.2 0 2.3.5 2.8 1.4.5-.9 1.6-1.4 2.8-1.4A4.2 4.2 0 0119 9.8C19 15.6 12 20 12 20z" />
    </IconBase>
  );
}

function PhoneIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M6.5 4.5h3l1.2 3.1-1.5 1.8a15 15 0 006.4 6.4l1.8-1.5 3.1 1.2v3a1.5 1.5 0 01-1.6 1.5c-8.3-.6-14.8-7.1-15.4-15.4A1.5 1.5 0 016.5 4.5z" />
    </IconBase>
  );
}

function MailIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="M4 7l8 6 8-6" />
    </IconBase>
  );
}

function ClockIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 8v4.5l3 1.5" />
    </IconBase>
  );
}

function InstagramIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <rect x="4.5" y="4.5" width="15" height="15" rx="4" />
      <circle cx="12" cy="12" r="3.2" />
      <path d="M16.8 7.2h.01" />
    </IconBase>
  );
}

function LinkedinIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <rect x="4.5" y="4.5" width="15" height="15" rx="2.5" />
      <path d="M8 10v6" />
      <path d="M8 8.1v.1" />
      <path d="M12 16v-3.2a1.8 1.8 0 013.6 0V16" />
      <path d="M12 10v6" />
    </IconBase>
  );
}

function FacebookIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M14.5 8H13a1.5 1.5 0 00-1.5 1.5V12h3l-.5 3h-2.5v5" />
      <rect x="4.5" y="4.5" width="15" height="15" rx="2.5" />
    </IconBase>
  );
}

function ArrowLeftIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M19 12H5" />
      <path d="M11 18l-6-6 6-6" />
    </IconBase>
  );
}

function ArrowRightIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </IconBase>
  );
}

function ChevronRightIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M9 6l6 6-6 6" />
    </IconBase>
  );
}

function StarIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M12 3.8l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.8-5.1 2.8 1-5.7-4.1-4 5.7-.8L12 3.8z" />
    </IconBase>
  );
}

function CrestMark({ inverse = false, className = "" }: { inverse?: boolean; className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <img
        src="/logo.png"
        alt="logo"
        className="h-12 w-auto object-contain"
      />
    </div>
  );
}

function BrandLogo({
  inverse = false,
  withTagline = false,
  large = false,
}: {
  inverse?: boolean;
  withTagline?: boolean;
  large?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <img
        src="/logo.png"
        alt="logo"
        className={large ? "h-16 w-auto object-contain" : "h-12 w-auto object-contain"}
      />
      <div>
        <div
          className={`font-display leading-none ${
            large ? "text-3xl sm:text-4xl" : "text-xl"
          } ${inverse ? "text-white" : "text-[var(--color-heading)]"}`}
        >
          Shine Native
        </div>
        {withTagline ? (
          <div className={`mt-1 text-xs uppercase tracking-[0.28em] ${inverse ? "text-white/68" : "text-[var(--color-muted)]"}`}>
            Clarity That Stays With You
          </div>
        ) : null}
      </div>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} data-reveal>
      <div className={`section-kicker ${light ? "text-[rgba(240,227,186,0.88)] before:bg-[var(--color-gold)]" : "text-[var(--color-navy)] before:bg-[var(--color-gold)]"}`}>
        {eyebrow}
      </div>
      <h2 className={`font-display text-3xl leading-tight sm:text-4xl lg:text-5xl ${light ? "text-white" : "text-[var(--color-heading)]"}`}>
        {title}
      </h2>
      <p className={`mt-4 text-base leading-7 sm:text-lg ${light ? "text-white/72" : "text-[var(--color-body)]"}`}>{description}</p>
    </div>
  );
}

export function App() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const [splashMounted, setSplashMounted] = useState(true);
  const [splashHiding, setSplashHiding] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState<number[]>([2, 4]);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [contactSent, setContactSent] = useState(false);
  const [searchFilters, setSearchFilters] = useState({
    location: "",
    propertyType: "",
    priceRange: "",
  });
  const [contactForm, setContactForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    propertyInterest: "Luxury Villa",
    message: "",
  });

  useEffect(() => {
    const hideTimer = window.setTimeout(() => {
      setSplashHiding(true);
    }, prefersReducedMotion ? 550 : 1800);

    const removeTimer = window.setTimeout(() => {
      setSplashMounted(false);
    }, prefersReducedMotion ? 850 : 2450);

    return () => {
      window.clearTimeout(hideTimer);
      window.clearTimeout(removeTimer);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    if (mobileMenuOpen || splashMounted) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen, splashMounted]);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[];

    let frame = 0;

    const onScroll = () => {
      if (frame) {
        return;
      }

      frame = window.requestAnimationFrame(() => {
        const currentScroll = window.scrollY;
        setScrolled(currentScroll > 20);
        setParallaxOffset(prefersReducedMotion ? 0 : Math.min(currentScroll * 0.14, 72));

        let currentSection = "home";
        const marker = currentScroll + 180;

        sections.forEach((section) => {
          if (section.offsetTop <= marker) {
            currentSection = section.id;
          }
        });

        setActiveSection(currentSection);
        frame = 0;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    if (prefersReducedMotion) {
      elements.forEach((element) => element.classList.add("revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [prefersReducedMotion, splashMounted]);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const interval = window.setInterval(() => {
      setTestimonialIndex((current) => (current + 1) % testimonials.length);
    }, 5600);

    return () => {
      window.clearInterval(interval);
    };
  }, [prefersReducedMotion]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
    setMobileMenuOpen(false);
  };

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    scrollToSection("properties");
  };

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setContactSent(true);
    setContactForm({
      fullName: "",
      email: "",
      phone: "",
      propertyInterest: "Luxury Villa",
      message: "",
    });

    window.setTimeout(() => {
      setContactSent(false);
    }, 4200);
  };

  const toggleFavorite = (id: number) => {
    setFavoriteIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  };

  const contactSocials = [InstagramIcon, LinkedinIcon, FacebookIcon];

  return (
    <div className="min-h-screen bg-[var(--color-warm)] text-[var(--color-body)]">
      {splashMounted ? (
        <div
          className={`splash-background fixed inset-0 z-[100] flex items-center justify-center px-6 transition-all duration-700 ${
            splashHiding ? "pointer-events-none scale-[1.03] opacity-0" : "opacity-100"
          }`}
          aria-hidden="true"
        >
          <div className="text-center">
            <div className="splash-logo-enter inline-flex items-center justify-center">
              <BrandLogo inverse={false} withTagline large />
            </div>
            <div className="mx-auto mt-8 h-px w-32 bg-[linear-gradient(90deg,transparent,rgba(212,167,60,0.9),transparent)]" />
            <p className="splash-wordmark mt-6 text-sm uppercase tracking-[0.35em] text-[var(--color-muted)]">
              Premium real estate advisory
            </p>
          </div>
        </div>
      ) : null}

      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-5"}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div
            className={`flex w-full items-center justify-between rounded-full border px-4 py-3 transition-all duration-500 sm:px-6 ${
              scrolled
                ? "border-white/60 bg-white/88 shadow-[0_18px_48px_rgba(15,23,42,0.12)] backdrop-blur-xl"
                : "border-white/20 bg-white/10 backdrop-blur-md"
            }`}
          >
            <button
              type="button"
              onClick={() => scrollToSection("home")}
              className="shrink-0 text-left"
              aria-label="Go to homepage"
            >
              <BrandLogo inverse={!scrolled} />
            </button>

            <nav className="hidden xl:flex items-center gap-2" aria-label="Primary">
              {navItems.map((item) => {
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                      scrolled
                        ? active
                          ? "bg-[rgba(212,167,60,0.14)] text-[var(--color-heading)]"
                          : "text-[var(--color-body)] hover:bg-[rgba(31,45,61,0.06)] hover:text-[var(--color-heading)]"
                        : active
                          ? "bg-white/12 text-white"
                          : "text-white/82 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="btn-gold hidden md:inline-flex"
              >
                Schedule Consultation
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className={`inline-flex h-11 w-11 items-center justify-center rounded-full border xl:hidden ${
                  scrolled
                    ? "border-[rgba(31,45,61,0.08)] bg-[rgba(31,45,61,0.04)] text-[var(--color-heading)]"
                    : "border-white/20 bg-white/10 text-white"
                }`}
                aria-label="Open navigation menu"
              >
                <MenuIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[60] bg-[rgba(17,24,39,0.42)] transition-opacity duration-300 xl:hidden ${
          mobileMenuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setMobileMenuOpen(false)}
      />
      <aside
        className={`fixed right-0 top-0 z-[70] flex h-full w-full max-w-sm flex-col bg-[var(--color-heading)] p-6 text-white shadow-[0_20px_80px_rgba(15,23,42,0.34)] transition-transform duration-500 xl:hidden ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Mobile menu"
      >
        <div className="flex items-center justify-between">
          <BrandLogo inverse withTagline />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5"
            aria-label="Close navigation menu"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>
        <div className="mt-10 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition-colors ${
                activeSection === item.id ? "bg-white/10 text-white" : "text-white/72 hover:bg-white/7 hover:text-white"
              }`}
            >
              <span>{item.label}</span>
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          ))}
        </div>
        <div className="mt-auto rounded-[28px] border border-white/12 bg-white/6 p-5">
          <p className="text-sm uppercase tracking-[0.28em] text-white/52">Private advisory</p>
          <h3 className="font-display mt-3 text-2xl text-white">Schedule a guided consultation</h3>
          <p className="mt-3 text-sm leading-6 text-white/70">
            Speak with a senior Shine Native advisor for curated opportunities tailored to your priorities.
          </p>
          <button
            type="button"
            onClick={() => scrollToSection("contact")}
            className="btn-gold mt-6 w-full"
          >
            Contact Our Team
          </button>
        </div>
      </aside>

      <main className="overflow-hidden">
        <section id="home" className="relative isolate min-h-screen overflow-hidden bg-[var(--color-navy)] text-white">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80"
            alt="Luxury property exterior"
            className="absolute inset-0 h-full w-full object-cover"
            style={{
              transform: `scale(1.06) translate3d(0, ${parallaxOffset}px, 0)`,
              transformOrigin: "center",
            }}
          />
          <div className="hero-overlay absolute inset-0" />
          <div className="absolute inset-x-0 bottom-0 h-56 bg-[linear-gradient(180deg,transparent,rgba(16,24,38,0.78))]" />

          <div className="relative mx-auto flex min-h-screen max-w-7xl items-end px-4 pb-16 pt-32 sm:px-6 lg:px-8 lg:pb-20">
            <div className="grid w-full gap-10 lg:grid-cols-[minmax(0,1.05fr)_400px] lg:items-end">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/84 backdrop-blur-md" data-reveal>
                  <span className="h-2 w-2 rounded-full bg-[var(--color-gold)]" />
                  Quiet luxury real estate for discerning buyers and sellers
                </div>
                <h1 className="font-display mt-8 max-w-4xl text-5xl leading-[1.02] text-white sm:text-6xl lg:text-7xl" data-reveal>
                  Find Your Perfect Luxury Property
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-white/78 sm:text-xl" data-reveal>
                  Discover premium homes, apartments, and villas in the most desirable locations. Your dream property awaits.
                </p>

                <form onSubmit={handleSearch} className="hero-glow mt-10 rounded-[32px] border border-white/14 bg-white/96 p-4 text-[var(--color-heading)] shadow-[0_24px_80px_rgba(15,23,42,0.18)] backdrop-blur-md" data-reveal>
                  <div className="grid gap-3 lg:grid-cols-[1fr_1fr_1fr_auto]">
                    <label className="input-shell">
                      <span className="input-label">Location</span>
                      <div className="relative">
                        <select
                          value={searchFilters.location}
                          onChange={(event) =>
                            setSearchFilters((current) => ({ ...current, location: event.target.value }))
                          }
                          className="input-field select-field"
                          aria-label="Select location"
                        >
                          <option value="">Prime locations</option>
                          <option value="dubai">Dubai</option>
                          <option value="london">London</option>
                          <option value="miami">Miami</option>
                          <option value="singapore">Singapore</option>
                        </select>
                        <ChevronRightIcon className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 rotate-90 text-[var(--color-muted)]" />
                      </div>
                    </label>
                    <label className="input-shell">
                      <span className="input-label">Property Type</span>
                      <div className="relative">
                        <select
                          value={searchFilters.propertyType}
                          onChange={(event) =>
                            setSearchFilters((current) => ({ ...current, propertyType: event.target.value }))
                          }
                          className="input-field select-field"
                          aria-label="Select property type"
                        >
                          <option value="">All property types</option>
                          <option value="villa">Luxury Villa</option>
                          <option value="apartment">Modern Apartment</option>
                          <option value="commercial">Commercial Space</option>
                          <option value="beach-house">Beach House</option>
                        </select>
                        <ChevronRightIcon className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 rotate-90 text-[var(--color-muted)]" />
                      </div>
                    </label>
                    <label className="input-shell">
                      <span className="input-label">Price Range</span>
                      <div className="relative">
                        <select
                          value={searchFilters.priceRange}
                          onChange={(event) =>
                            setSearchFilters((current) => ({ ...current, priceRange: event.target.value }))
                          }
                          className="input-field select-field"
                          aria-label="Select price range"
                        >
                          <option value="">Flexible budget</option>
                          <option value="1m-2m">$1M - $2M</option>
                          <option value="2m-5m">$2M - $5M</option>
                          <option value="5m-10m">$5M - $10M</option>
                          <option value="10m+">$10M+</option>
                        </select>
                        <ChevronRightIcon className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 rotate-90 text-[var(--color-muted)]" />
                      </div>
                    </label>
                    <button type="submit" className="btn-primary min-h-[72px] px-7">
                      <SearchIcon className="h-5 w-5" />
                      Search
                    </button>
                  </div>
                </form>

                <div className="mt-7 flex flex-col gap-4 sm:flex-row" data-reveal>
                  <button type="button" onClick={() => scrollToSection("properties")} className="btn-gold">
                    Explore Properties
                  </button>
                  <button type="button" onClick={() => scrollToSection("agents")} className="btn-outline-light">
                    Contact Agent
                  </button>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-white/78" data-reveal>
                  <div className="flex items-center gap-2">
                    <StarIcon className="h-4 w-4 text-[var(--color-gold)]" />
                    Trusted by high-value buyers worldwide
                  </div>
                  <div className="h-1 w-1 rounded-full bg-white/40" />
                  <div>15+ years of advisory expertise</div>
                  <div className="h-1 w-1 rounded-full bg-white/40" />
                  <div>Private tours, legal support, and investment insight</div>
                </div>
              </div>

              <div className="hidden lg:block" data-reveal>
                <div className="rounded-[34px] border border-white/12 bg-white/10 p-6 shadow-[0_28px_80px_rgba(15,23,42,0.18)] backdrop-blur-xl">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <p className="text-sm uppercase tracking-[0.28em] text-white/56">Private access</p>
                      <h2 className="font-display mt-3 text-3xl text-white">Curated listings before the market sees them</h2>
                    </div>
                    <CrestMark inverse />
                  </div>

                  <div className="mt-6 overflow-hidden rounded-[26px] border border-white/12">
                    <img
                      src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80"
                      alt="Interior of luxury residence"
                      className="h-56 w-full object-cover"
                      loading="eager"
                    />
                  </div>

                  <div className="mt-6 grid grid-cols-3 gap-3">
                    {[
                      { value: "4.9/5", label: "Client rating" },
                      { value: "92%", label: "Referral-led" },
                      { value: "24h", label: "Private response" },
                    ].map((item) => (
                      <div key={item.label} className="rounded-[22px] border border-white/10 bg-white/6 p-4">
                        <div className="text-xl font-semibold text-white">{item.value}</div>
                        <div className="mt-2 text-xs uppercase tracking-[0.22em] text-white/52">{item.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative z-10 -mt-14 pb-10 sm:-mt-20 sm:pb-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-4 lg:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <article key={stat.label} className="surface-card rounded-[28px] p-6" data-reveal>
                    <div className="flex items-center justify-between gap-4">
                      <div className="icon-chip">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-xs uppercase tracking-[0.28em] text-[var(--color-muted)]">Trusted</span>
                    </div>
                    <div className="mt-6 text-3xl font-semibold text-[var(--color-heading)]">{stat.value}</div>
                    <h3 className="mt-2 text-lg font-semibold text-[var(--color-heading)]">{stat.label}</h3>
                    <p className="mt-3 text-sm leading-6 text-[var(--color-body)]">{stat.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="about" className="section-divider border-t border-[rgba(217,212,200,0.68)] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
              <div>
                <SectionHeading
                  eyebrow="The Native Standard"
                  title="A refined real estate experience built on clarity, trust, and quiet confidence."
                  description="Shine Native combines editorial presentation, strategic valuation, and white-glove guidance for buyers, sellers, and investors who expect more than a transaction."
                />
                <div className="mt-8 rounded-[30px] border border-[rgba(217,212,200,0.8)] bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.06)]" data-reveal>
                  <BrandLogo withTagline />
                  <p className="mt-6 text-base leading-7 text-[var(--color-body)]">
                    We believe premium property decisions deserve calm intelligence, precise market framing, and a partner who values detail as much as outcome.
                  </p>
                  <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {[
                      { value: "32", label: "Global districts" },
                      { value: "$900M+", label: "Sales volume" },
                      { value: "24/7", label: "Client support" },
                    ].map((item) => (
                      <div key={item.label} className="rounded-[22px] bg-[rgba(248,246,241,0.85)] p-4">
                        <div className="text-lg font-semibold text-[var(--color-heading)]">{item.value}</div>
                        <div className="mt-1 text-sm text-[var(--color-muted)]">{item.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <article id="buy" className="surface-card rounded-[30px] p-7" data-reveal>
                  <div className="icon-chip">
                    <HomeIcon className="h-5 w-5" />
                  </div>
                  <p className="section-kicker mt-6">Buy with certainty</p>
                  <h3 className="font-display mt-3 text-3xl text-[var(--color-heading)]">Buyer Concierge</h3>
                  <p className="mt-4 text-base leading-7 text-[var(--color-body)]">
                    Curated shortlists, private previews, neighborhood intelligence, and financial alignment designed around your lifestyle goals.
                  </p>
                  <ul className="mt-6 space-y-3 text-sm text-[var(--color-body)]">
                    {[
                      "Off-market and early-access opportunities",
                      "Tailored viewing plans and remote buying support",
                      "Investment-grade guidance with long-term perspective",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--color-gold)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>

                <article id="sell" className="surface-card rounded-[30px] p-7" data-reveal>
                  <div className="icon-chip">
                    <SparkleIcon className="h-5 w-5" />
                  </div>
                  <p className="section-kicker mt-6">Sell with confidence</p>
                  <h3 className="font-display mt-3 text-3xl text-[var(--color-heading)]">Seller Strategy</h3>
                  <p className="mt-4 text-base leading-7 text-[var(--color-body)]">
                    Position your property with premium storytelling, buyer-qualified outreach, and a pricing narrative designed to preserve value.
                  </p>
                  <ul className="mt-6 space-y-3 text-sm text-[var(--color-body)]">
                    {[
                      "Elegant campaign creative and listing presentation",
                      "Qualified buyer engagement and negotiation handling",
                      "Transparent reporting from launch through closing",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--color-gold)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>

                <article className="overflow-hidden rounded-[30px] border border-[rgba(217,212,200,0.75)] bg-white shadow-[0_18px_50px_rgba(15,23,42,0.06)] sm:col-span-2" data-reveal>
                  <div className="grid gap-0 md:grid-cols-[1.05fr_0.95fr]">
                    <div className="p-7 md:p-8">
                      <p className="section-kicker">Why clients stay with us</p>
                      <h3 className="font-display mt-3 text-3xl text-[var(--color-heading)]">A premium process that feels composed from first call to final signature.</h3>
                      <p className="mt-4 max-w-xl text-base leading-7 text-[var(--color-body)]">
                        Every step is structured to reduce noise, protect time, and keep decisions anchored in clarity. That is the Shine Native promise.
                      </p>
                      <button type="button" onClick={() => scrollToSection("contact")} className="btn-secondary mt-6">
                        Start the conversation
                      </button>
                    </div>
                    <img
                      src="https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80"
                      alt="Elegant modern residence"
                      className="h-full min-h-[280px] w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section id="properties" className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                eyebrow="Featured Properties"
                title="Signature listings selected for design, location, and long-term value."
                description="Explore a curated portfolio of premium residences shaped for modern living and confident investment."
              />
              <div data-reveal>
                <button type="button" onClick={() => scrollToSection("contact")} className="btn-secondary">
                  View All Properties
                </button>
              </div>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {featuredProperties.map((property) => (
                <article
                  key={property.id}
                  className="group flex h-full flex-col overflow-hidden rounded-[30px] border border-[rgba(217,212,200,0.78)] bg-white shadow-[0_22px_55px_rgba(15,23,42,0.08)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_68px_rgba(15,23,42,0.14)]"
                  data-reveal
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={property.image}
                      alt={property.title}
                      className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute left-5 top-5 rounded-full bg-white/92 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-heading)] shadow-sm">
                      {property.tag}
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleFavorite(property.id)}
                      aria-label={`Save ${property.title}`}
                      aria-pressed={favoriteIds.includes(property.id)}
                      className={`absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-md transition-colors ${
                        favoriteIds.includes(property.id)
                          ? "border-[rgba(212,167,60,0.48)] bg-[rgba(212,167,60,0.18)] text-[var(--color-gold)]"
                          : "border-white/18 bg-white/12 text-white"
                      }`}
                    >
                      <HeartIcon className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="text-2xl font-semibold text-[var(--color-heading)]">{property.price}</div>
                        <h3 className="mt-2 text-xl font-semibold text-[var(--color-heading)]">{property.title}</h3>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-2 text-sm text-[var(--color-muted)]">
                      <MapPinIcon className="h-4 w-4 text-[var(--color-blue)]" />
                      {property.location}
                    </div>
                    <div className="mt-6 grid grid-cols-3 gap-3 text-sm text-[var(--color-body)]">
                      <div className="rounded-2xl bg-[rgba(248,246,241,0.92)] px-3 py-3 text-center">
                        <BedIcon className="mx-auto h-4 w-4 text-[var(--color-navy)]" />
                        <div className="mt-2 font-medium text-[var(--color-heading)]">{property.beds}</div>
                        <div className="mt-1 text-xs text-[var(--color-muted)]">Beds</div>
                      </div>
                      <div className="rounded-2xl bg-[rgba(248,246,241,0.92)] px-3 py-3 text-center">
                        <BathIcon className="mx-auto h-4 w-4 text-[var(--color-navy)]" />
                        <div className="mt-2 font-medium text-[var(--color-heading)]">{property.baths}</div>
                        <div className="mt-1 text-xs text-[var(--color-muted)]">Baths</div>
                      </div>
                      <div className="rounded-2xl bg-[rgba(248,246,241,0.92)] px-3 py-3 text-center">
                        <RulerIcon className="mx-auto h-4 w-4 text-[var(--color-navy)]" />
                        <div className="mt-2 font-medium text-[var(--color-heading)]">{property.area}</div>
                        <div className="mt-1 text-xs text-[var(--color-muted)]">Area</div>
                      </div>
                    </div>
                    <button type="button" onClick={() => scrollToSection("contact")} className="btn-primary mt-6 w-full justify-center">
                      View Property
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-divider py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Property Categories"
              title="Distinct collections tailored to every luxury living vision."
              description="From contemporary apartments to beachfront retreats, discover categories designed around how you live, invest, and grow."
              align="center"
            />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <article key={category.title} className="surface-card rounded-[28px] p-6 text-center" data-reveal>
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[rgba(212,167,60,0.12)] text-[var(--color-navy)]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-6 text-xl font-semibold text-[var(--color-heading)]">{category.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-[var(--color-body)]">{category.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden py-20 sm:py-24">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#112031_0%,#1b2d40_55%,#101826_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(22,130,212,0.14),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(212,167,60,0.18),transparent_32%)]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <SectionHeading
                eyebrow="Why Choose Us"
                title="Premium representation backed by discipline, discretion, and detail."
                description="Shine Native is built for clients who want a polished experience without noise. We focus on truth, timing, and execution that protects value."
                light
              />
              <div className="grid gap-5 sm:grid-cols-2">
                {whyChooseUs.map((item) => {
                  const Icon = item.icon;
                  return (
                    <article key={item.title} className="rounded-[28px] border border-white/12 bg-white/8 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.16)] backdrop-blur-sm" data-reveal>
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(212,167,60,0.14)] text-[var(--color-gold)]">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="mt-6 text-xl font-semibold text-white">{item.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-white/72">{item.description}</p>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section id="agents" className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                eyebrow="Meet Our Agents"
                title="A trusted team of advisors with a premium understanding of place, value, and timing."
                description="Every Shine Native advisor is selected for market intelligence, client discretion, and an unwavering standard of service."
              />
              <div data-reveal>
                <button type="button" onClick={() => scrollToSection("contact")} className="btn-secondary">
                  Connect With an Agent
                </button>
              </div>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {agents.map((agent) => (
                <article key={agent.name} className="surface-card overflow-hidden rounded-[30px] p-4" data-reveal>
                  <div className="overflow-hidden rounded-[24px]">
                    <img
                      src={agent.image}
                      alt={agent.name}
                      className="h-72 w-full object-cover transition-transform duration-700 hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="px-2 pb-3 pt-6">
                    <h3 className="text-2xl font-semibold text-[var(--color-heading)]">{agent.name}</h3>
                    <p className="mt-2 text-sm uppercase tracking-[0.2em] text-[var(--color-muted)]">{agent.role}</p>
                    <div className="mt-4 rounded-2xl bg-[rgba(248,246,241,0.88)] px-4 py-3 text-sm text-[var(--color-body)]">
                      <span className="font-semibold text-[var(--color-heading)]">{agent.closed}</span> in premium markets
                    </div>
                    <div className="mt-5 flex items-center gap-3">
                      {[PhoneIcon, MailIcon, LinkedinIcon].map((Icon, index) => (
                        <button
                          key={index}
                          type="button"
                          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(217,212,200,0.9)] text-[var(--color-heading)] transition-colors hover:border-[rgba(212,167,60,0.5)] hover:text-[var(--color-gold)]"
                          aria-label="Agent contact method"
                        >
                          <Icon className="h-4 w-4" />
                        </button>
                      ))}
                    </div>
                    <button type="button" onClick={() => scrollToSection("contact")} className="btn-primary mt-6 w-full justify-center">
                      View Profile
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-divider py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
              <div>
                <SectionHeading
                  eyebrow="Client Testimonials"
                  title="What clients say after working with Shine Native."
                  description="Our reputation is built on clear guidance, premium execution, and outcomes that continue to feel right long after the move."
                />
                <div className="mt-8 flex items-center gap-3" data-reveal>
                  <button
                    type="button"
                    onClick={() =>
                      setTestimonialIndex((current) =>
                        current === 0 ? testimonials.length - 1 : current - 1
                      )
                    }
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(217,212,200,0.95)] bg-white text-[var(--color-heading)] transition-colors hover:border-[rgba(212,167,60,0.5)] hover:text-[var(--color-gold)]"
                    aria-label="Previous testimonial"
                  >
                    <ArrowLeftIcon className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setTestimonialIndex((current) => (current + 1) % testimonials.length)}
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(217,212,200,0.95)] bg-white text-[var(--color-heading)] transition-colors hover:border-[rgba(212,167,60,0.5)] hover:text-[var(--color-gold)]"
                    aria-label="Next testimonial"
                  >
                    <ArrowRightIcon className="h-5 w-5" />
                  </button>
                  <div className="ml-3 text-sm uppercase tracking-[0.26em] text-[var(--color-muted)]">
                    0{testimonialIndex + 1} / 0{testimonials.length}
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-[34px] border border-[rgba(217,212,200,0.78)] bg-white shadow-[0_22px_60px_rgba(15,23,42,0.08)]" data-reveal>
                <div
                  className="flex transition-transform duration-700 ease-out"
                  style={{ transform: `translateX(-${testimonialIndex * 100}%)` }}
                >
                  {testimonials.map((testimonial) => (
                    <article key={testimonial.name} className="min-w-full p-6 sm:p-8 lg:p-10">
                      <div className="grid gap-8 md:grid-cols-[240px_minmax(0,1fr)] md:items-center">
                        <div className="overflow-hidden rounded-[28px] bg-[rgba(248,246,241,0.95)]">
                          <img
                            src={testimonial.image}
                            alt={testimonial.name}
                            className="h-full min-h-[280px] w-full object-cover"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 text-[var(--color-gold)]">
                            {Array.from({ length: 5 }).map((_, index) => (
                              <StarIcon key={index} className="h-4 w-4" />
                            ))}
                          </div>
                          <p className="font-display mt-6 text-3xl leading-tight text-[var(--color-heading)] sm:text-4xl">
                            “{testimonial.review}”
                          </p>
                          <div className="mt-8 flex items-center gap-4">
                            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[rgba(31,45,61,0.06)] text-lg font-semibold text-[var(--color-heading)]">
                              {testimonial.name
                                .split(" ")
                                .map((part) => part[0])
                                .join("")
                                .slice(0, 2)}
                            </div>
                            <div>
                              <div className="text-lg font-semibold text-[var(--color-heading)]">{testimonial.name}</div>
                              <div className="mt-1 text-sm text-[var(--color-muted)]">{testimonial.detail}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
                <div className="flex justify-center gap-2 border-t border-[rgba(217,212,200,0.72)] px-6 py-5">
                  {testimonials.map((testimonial, index) => (
                    <button
                      key={testimonial.name}
                      type="button"
                      onClick={() => setTestimonialIndex(index)}
                      aria-label={`Go to testimonial ${index + 1}`}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        testimonialIndex === index ? "w-9 bg-[var(--color-gold)]" : "w-2.5 bg-[rgba(31,45,61,0.14)]"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[36px] border border-[rgba(217,212,200,0.35)] bg-[var(--color-navy)]">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=80"
              alt="Luxury residence with landscaped exterior"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(17,24,39,0.88)_0%,rgba(17,24,39,0.72)_48%,rgba(17,24,39,0.62)_100%)]" />
            <div className="relative px-6 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
              <div className="max-w-3xl" data-reveal>
                <p className="section-kicker text-[rgba(240,227,186,0.88)] before:bg-[var(--color-gold)]">Private Consultation</p>
                <h2 className="font-display mt-4 text-4xl leading-tight text-white sm:text-5xl">
                  Ready to Find Your Dream Property?
                </h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-white/74">
                  Let our expert team guide you to the best real estate opportunities tailored to your vision and budget.
                </p>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <button type="button" onClick={() => scrollToSection("properties")} className="btn-gold">
                    Browse Listings
                  </button>
                  <button type="button" onClick={() => scrollToSection("contact")} className="btn-outline-light">
                    Contact Us
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="border-t border-[rgba(217,212,200,0.72)] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr]">
              <div className="surface-card rounded-[34px] p-7 sm:p-8" data-reveal>
                <SectionHeading
                  eyebrow="Contact Us"
                  title="Let’s shape your next property decision with clarity."
                  description="Whether you are buying, selling, or investing, our advisors are ready to guide your next move with calm precision."
                />
                <div className="mt-8 space-y-4">
                  {[
                    {
                      icon: MapPinIcon,
                      title: "Office Address",
                      text: "Suite 1804, Marina Gate, Palm Boulevard, Dubai, UAE",
                    },
                    {
                      icon: PhoneIcon,
                      title: "Phone",
                      text: "+971 (555) 234-890",
                    },
                    {
                      icon: MailIcon,
                      title: "Email",
                      text: "hello@shinenative.com",
                    },
                    {
                      icon: ClockIcon,
                      title: "Working Hours",
                      text: "Mon - Sat · 9:00 AM - 7:00 PM",
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="flex items-start gap-4 rounded-[24px] bg-[rgba(248,246,241,0.85)] p-4">
                        <div className="icon-chip mt-1">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-muted)]">{item.title}</h3>
                          <p className="mt-2 text-base leading-7 text-[var(--color-heading)]">{item.text}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-8 flex items-center gap-3">
                  {contactSocials.map((Icon, index) => (
                    <button
                      key={index}
                      type="button"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(217,212,200,0.95)] text-[var(--color-heading)] transition-colors hover:border-[rgba(212,167,60,0.55)] hover:text-[var(--color-gold)]"
                      aria-label="Social media link"
                    >
                      <Icon className="h-4 w-4" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="surface-card rounded-[34px] p-7 sm:p-8" data-reveal>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="section-kicker">Send a message</p>
                    <h3 className="font-display mt-3 text-3xl text-[var(--color-heading)]">Schedule your private consultation</h3>
                  </div>
                  <CrestMark />
                </div>
                <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--color-body)]">
                  Tell us what matters most to you and a senior advisor will respond with tailored next steps.
                </p>

                {contactSent ? (
                  <div className="mt-6 rounded-[22px] border border-[rgba(212,167,60,0.35)] bg-[rgba(212,167,60,0.08)] px-4 py-4 text-sm text-[var(--color-heading)]">
                    Thank you. Your message has been received and a Shine Native advisor will be in touch shortly.
                  </div>
                ) : null}

                <form onSubmit={handleContactSubmit} className="mt-8 grid gap-4 sm:grid-cols-2">
                  <label className="input-shell sm:col-span-1">
                    <span className="input-label">Full Name</span>
                    <input
                      type="text"
                      required
                      value={contactForm.fullName}
                      onChange={(event) =>
                        setContactForm((current) => ({ ...current, fullName: event.target.value }))
                      }
                      className="input-field"
                      placeholder="Your full name"
                    />
                  </label>
                  <label className="input-shell sm:col-span-1">
                    <span className="input-label">Email Address</span>
                    <input
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={(event) =>
                        setContactForm((current) => ({ ...current, email: event.target.value }))
                      }
                      className="input-field"
                      placeholder="name@example.com"
                    />
                  </label>
                  <label className="input-shell sm:col-span-1">
                    <span className="input-label">Phone Number</span>
                    <input
                      type="tel"
                      required
                      value={contactForm.phone}
                      onChange={(event) =>
                        setContactForm((current) => ({ ...current, phone: event.target.value }))
                      }
                      className="input-field"
                      placeholder="+971 555 000 000"
                    />
                  </label>
                  <label className="input-shell sm:col-span-1">
                    <span className="input-label">Property Interest</span>
                    <div className="relative">
                      <select
                        value={contactForm.propertyInterest}
                        onChange={(event) =>
                          setContactForm((current) => ({ ...current, propertyInterest: event.target.value }))
                        }
                        className="input-field select-field"
                      >
                        <option>Luxury Villa</option>
                        <option>Modern Apartment</option>
                        <option>Commercial Space</option>
                        <option>Beach House</option>
                        <option>Smart Home</option>
                      </select>
                      <ChevronRightIcon className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 rotate-90 text-[var(--color-muted)]" />
                    </div>
                  </label>
                  <label className="input-shell sm:col-span-2">
                    <span className="input-label">Message</span>
                    <textarea
                      required
                      rows={5}
                      value={contactForm.message}
                      onChange={(event) =>
                        setContactForm((current) => ({ ...current, message: event.target.value }))
                      }
                      className="input-field min-h-[150px] resize-y"
                      placeholder="Tell us about your ideal property, timeline, or sale goals."
                    />
                  </label>
                  <div className="sm:col-span-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm leading-6 text-[var(--color-muted)]">
                      We reply with discretion, clarity, and personalized guidance.
                    </p>
                    <button type="submit" className="btn-primary">
                      Send Message
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer-background border-t border-white/10 text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.15fr_1.85fr]">
            <div>
              <BrandLogo inverse withTagline />
              <p className="mt-6 max-w-md text-sm leading-7 text-white/68">
                Premium real estate advisory for buyers, sellers, and investors seeking elegant presentation, strategic insight, and clarity that stays with them.
              </p>
              <div className="mt-6 flex items-center gap-3">
                {[InstagramIcon, LinkedinIcon, FacebookIcon].map((Icon, index) => (
                  <button
                    key={index}
                    type="button"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white/84 transition-colors hover:border-[rgba(212,167,60,0.45)] hover:text-[var(--color-gold)]"
                    aria-label="Footer social link"
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {footerColumns.map((column) => (
                <div key={column.title}>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-white/44">{column.title}</h3>
                  <ul className="mt-5 space-y-3">
                    {column.links.map((link) => (
                      <li key={link}>
                        <button
                          type="button"
                          onClick={() => scrollToSection(link.toLowerCase().includes("buy") ? "buy" : link.toLowerCase().includes("sell") ? "sell" : link.toLowerCase().includes("about") ? "about" : link.toLowerCase().includes("contact") ? "contact" : "home")}
                          className="text-sm text-white/66 transition-colors hover:text-[var(--color-gold)]"
                        >
                          {link}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/50 md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} Shine Native. All rights reserved.</p>
            <p>Clarity That Stays With You</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
