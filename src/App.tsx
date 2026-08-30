







import  { useState, useEffect, useRef, useContext, createContext } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ═══════════════════════════════════════════════════════════════════════════
   NIRMAAN GROUP — India Construction Website (v2)
   ✦ FIX: fully responsive Navbar on EVERY route — slide-in mobile drawer,
     active-link mapping for detail routes (/projects/:id, /insights/:slug),
     scroll-lock, auto-close on navigation, contact info inside the drawer.
   Routes: / /about /services /projects /projects/:id /materials /insights
           /insights/:slug /contact
   ═══════════════════════════════════════════════════════════════════════════ */

/* --------------------------------- IMAGES -------------------------------- */
const IMG_HERO = "https://image.qwenlm.ai/public_source/c8ee9453-e342-4415-9472-26544c667879/1185850f7-86da-4622-bcda-0a075864ed4e.png";
const IMG_ABOUT = "https://image.qwenlm.ai/public_source/c8ee9453-e342-4415-9472-26544c667879/1331b7e45-386f-4418-8fb4-15b52e9b6c4d.png";
const IMG_SVC_PRECON = "https://image.qwenlm.ai/public_source/c8ee9453-e342-4415-9472-26544c667879/1adfd8524-8473-47a2-ba9d-f5f18220aa8b.png";
const IMG_SVC_RENO = "https://image.qwenlm.ai/public_source/c8ee9453-e342-4415-9472-26544c667879/1e1d25826-4c45-4e73-b9f0-c57c1b38293d.png";
const IMG_SVC_GROUND = "https://image.qwenlm.ai/public_source/c8ee9453-e342-4415-9472-26544c667879/172c69ee2-92b5-4236-9914-7d722b89feea.png";
const IMG_PROJ_MUMBAI = "https://image.qwenlm.ai/public_source/c8ee9453-e342-4415-9472-26544c667879/108dc47b4-2faa-4e9e-b95a-9d0d18979b7c.png";
const IMG_PROJ_BENGALURU = "https://image.qwenlm.ai/public_source/c8ee9453-e342-4415-9472-26544c667879/11b6ea822-865d-4c65-a069-62b5c5ee72ed.png";
const IMG_PROJ_DELHI = "https://image.qwenlm.ai/public_source/c8ee9453-e342-4415-9472-26544c667879/1d59d5a2f-16cd-40ee-aaa6-d047076d5051.png";
const IMG_PROJ_PUNE = "https://image.qwenlm.ai/public_source/c8ee9453-e342-4415-9472-26544c667879/1a1a26835-5a15-4421-92c5-275c91a3def4.png";
const IMG_PROJ_HYD = "https://image.qwenlm.ai/public_source/c8ee9453-e342-4415-9472-26544c667879/1445f7fcb-2943-4bb5-a601-ccb691101d09.png";
const IMG_PROJ_CHENNAI = "https://image.qwenlm.ai/public_source/c8ee9453-e342-4415-9472-26544c667879/15e37cf8a-3b13-4f4f-b48c-0bca033d7a38.png";
const IMG_BLOG_COST = "https://image.qwenlm.ai/public_source/c8ee9453-e342-4415-9472-26544c667879/16393eddd-db6e-4965-94d1-bd132e5446ba.png";
const IMG_BLOG_VASTU = "https://image.qwenlm.ai/public_source/c8ee9453-e342-4415-9472-26544c667879/1c5e74b10-bb05-4ba8-a21f-077f0acaa349.png";
const IMG_BLOG_RERA = "https://image.qwenlm.ai/public_source/c8ee9453-e342-4415-9472-26544c667879/17722f68b-5094-4735-a92d-8ab432da1496.png";
const IMG_BLOG_MONSOON = "https://image.qwenlm.ai/public_source/c8ee9453-e342-4415-9472-26544c667879/1b03dd8f3-cd95-41e6-b5b5-a70fd967776a.png";
const IMG_CTA = "https://image.qwenlm.ai/public_source/c8ee9453-e342-4415-9472-26544c667879/15e587277-477a-49cb-9c63-eab8e4490e51.png";
const IMG_MAP = "https://image.qwenlm.ai/public_source/c8ee9453-e342-4415-9472-26544c667879/1b3475b59-624b-4970-8263-c49012b6b620.png";

/* ---------------------------------- DATA ---------------------------------- */
const NAV_LINKS = [
  { to: "home", label: "Home" },
  { to: "services", label: "Services" },
  { to: "projects", label: "Projects" },
  { to: "materials", label: "Materials" },
  { to: "insights", label: "Insights" },
  { to: "about", label: "About" },
  { to: "contact", label: "Contact" },
];
/* detail-route → parent-route, so the navbar highlight works on /projects/:id & /insights/:slug */
const ACTIVE_MAP = { project: "projects", insight: "insights" };

const TRUST_BADGES = ["Licensed & Insured", "RERA Registered", "Safety at Every Stage", "Transparent Project Management", "ISO 9001:2015 Certified", "On-Time Handover", "5-Year Structural Warranty"];
const STATS = [
  { value: 260, suffix: "+", label: "Projects Completed" },
  { value: 95, suffix: "%", label: "Client Satisfaction" },
  { value: 480, suffix: "+", label: "Satisfied Clients" },
  { value: 350, suffix: "+", label: "Skilled Professionals" },
];
const SERVICES = [
  { id: "precon", name: "Preconstruction & Planning", img: IMG_SVC_PRECON, badge: "Budget Status · Locked Early", short: "Feasibility studies, cost estimation, drawings and approvals — before a single brick is laid.", points: ["Detailed cost & BOQ estimation", "Architectural + structural drawings", "Municipal & RERA approvals", "Soil testing and site surveys"] },
  { id: "ground-up", name: "Ground-Up Construction", img: IMG_SVC_GROUND, badge: "Quality Score · 98/100", short: "Full-scale construction of residences, towers and facilities from foundation to handover.", points: ["RCC & steel structural works", "Owned machinery & trained crews", "3-stage quality audits", "Weekly photo + video reports"] },
  { id: "renovation", name: "Renovation & Remodeling", img: IMG_SVC_RENO, badge: "Timeline Insight · On Schedule", short: "Transforming occupied homes, offices and retail spaces with minimal disruption.", points: ["Structural safety assessment", "Interior + MEP upgrades", "Dust & noise control protocols", "Fast-track 4–12 week schedules"] },
  { id: "commercial", name: "Commercial Construction", img: IMG_PROJ_BENGALURU, badge: "Sector · Offices & Retail", short: "Offices, malls and campuses built to international standards with Indian pragmatism.", points: ["Design-build delivery", "Green building (IGBC) compliance", "Tenant-fitout coordination", "Post-handover AMC support"] },
  { id: "pm", name: "Project Management", img: IMG_ABOUT, badge: "Service · PMC", short: "We manage your contractor, budget and timeline so you don't have to chase anyone.", points: ["Vendor & contract management", "Micro-scheduling with penalties", "Drone-tracked progress reports", "Transparent billing audits"] },
];
const PROJECTS = [
  { id: "one-tower-mumbai", name: "One Tower", category: "Commercial", location: "Lower Parel, Mumbai", duration: "28 months", budget: "₹85 Cr", area: "4.2 Lakh sq.ft", year: "2024", img: IMG_PROJ_MUMBAI, blurb: "A 38-storey Grade-A glass office tower with smart BMS, delivered 6 weeks ahead of schedule.", quote: { text: "Nirmaan's transparency on billing and pace of execution is unmatched in Mumbai.", name: "Kunal Shah", role: "Director, Shah Holdings" } },
  { id: "nexus-tech-park", name: "Nexus Tech Park", category: "Commercial", location: "Whitefield, Bengaluru", duration: "24 months", budget: "₹62 Cr", area: "3.6 Lakh sq.ft", year: "2023", img: IMG_PROJ_BENGALURU, blurb: "IGBC Gold-rated campus with solar roofs, terracotta facades and a landscaped central plaza.", quote: { text: "The campus cleared green certification in the first attempt. Superb detailing.", name: "Meera Iyer", role: "VP Infra, Nexus Corp" } },
  { id: "lotus-residency", name: "Lotus Residency", category: "Residential", location: "Golf Course Rd, Delhi NCR", duration: "20 months", budget: "₹38 Cr", area: "2.8 Lakh sq.ft", year: "2023", img: IMG_PROJ_DELHI, blurb: "212 premium apartments with double-height balconies and VRV cooling, RERA-compliant.", quote: { text: "Possession on the promised date, with zero snags. Rare in this market.", name: "Rohit Malhotra", role: "Buyer & Investor" } },
  { id: "krishna-greens-villas", name: "Krishna Greens Villas", category: "Residential", location: "Baner, Pune", duration: "14 months", budget: "₹22 Cr", area: "18 villas · 6 acres", year: "2022", img: IMG_PROJ_PUNE, blurb: "Tropical courtyard villas with rain-water harvesting and vastu-aligned planning.", quote: { text: "They respected every vastu requirement without compromising modern design.", name: "Sneha Kulkarni", role: "Homeowner" } },
  { id: "deccan-fab-unit", name: "Deccan Fab Unit", category: "Industrial", location: "HITEC Zone, Hyderabad", duration: "18 months", budget: "₹54 Cr", area: "5 Lakh sq.ft", year: "2022", img: IMG_PROJ_HYD, blurb: "Precision-manufacturing facility with PEB structure, clean rooms and 24×7 substation.", quote: { text: "Zero lost-time incidents across 4.6 million man-hours. Outstanding safety culture.", name: "S. Raghavan", role: "COO, Deccan Fab" } },
  { id: "marina-bay-mall", name: "Marina Bay Mall", category: "Commercial", location: "OMR, Chennai", duration: "26 months", budget: "₹70 Cr", area: "3.9 Lakh sq.ft", year: "2021", img: IMG_PROJ_CHENNAI, blurb: "Five-level retail destination with illuminated stone facade and 1,400-car parking.", quote: { text: "Footfall crossed projections within 6 months of opening. The build quality shows.", name: "Anand Krishnan", role: "CEO, Marina Retail" } },
];
const LIVE_PROJECTS = [
  { name: "Skyline 42", city: "Worli, Mumbai", progress: 72, img: IMG_PROJ_MUMBAI, quote: "Structure topped out; facade glazing in full swing.", client: "Skyline Dev." },
  { name: "Orbit Business Hub", city: "Bellandur, Bengaluru", progress: 45, img: IMG_PROJ_BENGALURU, quote: "Core walls at level 18, ahead of the micro-schedule.", client: "Orbit Parks" },
  { name: "Palm Meadows Ph. 2", city: "Hinjewadi, Pune", progress: 88, img: IMG_PROJ_PUNE, quote: "Finishing stage — handover expected this Diwali.", client: "Palm Meadows" },
  { name: "Godavari Logistics Park", city: "Medchal, Hyderabad", progress: 34, img: IMG_PROJ_HYD, quote: "PEB erection started; foundations 100% complete.", client: "Godavari Log." },
];
const MATERIAL_CATS = ["Structural", "Finishing", "Tools & Equipment", "Safety Essentials"];
const MATERIALS = {
  Structural: [
    { icon: "🔩", name: "TMT Steel Bars (Fe 550D)", price: "₹52,400", unit: "/ tonne", note: "ISI-marked, seismic-grade" },
    { icon: "🧱", name: "Ready-Mix Concrete M25", price: "₹3,850", unit: "/ m³", note: "RMC plant verified" },
    { icon: "🟥", name: "Red Clay Bricks (Class A)", price: "₹7.8", unit: "/ pc", note: "Kiln-first quality" },
    { icon: "⬜", name: "AAC Blocks 6\"", price: "₹3,250", unit: "/ m³", note: "Lightweight, thermal" },
  ],
  Finishing: [
    { icon: "🔲", name: "Vitrified Tiles 800×800", price: "₹68", unit: "/ sq.ft", note: "Nano-finish, anti-skid" },
    { icon: "🎨", name: "Premium Emulsion Paint", price: "₹2,650", unit: "/ 20L", note: "Low-VOC, 7-yr warranty" },
    { icon: "🪵", name: "Engineered Wood Flooring", price: "₹240", unit: "/ sq.ft", note: "Moisture-sealed" },
    { icon: "💡", name: "Gypsum False Ceiling", price: "₹92", unit: "/ sq.ft", note: "With cove lighting" },
  ],
  "Tools & Equipment": [
    { icon: "🌀", name: "Concrete Mixer (10/7)", price: "₹1,800", unit: "/ day", note: "With operator option" },
    { icon: "🪜", name: "Cuplock Scaffolding", price: "₹120", unit: "/ sq.m / mo", note: "Certified fittings" },
    { icon: "📐", name: "Laser Level Kit", price: "₹950", unit: "/ week", note: "±1.5mm accuracy" },
    { icon: "🛠️", name: "Power Trowel Machine", price: "₹1,400", unit: "/ day", note: "Dual-blade" },
  ],
  "Safety Essentials": [
    { icon: "⛑️", name: "Safety Helmets (ISI)", price: "₹260", unit: "/ pc", note: "Ratchet-fit" },
    { icon: "🦺", name: "High-Vis Jackets", price: "₹310", unit: "/ pc", note: "Reflective tape" },
    { icon: "🪢", name: "Full-Body Harness", price: "₹1,850", unit: "/ set", note: "Twin lanyard" },
    { icon: "🕸️", name: "Safety Net (HDPE)", price: "₹58", unit: "/ sq.m", note: "UV-stabilised" },
  ],
};
const TESTIMONIALS = [
  { rating: 5, quote: "From bhumi-pujan to griha-pravesh, every milestone was on the shared dashboard. Our villa cost exactly what the estimate said — not a rupee more.", name: "Sneha & Aditya Kulkarni", city: "Pune", initials: "SK" },
  { rating: 5, quote: "We renovated our running clinic in 9 weeks with zero disruption to patients. Their dust-control and night-work planning was brilliant.", name: "Dr. Farhan Qureshi", city: "Hyderabad", initials: "FQ" },
  { rating: 5, quote: "As an NRI investor I managed my Delhi apartment purchase entirely over video calls. Drone reports, digital approvals, on-time possession.", name: "Prakash Nair", city: "Dubai / Delhi NCR", initials: "PN" },
  { rating: 4, quote: "Their PMC team caught a billing inflation in our mall fit-out that saved us ₹1.2 Cr. Worth every paisa of the fee.", name: "Anand Krishnan", city: "Chennai", initials: "AK" },
];
const FAQS = [
  { q: "What types of projects do you take up?", a: "We handle residential (bungalows, villas, apartment towers), commercial (offices, retail, malls) and industrial (warehouses, fabs) projects across India — from 2,000 sq.ft renovations to 5 Lakh sq.ft ground-up builds." },
  { q: "How do I get a cost estimate?", a: "Share your plot size or carpet area via the contact form or WhatsApp. Within 72 hours you get a free site visit, followed by a detailed BOQ-based estimate with per-sq.ft rates, material brands and a payment schedule — no hidden lump-sums." },
  { q: "Are you licensed and RERA registered?", a: "Yes. Nirmaan Group is a Class-A licensed contractor (Govt. of Maharashtra), RERA-registered agent & promoter (MahaRERA A51900012345), and ISO 9001:2015 / ISO 45001 certified. All documents are shared before signing." },
  { q: "What is a typical project timeline?", a: "Renovations: 4–12 weeks. Villas: 12–16 months. High-rises: 20–30 months. You receive a micro-schedule with penalty clauses for delays attributable to us — we've maintained a 95% on-time record since 2009." },
  { q: "Do you handle municipal permits and approvals?", a: "Completely. Sanction drawings, IOD/CC, fire NOC, environment clearance and RERA registrations are managed by our in-house liaison team — you never stand in a queue." },
  { q: "Can you renovate an occupied home or office?", a: "Yes — 40% of our renovation work happens in occupied spaces. We zone the work, seal dust with plastic curtains, use HEPA scrubbers and schedule noisy work in agreed windows." },
];
const INSIGHTS = [
  { slug: "construction-cost-mumbai-2026", tag: "Cost Guide", date: "Aug 12, 2026", img: IMG_BLOG_COST, title: "What Does It Really Cost to Build in Mumbai in 2026?", excerpt: "Per-sq.ft rates by segment — from ₹1,850 basic to ₹3,400 premium — and the five levers that move your budget the most.", body: ["Mumbai construction costs rose 6.8% YoY in 2026, driven by steel and labour. A standard RCC residential structure now averages ₹1,950/sq.ft, while premium finishes push totals past ₹3,400/sq.ft.", "The five biggest budget levers: structural system choice, facade glazing ratio, lift & MEP brands, flooring specification, and — most underestimated — approval consulting fees.", "Our advice: lock the BOQ before demolition. Clients who freeze specifications at the estimate stage saved an average of 11% versus those who changed minds mid-build."] },
  { slug: "vastu-compliant-modern-homes", tag: "Design", date: "Jul 28, 2026", img: IMG_BLOG_VASTU, title: "Vastu-Compliant Homes Without Sacrificing Modern Design", excerpt: "How our architects balance brahmasthan openness, kitchen placement and light wells with minimalist contemporary plans.", body: ["Vastu is not superstition to most Indian families — it is a requirement. The good news: 90% of Vastu principles align with good tropical architecture (east light, cross-ventilation, service zones west).", "We place kitchens in the south-east agni corner, masters in the south-west, and keep the brahmasthan column-free — then wrap it all in a modern courtyard plan.", "Result: homes that satisfy both the family pandit and the design magazine."] },
  { slug: "rera-explained-buyers-2026", tag: "Legal", date: "Jul 09, 2026", img: IMG_BLOG_RERA, title: "RERA Explained: 7 Checks Every Buyer Must Do in 2026", excerpt: "From escrow-account statements to quarterly progress disclosures — the 15-minute due diligence that protects crores.", body: ["Every promoter must disclose registrations, approvals and escrow usage on the state RERA portal. 70% of buyer money now sits in project escrow — but only if you verify.", "Check: (1) registration number matches the tower you book, (2) encumbrance certificate, (3) escrow bank statements, (4) approved layout vs sales brochure, (5) past project delivery record, (6) structural auditor name, (7) grievance history.", "Nirmaan publishes all seven for every project, unsolicited."] },
  { slug: "monsoon-construction-playbook", tag: "Site Ops", date: "Jun 21, 2026", img: IMG_BLOG_MONSOON, title: "The Monsoon Playbook: How We Keep Sites Moving June–September", excerpt: "Curing science, tarpaulin logistics, dewatering plans and the safety drills that give us zero monsoon lost-time incidents.", body: ["Indian projects lose 45–60 days a year to monsoon — unless planned. We pour with retarder-adjusted mixes, tent every fresh pour and pre-position dewatering pumps at basements.", "Steel yards get raised plinths and double tarpaulins; electrical panels move up one floor; crane anemometers auto-cut at 55 km/h winds.", "Monsoon is also the best curing season — our 28-day cube strengths average 8% higher in July batches."] },
];
const TEAM = [
  { name: "Ar. Vikram Deshmukh", role: "Founder & Chief Architect", initials: "VD" },
  { name: "Er. Kavita Raghavan", role: "Head of Structures", initials: "KR" },
  { name: "Suresh Pillai", role: "VP — Projects & Safety", initials: "SP" },
  { name: "Ananya Bose", role: "Head of Client Experience", initials: "AB" },
];
const TIMELINE = [
  { year: "2009", text: "Founded in Mumbai with a 4-person crew and one bungalow project in Chembur." },
  { year: "2014", text: "100th project delivered; opened Bengaluru & Pune offices." },
  { year: "2019", text: "ISO 9001 & 45001 certified; crossed ₹100 Cr annual order book." },
  { year: "2023", text: "250th project; launched drone-tracked client dashboards." },
  { year: "2026", text: "AI site-monitoring live on all 45 active sites across 12 Indian cities." },
];
const CITIES = ["Mumbai", "Delhi NCR", "Bengaluru", "Hyderabad", "Pune", "Chennai", "Ahmedabad", "Other"];
const BUDGET_RANGES = ["Under ₹25 Lakh", "₹25 Lakh – ₹1 Cr", "₹1 Cr – ₹5 Cr", "₹5 Cr – ₹25 Cr", "Above ₹25 Cr"];
const TIMELINES = ["Immediate", "1–3 months", "3–6 months", "Just exploring"];
const PROJECT_TYPES = ["Residential", "Commercial", "Renovation", "Industrial"];

/* --------------------------------- ROUTER --------------------------------- */
const RouterContext = createContext({ route: { name: "home" }, navigate: () => {} });
const useRouter = () => useContext(RouterContext);

function Go({ to, param, children, className = "", onClick }) {
  const { navigate } = useRouter();
  return (
    <a href="#" className={className} onClick={(evt) => { evt.preventDefault(); navigate(to, param); if (onClick) onClick(); }}>
      {children}
    </a>
  );
}

/* --------------------------------- HELPERS -------------------------------- */
function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 42 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-70px" }} transition={{ duration: 0.7, delay, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}
function useInViewOnce() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const obs = new IntersectionObserver((entries) => { if (entries[0].isIntersecting) { setInView(true); obs.disconnect(); } }, { threshold: 0.3 });
    obs.observe(node);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}
function CountStat({ value, suffix, label }) {
  const [ref, inView] = useInViewOnce();
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return undefined;
    let rafId = null;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / 1800, 1);
      setCount(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value]);
  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-4xl md:text-5xl text-grad">{count}{suffix}</div>
      <div className="mt-2 text-xs md:text-sm font-bold uppercase tracking-[0.18em] text-white/70">{label}</div>
    </div>
  );
}
function SectionHead({ eyebrow, title, gradWord, desc, center, light }) {
  const parts = title.split(gradWord);
  return (
    <Reveal className={`mb-12 ${center ? "text-center" : ""}`}>
      <span className={`text-xs font-extrabold tracking-[0.3em] uppercase ${light ? "text-[#FFB347]" : "text-[#FF6B1A]"}`}>{eyebrow}</span>
      <h2 className={`font-display text-3xl md:text-5xl leading-tight mt-3 ${light ? "text-white" : "text-[#1A1A1A]"}`}>
        {parts[0]}<span className="text-grad">{gradWord}</span>{parts[1] || ""}
      </h2>
      {desc && <p className={`mt-4 max-w-2xl leading-relaxed ${center ? "mx-auto" : ""} ${light ? "text-white/70" : "text-neutral-500"}`}>{desc}</p>}
    </Reveal>
  );
}
function Stars({ n }) {
  return (
    <div className="flex gap-1 text-[#FFB347]">
      {[0, 1, 2, 3, 4].map((idx) => (
        <svg key={idx} viewBox="0 0 24 24" fill="currentColor" className={`w-4 h-4 ${idx < n ? "" : "opacity-25"}`}><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.2l7.1-.6z" /></svg>
      ))}
    </div>
  );
}

/* ═══════════════════════════ RESPONSIVE NAVBAR ═══════════════════════════
   Works identically on every route:
   • desktop (lg+) inline links with active underline (detail routes mapped)
   • < lg: full-height slide-in drawer with staggered links, topbar info,
     socials & CTA — scroll-locked, auto-closes on navigation              */
function Navbar() {
  const { route } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const activeRoute = ACTIVE_MAP[route.name] || route.name;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* close drawer whenever the route changes (works on ALL routes) */
  useEffect(() => { setOpen(false); }, [route.name, route.param]);

  /* lock body scroll while drawer is open */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const drawerList = { show: { transition: { staggerChildren: 0.06, delayChildren: 0.12 } } };
  const drawerItem = {
    hidden: { opacity: 0, x: 36 },
    show: { opacity: 1, x: 0, transition: { duration: 0.45, ease: "easeOut" } },
  };

  return (
    <>
      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/92 backdrop-blur-xl shadow-lg shadow-[#0B2545]/10" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3">
          <Go to="home" className="flex items-center gap-2.5 shrink-0">
            <span className="w-10 h-10 rounded-xl grad-warm grid place-items-center font-display text-xl text-white shadow-lg shadow-[#FF6B1A]/30">N</span>
            <span className="leading-none">
              <span className="font-display text-lg text-[#0B2545] block tracking-wide">NIRMAAN</span>
              <span className="text-[9px] font-extrabold tracking-[0.4em] text-[#FF6B1A]">GROUP · INDIA</span>
            </span>
          </Go>

          {/* desktop links */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6">
            {NAV_LINKS.map((linkItem) => (
              <Go key={linkItem.to} to={linkItem.to} className={`group relative text-[12px] xl:text-[13px] font-bold uppercase tracking-wider transition-colors ${activeRoute === linkItem.to ? "text-[#FF6B1A]" : "text-[#1A1A1A] hover:text-[#FF6B1A]"}`}>
                {linkItem.label}
                <span className={`absolute -bottom-1.5 left-0 h-[2.5px] rounded-full grad-warm transition-all duration-300 ${activeRoute === linkItem.to ? "w-full" : "w-0 group-hover:w-full"}`} />
              </Go>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <Go to="contact" className="hidden md:inline-flex grad-btn text-white text-[11px] font-extrabold uppercase tracking-widest px-5 xl:px-7 py-3 rounded-full">
              Book a Consultation
            </Go>
            {/* hamburger — visible below lg on every route */}
            <button className="lg:hidden relative w-11 h-11 grid place-items-center rounded-xl border border-neutral-200 text-[#0B2545] hover:border-[#FF6B1A] transition-colors cursor-pointer" onClick={() => setOpen((v) => !v)} aria-label="Toggle navigation menu" aria-expanded={open}>
              <span className="relative w-5 h-4 block">
                <motion.span className="absolute left-0 top-0 h-[2.5px] w-full rounded bg-current" animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }} />
                <motion.span className="absolute left-0 top-[7px] h-[2.5px] w-full rounded bg-current" animate={open ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }} />
                <motion.span className="absolute left-0 top-[14px] h-[2.5px] w-full rounded bg-current" animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* mobile / tablet drawer — rendered at root level so it overlays any route */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div key="backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[70] bg-[#0B2545]/60 backdrop-blur-sm lg:hidden" onClick={() => setOpen(false)} />
            <motion.aside
              key="drawer"
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
              className="fixed top-0 right-0 bottom-0 z-[80] w-[86%] max-w-sm lg:hidden grad-primary text-white flex flex-col overflow-y-auto"
            >
              <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
                <span className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-xl grad-warm grid place-items-center font-display text-lg">N</span>
                  <span className="font-display tracking-wide">NIRMAAN</span>
                </span>
                <button onClick={() => setOpen(false)} aria-label="Close menu" className="w-10 h-10 grid place-items-center rounded-xl bg-white/10 hover:bg-[#FF6B1A] transition-colors cursor-pointer">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5"><path d="M18 6 6 18M6 6l12 12" /></svg>
                </button>
              </div>

              <motion.nav variants={drawerList} initial="hidden" animate="show" className="flex-1 px-6 py-6 space-y-1">
                {NAV_LINKS.map((linkItem, idx) => (
                  <motion.div key={linkItem.to} variants={drawerItem}>
                    <Go to={linkItem.to} onClick={() => setOpen(false)} className={`flex items-center gap-4 rounded-xl px-4 py-3.5 transition-colors ${activeRoute === linkItem.to ? "bg-white/10 text-[#FFB347]" : "hover:bg-white/5"}`}>
                      <span className="font-display text-xs text-white/40">0{idx + 1}</span>
                      <span className="font-display text-xl tracking-wide">{linkItem.label}</span>
                      {activeRoute === linkItem.to && <span className="ml-auto w-2.5 h-2.5 rounded-full grad-warm" />}
                    </Go>
                  </motion.div>
                ))}
                <motion.div variants={drawerItem} className="pt-4">
                  <Go to="contact" onClick={() => setOpen(false)} className="block text-center grad-btn text-white font-extrabold uppercase tracking-widest text-xs px-6 py-4 rounded-full md:hidden">
                    Book a Consultation
                  </Go>
                </motion.div>
              </motion.nav>

              <motion.div variants={drawerList} initial="hidden" animate="show" className="px-6 pb-7 border-t border-white/10 pt-5 space-y-3">
                <motion.a variants={drawerItem} href="tel:+919508919693" className="flex items-center gap-3 text-sm font-bold text-white/85 hover:text-[#FFB347] transition-colors">
                  <span className="w-9 h-9 rounded-lg bg-white/10 grid place-items-center">📞</span> +91 9508919693
                </motion.a>
                <motion.a variants={drawerItem} href="mailto:krishnajai442@gmail.com" className="flex items-center gap-3 text-sm font-bold text-white/85 hover:text-[#FFB347] transition-colors">
                  <span className="w-9 h-9 rounded-lg bg-white/10 grid place-items-center">✉️</span> krishnajai442@gmail.com
                </motion.a>
                <motion.p variants={drawerItem} className="text-xs text-white/60 font-semibold">Based in Mumbai · Serving clients across India</motion.p>
                <motion.div variants={drawerItem} className="flex gap-3 pt-1">
                  {["f", "in", "X", "▶"].map((soc) => (
                    <a key={soc} href="#" className="w-9 h-9 grid place-items-center rounded-full bg-white/10 hover:bg-[#FF6B1A] transition-colors text-xs font-bold">{soc}</a>
                  ))}
                </motion.div>
              </motion.div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

/* ---------------------------------- TOPBAR --------------------------------- */
function TopBar() {
  return (
    <div className="hidden md:block bg-[#0B2545] text-white/85 text-xs">
      <div className="max-w-7xl mx-auto px-5 py-2 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <a href="mailto:krishnajai442@gmail.com" className="hover:text-[#FFB347] transition-colors">krishnajai442@gmail.com</a>
          <a href="tel:+919508919693" className="hover:text-[#FFB347] transition-colors">+91 22 6451 2345</a>
          <span>Based in Mumbai · Serving clients across India</span>
        </div>
        <div className="flex items-center gap-3">
          {["f", "in", "X", "▶"].map((soc) => (
            <a key={soc} href="#" className="w-6 h-6 grid place-items-center rounded-full bg-white/10 hover:bg-[#FF6B1A] transition-colors font-bold text-[10px]">{soc}</a>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------- FOOTER --------------------------------- */
function Footer() {
  return (
    <footer className="relative bg-[#0B2545] text-white overflow-hidden">
      <div className="absolute -bottom-8 inset-x-0 text-center pointer-events-none select-none font-display text-[22vw] leading-none text-white/[0.04]">NIRMAAN</div>
      <div className="relative max-w-7xl mx-auto px-5 pt-16 pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="w-10 h-10 rounded-xl grad-warm grid place-items-center font-display text-xl text-white">N</span>
              <span className="font-display text-lg tracking-wide">NIRMAAN GROUP</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mt-4">Building India's homes, workplaces and factories since 2009 — with transparent contracts, RERA compliance and craftsmanship that outlives us.</p>
            <div className="flex gap-3 mt-5">
              {["f", "in", "X", "▶"].map((soc) => (
                <a key={soc} href="#" className="w-8 h-8 grid place-items-center rounded-full bg-white/10 hover:bg-[#FF6B1A] transition-colors text-xs font-bold">{soc}</a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-display text-sm tracking-widest text-[#FFB347] uppercase mb-5">Services</h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              {SERVICES.map((svc) => (<li key={svc.id}><Go to="services" className="hover:text-[#FFB347] transition-colors">{svc.name}</Go></li>))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-sm tracking-widest text-[#FFB347] uppercase mb-5">Company</h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Go to="about" className="hover:text-[#FFB347]">About Us</Go></li>
              <li><Go to="projects" className="hover:text-[#FFB347]">Projects</Go></li>
              <li><Go to="materials" className="hover:text-[#FFB347]">Materials & Suppliers</Go></li>
              <li><Go to="insights" className="hover:text-[#FFB347]">Construction Insights</Go></li>
              <li><Go to="contact" className="hover:text-[#FFB347]">Contact / Careers</Go></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-sm tracking-widest text-[#FFB347] uppercase mb-5">Head Office</h4>
            <address className="not-italic text-sm text-white/70 leading-relaxed">Nirmaan Group Pvt. Ltd.<br />901, Trade Crest, BKC,<br />Mumbai 400051, Maharashtra</address>
            <a href="tel:+919508919693" className="block text-sm text-white/70 mt-3 hover:text-[#FFB347]">+91 9508919693 </a>
            <a href="mailto:krishnajai442@gmail.com" className="block text-sm text-white/70 mt-1.5 hover:text-[#FFB347]">krishnajai442@gmail.com</a>
            <p className="text-[11px] text-white/40 mt-4">GSTIN: 27AABCN1234F1Z5 · MahaRERA: A51900012345</p>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 pt-6 text-xs text-white/50">
          <span>© {new Date().getFullYear()} Nirmaan Group Pvt. Ltd. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#FFB347]">Privacy Policy</a>
            <a href="#" className="hover:text-[#FFB347]">Terms of Service</a>
            <a href="#" className="hover:text-[#FFB347]">RERA Disclosures</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppFloat() {
  return (
    <a href="https://wa.me/919508919693?text=Hi%20Nirmaan%20Group%2C%20I%20want%20to%20discuss%20a%20construction%20project." target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-[60] w-14 h-14 rounded-full grid place-items-center text-white shadow-xl shadow-green-600/40 hover:-translate-y-1 transition-all" style={{ backgroundImage: "linear-gradient(135deg,#25D366,#128C7E)" }}>
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.7-1.3 1.3-1.9 1.4-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5.1-4.5-.1-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.4.2.5.8 1.9.8 2 .1.1.1.3 0 .5-.3.6-.7.9-.5 1.2.7 1.2 1.6 2 2.8 2.6.3.2.5.1.7-.1.2-.2.8-.9 1-1.2.2-.3.4-.2.6-.1.3.1 1.7.8 2 1 .3.1.5.2.5.4.1.1.1.6-.2 1.3Z" /></svg>
    </a>
  );
}

function PageBanner({ eyebrow, title, gradWord, desc }) {
  const parts = title.split(gradWord);
  return (
    <div className="relative bg-[#0B2545] overflow-hidden pt-28 md:pt-36 pb-16 md:pb-20 noise">
      <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "radial-gradient(rgba(255,107,26,.25) 1.5px, transparent 1.5px)", backgroundSize: "30px 30px" }} />
      <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full blur-3xl" style={{ backgroundImage: "radial-gradient(circle, rgba(255,107,26,.35), transparent 70%)" }} />
      <div className="relative max-w-7xl mx-auto px-5">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="text-xs font-extrabold tracking-[0.3em] uppercase text-[#FFB347]">{eyebrow}</span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-6xl text-white leading-tight mt-3">
            {parts[0]}<span className="text-grad">{gradWord}</span>{parts[1] || ""}
          </h1>
          {desc && <p className="text-white/70 max-w-2xl mt-4 leading-relaxed">{desc}</p>}
        </motion.div>
      </div>
    </div>
  );
}

/* ------------------------------ HOME SECTIONS ------------------------------ */
function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0B2545]">
      <img src={IMG_HERO} alt="Indian construction site at golden hour" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(100deg, rgba(11,37,69,.96) 0%, rgba(11,37,69,.82) 45%, rgba(193,68,14,.35) 100%)" }} />
      <div className="relative max-w-7xl mx-auto px-5 pt-16 pb-20 lg:pt-24 lg:pb-28 grid lg:grid-cols-3 gap-10 items-center">
        <div className="lg:col-span-2">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur text-[11px] font-extrabold tracking-[0.25em] uppercase text-[#FFB347] border border-white/15">
            <span className="w-2 h-2 rounded-full bg-[#FF6B1A] animate-pulse" /> RERA-Registered · Est. 2009 · Mumbai
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.12 }} className="font-display text-3xl sm:text-4xl lg:text-[4rem] text-white leading-[1.08] mt-6">
            We Build Spaces That Move Your <span className="text-grad">Vision</span> Forward.
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.24 }} className="text-white/80 max-w-xl mt-6 leading-relaxed">
            From Mumbai high-rises to Bengaluru campuses — Nirmaan Group delivers homes, workplaces and factories across India with transparent contracts and on-time handovers.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.36 }} className="flex flex-wrap items-center gap-6 mt-9">
            <Go to="contact" className="grad-btn text-white font-extrabold uppercase tracking-widest text-xs px-8 py-4 rounded-full">Book a Consultation</Go>
            <Go to="projects" className="group flex items-center gap-2 text-white font-bold uppercase tracking-widest text-xs hover:text-[#FFB347] transition-colors">
              Explore Projects
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4 group-hover:translate-x-1.5 transition-transform"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </Go>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }} className="flex flex-wrap gap-x-8 gap-y-3 mt-10">
            {["Licensed & Experienced", "Quality Materials", "Reliable Delivery"].map((point) => (
              <span key={point} className="flex items-center gap-2.5 text-sm font-bold text-white/90">
                <span className="w-6 h-6 rounded-full grad-warm grid place-items-center">
                  <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5" className="w-3 h-3"><path d="m5 13 4 4L19 7" /></svg>
                </span>
                {point}
              </span>
            ))}
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, y: 40, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.8, delay: 0.4 }} className="hidden lg:block">
          <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="bg-white rounded-3xl p-7 shadow-2xl shadow-black/40 border-t-[6px] border-[#FF6B1A]">
            <div className="text-[10px] font-extrabold tracking-[0.3em] uppercase text-[#FF6B1A]">Built for Better Outcomes</div>
            <div className="font-display text-2xl text-[#0B2545] mt-2 leading-snug">Every site. Every rupee. Every deadline — tracked.</div>
            <div className="grid grid-cols-3 gap-3 mt-6">
              {[{ v: "260+", l: "Projects" }, { v: "95%", l: "On-Time" }, { v: "12", l: "Cities" }].map((mini) => (
                <div key={mini.l} className="rounded-xl bg-[#FAFAF8] border border-neutral-100 p-3 text-center">
                  <div className="font-display text-lg text-grad-warm">{mini.v}</div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 mt-1">{mini.l}</div>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-3 mt-6">
              <div className="flex -space-x-2.5">
                {["RS", "PM", "AK", "SN"].map((ini, idx) => (
                  <span key={ini} className="w-9 h-9 rounded-full ring-2 ring-white grid place-items-center text-[10px] font-extrabold text-white" style={{ backgroundImage: `linear-gradient(135deg, ${["#0B2545", "#C1440E", "#FF6B1A", "#FFB347"][idx]}, #0B2545)` }}>{ini}</span>
                ))}
              </div>
              <span className="text-xs font-bold text-neutral-500">480+ happy clients across India</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
function TrustStats() {
  return (
    <section className="py-16 grad-primary">
      <div className="max-w-6xl mx-auto px-5 grid grid-cols-2 lg:grid-cols-4 gap-10">
        {STATS.map((statItem) => (<CountStat key={statItem.label} value={statItem.value} suffix={statItem.suffix} label={statItem.label} />))}
      </div>
    </section>
  );
}
function AboutSplit() {
  const [videoToast, setVideoToast] = useState(false);
  return (
    <section className="bg-[#FAFAF8] py-24">
      <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-2 gap-14 items-center">
        <Reveal className="relative">
          <div className="rounded-3xl overflow-hidden shadow-2xl shadow-[#0B2545]/20 group">
            <img src={IMG_ABOUT} alt="Nirmaan engineers reviewing blueprint" className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-700" />
          </div>
          <button onClick={() => { setVideoToast(true); setTimeout(() => setVideoToast(false), 2600); }} className="absolute inset-0 m-auto w-20 h-20 rounded-full grad-warm grid place-items-center shadow-xl shadow-[#FF6B1A]/40 hover:scale-110 transition-transform" aria-label="Watch our story">
            <svg viewBox="0 0 24 24" fill="white" className="w-8 h-8 translate-x-0.5"><path d="M8 5v14l11-7z" /></svg>
            <span className="absolute inset-0 rounded-full border-2 border-[#FF6B1A] animate-ping opacity-40" />
          </button>
          <span className="absolute top-5 left-5 px-4 py-2 rounded-full grad-primary text-white text-xs font-extrabold tracking-[0.25em] uppercase shadow-lg">Est. 2009</span>
          <AnimatePresence>
            {videoToast && (<motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-[#0B2545] text-white text-xs font-bold px-5 py-2.5 rounded-full shadow-xl whitespace-nowrap">🎬 Full story film premiering soon!</motion.span>)}
          </AnimatePresence>
        </Reveal>
        <div>
          <SectionHead eyebrow="Who We Are" title="Seventeen Years of Building " gradWord="Trust" />
          <Reveal delay={0.1}>
            <p className="text-neutral-600 leading-relaxed">Nirmaan Group began in 2009 with one bungalow in Chembur and a simple promise — <b className="text-[#0B2545]">the estimate is the final bill</b>. Today we deliver towers, campuses and factories across 12 Indian cities, still keeping that promise on every single site.</p>
            <p className="text-neutral-600 leading-relaxed mt-4">Our in-house architects, structural engineers and 350+ skilled professionals work as one team, so you never coordinate between five contractors again.</p>
            <div className="flex items-center gap-4 mt-7">
              <div className="flex -space-x-2.5">
                {TEAM.map((member, idx) => (
                  <span key={member.initials} className="w-10 h-10 rounded-full ring-2 ring-[#FAFAF8] grid place-items-center text-[10px] font-extrabold text-white" style={{ backgroundImage: `linear-gradient(135deg, ${["#0B2545", "#C1440E", "#FF6B1A", "#FFB347"][idx]}, #0B2545)` }}>{member.initials}</span>
                ))}
              </div>
              <Go to="about" className="text-sm font-extrabold text-[#FF6B1A] hover:text-[#C1440E] transition-colors">Meet the full team →</Go>
            </div>
          </Reveal>
        </div>
      </div>
      <div className="mt-20 border-y border-neutral-200 bg-white py-5 overflow-hidden">
        <div className="marquee-track flex w-max items-center gap-12">
          {[...TRUST_BADGES, ...TRUST_BADGES].map((badge, idx) => (
            <span key={`${badge}-${idx}`} className="flex items-center gap-3 text-sm font-extrabold uppercase tracking-[0.2em] text-[#0B2545] whitespace-nowrap">
              <span className="w-2.5 h-2.5 rounded-full grad-warm" /> {badge}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
function ServicesSection() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-5">
        <SectionHead center eyebrow="What We Do" title="End-to-End " gradWord="Construction" desc="Three core delivery models, one accountable partner — from the first sketch to the final key." />
        <div className="grid md:grid-cols-3 gap-7">
          {SERVICES.slice(0, 3).map((svc, idx) => (
            <Reveal key={svc.id} delay={idx * 0.12}>
              <Go to="services" className="group block rounded-3xl overflow-hidden bg-[#FAFAF8] border border-neutral-100 shadow-sm hover:shadow-2xl hover:shadow-[#FF6B1A]/15 hover:-translate-y-2 transition-all duration-300">
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img src={svc.img} alt={svc.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(180deg, transparent 40%, rgba(11,37,69,.75))" }} />
                  <span className="absolute top-4 left-4 px-3.5 py-2 rounded-full grad-warm text-white text-[10px] font-extrabold tracking-[0.18em] uppercase shadow-lg">{svc.badge}</span>
                </div>
                <div className="p-7">
                  <h3 className="font-display text-xl text-[#0B2545] group-hover:text-[#FF6B1A] transition-colors">{svc.name}</h3>
                  <p className="text-sm text-neutral-500 leading-relaxed mt-3">{svc.short}</p>
                  <span className="inline-flex items-center gap-2 mt-5 text-xs font-extrabold uppercase tracking-widest text-[#FF6B1A]">Learn More <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4 group-hover:translate-x-1.5 transition-transform"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
                </div>
              </Go>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
function ProjectCard({ project, index }) {
  return (
    <Reveal delay={index * 0.1}>
      <Go to="project" param={project.id} className="group block rounded-3xl overflow-hidden bg-white border border-neutral-100 shadow-sm hover:shadow-2xl hover:shadow-[#0B2545]/15 hover:-translate-y-2 transition-all duration-300">
        <div className="relative overflow-hidden aspect-[4/3]">
          <img src={project.img} alt={project.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
          <span className="absolute top-4 left-4 px-3.5 py-2 rounded-full grad-primary text-white text-[10px] font-extrabold tracking-[0.18em] uppercase shadow-lg">{project.category}</span>
        </div>
        <div className="p-6">
          <h3 className="font-display text-xl text-[#0B2545] group-hover:text-[#FF6B1A] transition-colors">{project.name}</h3>
          <div className="flex items-center gap-2 mt-2.5 text-sm text-neutral-500">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-[#FF6B1A]"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
            {project.location}
          </div>
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-neutral-100 text-xs font-bold text-neutral-500">
            <span>⏱ {project.duration}</span>
            <span className="text-[#FF6B1A] font-extrabold uppercase tracking-widest group-hover:translate-x-1 transition-transform">View Project →</span>
          </div>
        </div>
      </Go>
    </Reveal>
  );
}
function ProjectsPreview() {
  return (
    <section className="bg-[#FAFAF8] py-24">
      <div className="max-w-7xl mx-auto px-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHead eyebrow="Selected Projects" title="Landmarks We've " gradWord="Delivered" />
          <Reveal delay={0.2} className="md:pb-12"><Go to="projects" className="grad-btn inline-flex text-white text-xs font-extrabold uppercase tracking-widest px-7 py-3.5 rounded-full">View All Projects</Go></Reveal>
        </div>
        <div className="grid md:grid-cols-3 gap-7">
          {PROJECTS.slice(0, 3).map((project, idx) => (<ProjectCard key={project.id} project={project} index={idx} />))}
        </div>
      </div>
    </section>
  );
}
function MaterialsSection({ full }) {
  const [activeCat, setActiveCat] = useState(MATERIAL_CATS[0]);
  const { navigate } = useRouter();
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-5">
        <SectionHead center eyebrow="Materials & Suppliers" title="Quality Materials, " gradWord="Transparent" desc="Direct-from-mill rates with GST invoices. Buy through us or just benchmark your own quotes." />
        <Reveal className="flex flex-wrap justify-center gap-3 mb-12">
          {MATERIAL_CATS.map((cat) => (
            <button key={cat} onClick={() => setActiveCat(cat)} className={`px-5 md:px-6 py-3 rounded-full text-[11px] md:text-xs font-extrabold uppercase tracking-widest transition-all duration-300 ${activeCat === cat ? "grad-warm text-white shadow-lg shadow-[#FF6B1A]/30 scale-105" : "bg-[#FAFAF8] border border-neutral-200 text-neutral-600 hover:border-[#FF6B1A]"}`}>{cat}</button>
          ))}
        </Reveal>
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {MATERIALS[activeCat].map((item) => (
              <motion.div key={item.name} layout initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.3 }} className="rounded-2xl border border-neutral-100 bg-[#FAFAF8] p-6 hover:border-[#FF6B1A]/50 hover:shadow-xl hover:shadow-[#FF6B1A]/10 hover:-translate-y-1.5 transition-all duration-300">
                <div className="flex items-start justify-between">
                  <span className="text-3xl">{item.icon}</span>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-green-700 bg-green-50 border border-green-200 rounded-full px-2.5 py-1">In Stock</span>
                </div>
                <h4 className="font-bold text-[#0B2545] mt-4 leading-snug">{item.name}</h4>
                <p className="text-xs text-neutral-500 mt-1">{item.note}</p>
                <div className="flex items-end justify-between mt-5">
                  <div><span className="font-display text-lg text-grad-warm">{item.price}</span><span className="text-[11px] text-neutral-500 font-bold ml-1">{item.unit}</span></div>
                  <button onClick={() => navigate("contact")} className="text-[10px] font-extrabold uppercase tracking-widest text-white grad-btn px-4 py-2.5 rounded-full cursor-pointer">Request a Quote</button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
function LiveCarousel() {
  return (
    <section className="bg-[#0B2545] py-24 overflow-hidden relative noise">
      <div className="max-w-7xl mx-auto px-5">
        <SectionHead light eyebrow="Live Sites" title="See What We're Building " gradWord="Across India" desc="Drag the carousel — progress updates straight from our site dashboards every Monday." />
      </div>
      <motion.div drag="x" dragConstraints={{ left: -900, right: 0 }} whileTap={{ cursor: "grabbing" }} className="flex gap-7 px-5 md:px-16 cursor-grab select-none">
        {LIVE_PROJECTS.map((liveItem) => (
          <div key={liveItem.name} className="shrink-0 w-[300px] md:w-[380px] rounded-3xl overflow-hidden bg-white shadow-2xl shadow-black/30">
            <div className="relative aspect-[16/10]">
              <img src={liveItem.img} alt={liveItem.name} className="w-full h-full object-cover" />
              <span className="absolute top-4 left-4 px-3.5 py-2 rounded-full grad-warm text-white text-[11px] font-extrabold tracking-wider uppercase shadow-lg">{liveItem.progress}% Construction Complete</span>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg text-[#0B2545]">{liveItem.name}</h3>
                <span className="text-xs font-bold text-neutral-500">{liveItem.city}</span>
              </div>
              <div className="h-2.5 rounded-full bg-neutral-100 mt-4 overflow-hidden">
                <motion.div initial={{ width: 0 }} whileInView={{ width: `${liveItem.progress}%` }} viewport={{ once: true }} transition={{ duration: 1.2, ease: "easeOut" }} className="h-full rounded-full grad-warm" />
              </div>
              <p className="text-sm text-neutral-500 mt-4 leading-relaxed">“{liveItem.quote}”</p>
              <p className="text-xs font-extrabold uppercase tracking-widest text-[#FF6B1A] mt-3">— {liveItem.client}</p>
            </div>
          </div>
        ))}
      </motion.div>
      <p className="text-center text-white/40 text-xs mt-8 font-bold uppercase tracking-[0.3em]">← drag to explore →</p>
    </section>
  );
}
function Testimonials() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setIdx((prev) => (prev + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(timer);
  }, []);
  const activeItem = TESTIMONIALS[idx];
  return (
    <section className="bg-[#FAFAF8] py-24">
      <div className="max-w-4xl mx-auto px-5 text-center">
        <SectionHead center eyebrow="Testimonials" title="Verified Clients, " gradWord="Real Stories" />
        <div className="relative min-h-[300px] md:min-h-[260px]">
          <AnimatePresence mode="wait">
            <motion.blockquote key={idx} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.5 }} className="bg-white rounded-3xl border border-neutral-100 shadow-xl shadow-[#0B2545]/5 p-8 md:p-10">
              <div className="flex justify-center"><Stars n={activeItem.rating} /></div>
              <p className="text-base md:text-xl text-[#1A1A1A] font-medium leading-relaxed mt-6">“{activeItem.quote}”</p>
              <footer className="flex items-center justify-center gap-4 mt-7">
                <span className="w-12 h-12 rounded-full grad-primary text-white grid place-items-center font-extrabold text-sm">{activeItem.initials}</span>
                <div className="text-left">
                  <div className="font-extrabold text-[#0B2545]">{activeItem.name}</div>
                  <div className="text-xs font-bold text-neutral-500 flex items-center gap-1.5">
                    <svg viewBox="0 0 24 24" fill="#25D366" className="w-3.5 h-3.5"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-1.2 14.4-3.6-3.6 1.4-1.4 2.2 2.2 4.6-4.6 1.4 1.4-6 6Z" /></svg>
                    Verified Client · {activeItem.city}
                  </div>
                </div>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>
        <div className="flex justify-center gap-2.5 mt-8">
          {TESTIMONIALS.map((dotItem, dotIdx) => (
            <button key={dotItem.initials} aria-label={`Testimonial ${dotIdx + 1}`} onClick={() => setIdx(dotIdx)} className={`h-2.5 rounded-full transition-all duration-300 ${dotIdx === idx ? "w-9 grad-warm" : "w-2.5 bg-neutral-300 hover:bg-neutral-400"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
function FAQSection() {
  const [openIdx, setOpenIdx] = useState(0);
  return (
    <section className="bg-white py-24">
      <div className="max-w-3xl mx-auto px-5">
        <SectionHead center eyebrow="FAQ" title="Questions, " gradWord="Answered" desc="Everything Indian property owners ask us before signing." />
        <div className="space-y-4">
          {FAQS.map((faqItem, faqIdx) => {
            const isOpen = openIdx === faqIdx;
            return (
              <Reveal key={faqItem.q} delay={faqIdx * 0.06}>
                <div className={`rounded-2xl border transition-all duration-300 ${isOpen ? "border-[#FF6B1A]/50 shadow-lg shadow-[#FF6B1A]/10" : "border-neutral-200 hover:border-[#FF6B1A]/40"}`}>
                  <button onClick={() => setOpenIdx(isOpen ? -1 : faqIdx)} className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left cursor-pointer">
                    <span className="font-extrabold text-[#0B2545] text-sm md:text-base">{faqItem.q}</span>
                    <motion.span animate={{ rotate: isOpen ? 45 : 0 }} className={`shrink-0 w-9 h-9 rounded-full grid place-items-center text-white ${isOpen ? "grad-warm" : "bg-[#0B2545]"}`}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4"><path d="M12 5v14M5 12h14" /></svg>
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: "easeInOut" }} className="overflow-hidden">
                        <p className="px-5 md:px-6 pb-6 text-neutral-600 leading-relaxed text-sm md:text-base">{faqItem.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
function InsightsPreview() {
  return (
    <section className="bg-[#FAFAF8] py-24">
      <div className="max-w-7xl mx-auto px-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHead eyebrow="Construction Insights" title="Guides That Save You " gradWord="Lakhs" />
          <Reveal delay={0.2} className="md:pb-12"><Go to="insights" className="grad-btn inline-flex text-white text-xs font-extrabold uppercase tracking-widest px-7 py-3.5 rounded-full">All Articles</Go></Reveal>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INSIGHTS.map((post, idx) => (
            <Reveal key={post.slug} delay={idx * 0.08}>
              <Go to="insight" param={post.slug} className="group block h-full rounded-3xl overflow-hidden bg-white border border-neutral-100 shadow-sm hover:shadow-2xl hover:shadow-[#FF6B1A]/10 hover:-translate-y-2 transition-all duration-300">
                <div className="relative overflow-hidden aspect-[16/10]">
                  <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1.5 rounded-full grad-warm text-white text-[10px] font-extrabold tracking-widest uppercase">{post.tag}</span>
                </div>
                <div className="p-6">
                  <div className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider">{post.date}</div>
                  <h3 className="font-extrabold text-[#0B2545] leading-snug mt-2.5 group-hover:text-[#FF6B1A] transition-colors">{post.title}</h3>
                  <p className="text-sm text-neutral-500 mt-3 leading-relaxed">{post.excerpt}</p>
                  <span className="inline-block mt-4 text-xs font-extrabold uppercase tracking-widest text-[#FF6B1A]">Read Article →</span>
                </div>
              </Go>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
function CTABanner() {
  return (
    <section className="relative py-24 md:py-28 overflow-hidden">
      <img src={IMG_CTA} alt="Indian skyline with cranes at sunset" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(100deg, rgba(11,37,69,.94), rgba(193,68,14,.65))" }} />
      <div className="relative max-w-4xl mx-auto px-5 text-center">
        <Reveal>
          <h2 className="font-display text-3xl md:text-6xl text-white leading-tight">Ready to Build <span className="text-grad">What's Next?</span></h2>
          <p className="text-white/80 mt-5 max-w-xl mx-auto leading-relaxed">Get a free site visit and a BOQ-based estimate within 72 hours — anywhere in India.</p>
          <Go to="contact" className="inline-flex grad-btn text-white font-extrabold uppercase tracking-widest text-sm px-10 py-5 rounded-full mt-9">Schedule a Consultation</Go>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------- PAGES ---------------------------------- */
function HomePage() {
  return (<><Hero /><TrustStats /><AboutSplit /><ServicesSection /><ProjectsPreview /><MaterialsSection /><LiveCarousel /><Testimonials /><FAQSection /><InsightsPreview /><CTABanner /></>);
}
function AboutPage() {
  return (
    <>
      <PageBanner eyebrow="About Us" title="The Nirmaan " gradWord="Story" desc="From one Chembur bungalow to 260+ landmarks across 12 cities — built on a single promise: the estimate is the final bill." />
      <section className="bg-[#FAFAF8] py-24">
        <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-2 gap-14 items-center">
          <Reveal><img src={IMG_ABOUT} alt="Nirmaan team on site" className="rounded-3xl shadow-2xl shadow-[#0B2545]/15 w-full aspect-[4/3] object-cover" /></Reveal>
          <div>
            <SectionHead eyebrow="Our Mission" title="Building a Better " gradWord="India" />
            <Reveal delay={0.1}>
              <p className="text-neutral-600 leading-relaxed">We exist to remove fear from Indian construction — fear of hidden costs, delayed possession and compromised quality. Every process we've built, from escrow-style billing to drone dashboards, serves that mission.</p>
              <div className="grid sm:grid-cols-3 gap-5 mt-8">
                {[{ icon: "🎯", t: "Mission", d: "Transparent, on-time construction for every Indian family & business." }, { icon: "🔭", t: "Vision", d: "India's most trusted construction partner by 2030." }, { icon: "🤝", t: "Values", d: "Safety first. Estimate = final bill. Clients for life." }].map((cardItem) => (
                  <div key={cardItem.t} className="rounded-2xl bg-white border border-neutral-100 p-5 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#FF6B1A]/10 transition-all duration-300">
                    <span className="text-2xl">{cardItem.icon}</span>
                    <h4 className="font-display text-sm text-grad-warm mt-3 uppercase tracking-wider">{cardItem.t}</h4>
                    <p className="text-xs text-neutral-500 mt-2 leading-relaxed">{cardItem.d}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-5">
          <SectionHead center eyebrow="Leadership" title="The People Behind the " gradWord="Projects" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((member, idx) => (
              <Reveal key={member.initials} delay={idx * 0.1}>
                <div className="group rounded-3xl bg-[#FAFAF8] border border-neutral-100 p-8 text-center hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#0B2545]/10 transition-all duration-300">
                  <span className="mx-auto w-20 h-20 rounded-full grid place-items-center text-xl font-extrabold text-white grad-primary group-hover:scale-110 transition-transform">{member.initials}</span>
                  <h4 className="font-extrabold text-[#0B2545] mt-5">{member.name}</h4>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B1A] mt-1.5">{member.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#0B2545] py-24 relative overflow-hidden noise">
        <div className="max-w-3xl mx-auto px-5">
          <SectionHead light center eyebrow="Timeline" title="Milestones That " gradWord="Matter" />
          <div className="relative border-l-2 border-[#FF6B1A]/40 ml-3 space-y-10">
            {TIMELINE.map((milestone, idx) => (
              <Reveal key={milestone.year} delay={idx * 0.1} className="relative pl-10">
                <span className="absolute -left-[11px] top-1 w-5 h-5 rounded-full grad-warm ring-4 ring-[#0B2545]" />
                <div className="font-display text-2xl text-grad">{milestone.year}</div>
                <p className="text-white/70 mt-2 leading-relaxed">{milestone.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <div className="bg-white border-y border-neutral-200 py-5 overflow-hidden">
        <div className="marquee-track flex w-max items-center gap-12">
          {[...TRUST_BADGES, ...TRUST_BADGES].map((badge, idx) => (
            <span key={`${badge}-${idx}`} className="flex items-center gap-3 text-sm font-extrabold uppercase tracking-[0.2em] text-[#0B2545] whitespace-nowrap"><span className="w-2.5 h-2.5 rounded-full grad-warm" /> {badge}</span>
          ))}
        </div>
      </div>
      <CTABanner />
    </>
  );
}
function ServicesPage() {
  return (
    <>
      <PageBanner eyebrow="Services" title="Five Ways We " gradWord="Deliver" desc="Preconstruction to project management — pick one service or hand us the whole journey." />
      <section className="bg-[#FAFAF8] py-24">
        <div className="max-w-7xl mx-auto px-5 space-y-20">
          {SERVICES.map((svc, idx) => (
            <div key={svc.id} className={`grid lg:grid-cols-2 gap-12 items-center ${idx % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <Reveal>
                <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-[#0B2545]/15 group">
                  <img src={svc.img} alt={svc.name} className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-700" />
                  <span className="absolute top-5 left-5 px-4 py-2 rounded-full grad-warm text-white text-[10px] font-extrabold tracking-[0.2em] uppercase shadow-lg">{svc.badge}</span>
                </div>
              </Reveal>
              <Reveal delay={0.15}>
                <span className="font-display text-5xl text-grad">0{idx + 1}</span>
                <h2 className="font-display text-3xl text-[#0B2545] mt-3">{svc.name}</h2>
                <p className="text-neutral-600 leading-relaxed mt-4">{svc.short}</p>
                <ul className="grid sm:grid-cols-2 gap-3 mt-6">
                  {svc.points.map((pointItem) => (
                    <li key={pointItem} className="flex items-start gap-2.5 text-sm font-semibold text-neutral-700">
                      <span className="mt-0.5 w-5 h-5 shrink-0 rounded-full grad-warm grid place-items-center"><svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5" className="w-2.5 h-2.5"><path d="m5 13 4 4L19 7" /></svg></span>
                      {pointItem}
                    </li>
                  ))}
                </ul>
                <Go to="contact" className="inline-flex grad-btn text-white text-xs font-extrabold uppercase tracking-widest px-7 py-3.5 rounded-full mt-8">Discuss This Service</Go>
              </Reveal>
            </div>
          ))}
        </div>
      </section>
      <CTABanner />
    </>
  );
}
function ProjectsPage() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Commercial", "Residential", "Industrial"];
  const visible = filter === "All" ? PROJECTS : PROJECTS.filter((projItem) => projItem.category === filter);
  return (
    <>
      <PageBanner eyebrow="Portfolio" title="Projects Built to " gradWord="Outlive Us" desc="260+ delivered. Here are six flagships — filter by sector." />
      <section className="bg-[#FAFAF8] py-20">
        <div className="max-w-7xl mx-auto px-5">
          <Reveal className="flex flex-wrap gap-3 mb-12">
            {filters.map((filterLabel) => (
              <button key={filterLabel} onClick={() => setFilter(filterLabel)} className={`px-6 py-3 rounded-full text-xs font-extrabold uppercase tracking-widest transition-all duration-300 ${filter === filterLabel ? "grad-primary text-white shadow-lg shadow-[#0B2545]/25 scale-105" : "bg-white border border-neutral-200 text-neutral-600 hover:border-[#FF6B1A]"}`}>{filterLabel}</button>
            ))}
          </Reveal>
          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            <AnimatePresence mode="popLayout">
              {visible.map((project, idx) => (
                <motion.div key={project.id} layout initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.35 }}>
                  <ProjectCard project={project} index={idx % 3} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
function ProjectDetailPage({ id }) {
  const project = PROJECTS.find((projItem) => projItem.id === id) || PROJECTS[0];
  const nextProject = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length];
  return (
    <>
      <PageBanner eyebrow={`${project.category} · ${project.year}`} title={project.name} gradWord="" desc={project.blurb} />
      <section className="bg-[#FAFAF8] py-20">
        <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-6">
            <Reveal><div className="rounded-3xl overflow-hidden shadow-2xl shadow-[#0B2545]/15"><img src={project.img} alt={project.name} className="w-full aspect-[16/9] object-cover" /></div></Reveal>
            <div className="grid grid-cols-3 gap-4">
              {[IMG_HERO, IMG_SVC_GROUND, IMG_ABOUT].map((galleryImg, gIdx) => (
                <Reveal key={gIdx} delay={gIdx * 0.1}><img src={galleryImg} alt={`${project.name} site photo ${gIdx + 1}`} className="rounded-2xl aspect-[4/3] object-cover w-full hover:scale-105 transition-transform duration-500" /></Reveal>
              ))}
            </div>
            <Reveal>
              <h3 className="font-display text-2xl text-[#0B2545] mt-4">Project Overview</h3>
              <p className="text-neutral-600 leading-relaxed mt-4">{project.blurb} The project followed Nirmaan's three-stage quality audit system, with weekly drone reports shared to the client dashboard and an escrow-style transparent billing cycle.</p>
              <blockquote className="mt-8 rounded-2xl p-7 text-white grad-primary shadow-xl shadow-[#0B2545]/20">
                <p className="leading-relaxed font-medium">“{project.quote.text}”</p>
                <footer className="mt-4 text-sm font-extrabold text-[#FFB347]">— {project.quote.name}, {project.quote.role}</footer>
              </blockquote>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <div className="rounded-3xl bg-white border border-neutral-100 shadow-xl shadow-[#0B2545]/5 p-8 lg:sticky lg:top-28">
              <h4 className="font-display text-sm uppercase tracking-widest text-grad-warm">Project Facts</h4>
              <dl className="mt-6 space-y-4 text-sm">
                {[["Location", project.location], ["Category", project.category], ["Duration", project.duration], ["Budget Range", project.budget], ["Scale", project.area], ["Handover", project.year]].map(([factLabel, factValue]) => (
                  <div key={factLabel} className="flex justify-between gap-4 border-b border-neutral-100 pb-3">
                    <dt className="font-bold text-neutral-500">{factLabel}</dt>
                    <dd className="font-extrabold text-[#0B2545] text-right">{factValue}</dd>
                  </div>
                ))}
              </dl>
              <Go to="contact" className="block text-center grad-btn text-white text-xs font-extrabold uppercase tracking-widest px-6 py-4 rounded-full mt-7">Build Something Similar</Go>
              <Go to="project" param={nextProject.id} className="block text-center text-xs font-extrabold uppercase tracking-widest text-[#FF6B1A] mt-4 hover:text-[#C1440E] transition-colors">Next: {nextProject.name} →</Go>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
function MaterialsPage() {
  return (
    <>
      <PageBanner eyebrow="Materials & Suppliers" title="The Right Material at the Right " gradWord="Price" desc="Structural, finishing, tools and safety — GST-invoiced, mill-certified, delivered to site." />
      <MaterialsSection full />
      <section className="bg-[#FAFAF8] pb-24">
        <div className="max-w-7xl mx-auto px-5 grid sm:grid-cols-3 gap-6">
          {[{ icon: "🚚", t: "Site Delivery in 48h", d: "Across 12 cities with our own fleet & partner logistics." }, { icon: "🧾", t: "GST + Mill Certificates", d: "Every batch traceable — cement OPSC, steel heat numbers." }, { icon: "💰", t: "Rate-Lock Facility", d: "Freeze steel & cement rates for 60 days on orders above ₹10 L." }].map((assureItem, idx) => (
            <Reveal key={assureItem.t} delay={idx * 0.1}>
              <div className="rounded-2xl bg-white border border-neutral-100 p-7 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#FF6B1A]/10 transition-all duration-300">
                <span className="text-3xl">{assureItem.icon}</span>
                <h4 className="font-extrabold text-[#0B2545] mt-4">{assureItem.t}</h4>
                <p className="text-sm text-neutral-500 mt-2 leading-relaxed">{assureItem.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <CTABanner />
    </>
  );
}
function InsightsPage() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <>
      <PageBanner eyebrow="Construction Insights" title="Learn Before You " gradWord="Build" desc="Cost guides, legal explainers and site-playbooks from our engineers — free, forever." />
      <section className="bg-[#FAFAF8] py-20">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INSIGHTS.map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 0.08}>
                <Go to="insight" param={post.slug} className="group block h-full rounded-3xl overflow-hidden bg-white border border-neutral-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                  <img src={post.img} alt={post.title} className="aspect-[16/9] object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="p-6">
                    <div className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider">{post.tag} · {post.date}</div>
                    <h4 className="font-extrabold text-[#0B2545] mt-2 leading-snug group-hover:text-[#FF6B1A] transition-colors">{post.title}</h4>
                  </div>
                </Go>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-16">
            <div className="rounded-3xl grad-primary p-10 md:p-14 text-center shadow-2xl shadow-[#0B2545]/25">
              <h3 className="font-display text-2xl md:text-4xl text-white">Get One Smart Email / Month</h3>
              <p className="text-white/70 mt-3 max-w-md mx-auto text-sm leading-relaxed">Cost benchmarks, RERA alerts and monsoon checklists. No spam — unsubscribe anytime.</p>
              {done ? (
                <motion.p initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="mt-7 inline-flex items-center gap-2 text-[#FFB347] font-extrabold">✓ Subscribed! Check your inbox.</motion.p>
              ) : (
                <form onSubmit={(evt) => { evt.preventDefault(); if (email.includes("@")) setDone(true); }} className="mt-7 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                  <input required type="email" value={email} onChange={(evt) => setEmail(evt.target.value)} placeholder="you@company.in" className="flex-1 rounded-full px-6 py-4 bg-white/10 border border-white/25 text-white placeholder:text-white/40 outline-none focus:border-[#FFB347] transition-colors" />
                  <button className="grad-btn rounded-full px-8 py-4 text-white text-xs font-extrabold uppercase tracking-widest cursor-pointer">Subscribe</button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
function InsightDetailPage({ slug }) {
  const post = INSIGHTS.find((postItem) => postItem.slug === slug) || INSIGHTS[0];
  const related = INSIGHTS.filter((postItem) => postItem.slug !== post.slug).slice(0, 3);
  return (
    <>
      <PageBanner eyebrow={`${post.tag} · ${post.date}`} title={post.title} gradWord="" desc={post.excerpt} />
      <section className="bg-[#FAFAF8] py-20">
        <div className="max-w-3xl mx-auto px-5">
          <Reveal><img src={post.img} alt={post.title} className="rounded-3xl shadow-2xl shadow-[#0B2545]/15 w-full aspect-[16/9] object-cover" /></Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10 space-y-6">
              {post.body.map((para, paraIdx) => (<p key={paraIdx} className="text-neutral-700 leading-relaxed text-[17px]">{para}</p>))}
              <blockquote className="rounded-2xl p-7 grad-warm text-white font-medium leading-relaxed shadow-xl shadow-[#FF6B1A]/25">Need a second opinion on your estimate? Our preconstruction team reviews 40+ BOQs every month — the first review is free.</blockquote>
              <div className="flex items-center gap-4 pt-4">
                <span className="w-12 h-12 rounded-full grad-primary text-white grid place-items-center font-extrabold">NG</span>
                <div>
                  <div className="font-extrabold text-[#0B2545]">Nirmaan Editorial Desk</div>
                  <div className="text-xs font-bold text-neutral-500">Engineers & architects of Nirmaan Group</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
        <div className="max-w-7xl mx-auto px-5 mt-20">
          <h3 className="font-display text-2xl text-[#0B2545] mb-8">Keep Reading</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map((relPost, idx) => (
              <Reveal key={relPost.slug} delay={idx * 0.08}>
                <Go to="insight" param={relPost.slug} className="group block rounded-3xl overflow-hidden bg-white border border-neutral-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                  <img src={relPost.img} alt={relPost.title} className="aspect-[16/9] object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="p-6">
                    <div className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider">{relPost.tag} · {relPost.date}</div>
                    <h4 className="font-extrabold text-[#0B2545] mt-2 leading-snug group-hover:text-[#FF6B1A] transition-colors">{relPost.title}</h4>
                  </div>
                </Go>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", city: "Mumbai", type: "Residential", budget: BUDGET_RANGES[1], timeline: TIMELINES[1], message: "" });
  const [fileName, setFileName] = useState("");
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle");
  const setField = (fieldName, value) => setForm((prev) => ({ ...prev, [fieldName]: value }));
  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Please tell us your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = "Enter a valid email address";
    if (!/^(\+91[\-\s]?)?[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ""))) nextErrors.phone = "Enter a valid +91 mobile number";
    if (!form.message.trim()) nextErrors.message = "A line or two about your project helps";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };
  const submit = (evt) => { evt.preventDefault(); if (!validate()) return; setState("sending"); setTimeout(() => setState("done"), 1400); };
  const inputCls = (fieldName) => `w-full rounded-xl bg-white border-2 px-4 py-3.5 text-[#1A1A1A] placeholder:text-neutral-400 outline-none transition-all duration-300 ${errors[fieldName] ? "border-red-400" : "border-neutral-200 focus:border-[#FF6B1A] focus:shadow-[0_0_0_4px_rgba(255,107,26,.12)]"}`;
  const labelCls = "block text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#0B2545] mb-2";
  return (
    <>
      <PageBanner eyebrow="Contact Us" title="Let's Plan Your " gradWord="Build" desc="One form, one call, one free site visit — we reply within 24 hours, Mon–Sat." />
      <section className="bg-[#FAFAF8] py-20">
        <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-5 gap-10">
          <Reveal className="lg:col-span-3">
            <div className="bg-white rounded-3xl border border-neutral-100 shadow-2xl shadow-[#0B2545]/10 p-7 md:p-10 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-2 grad-warm" />
              <AnimatePresence mode="wait">
                {state === "done" ? (
                  <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="py-20 text-center">
                    <motion.svg viewBox="0 0 52 52" className="w-24 h-24 mx-auto">
                      <motion.circle cx="26" cy="26" r="24" fill="none" stroke="#FF6B1A" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7 }} />
                      <motion.path d="M14 27l8 8 16-17" fill="none" stroke="#FF6B1A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.6 }} />
                    </motion.svg>
                    <h3 className="font-display text-3xl text-[#0B2545] mt-7">Enquiry Received!</h3>
                    <p className="text-neutral-500 mt-3 max-w-sm mx-auto leading-relaxed">Dhanyavaad, {form.name.split(" ")[0]}! Our team will get back to you within <b className="text-[#FF6B1A]">24 hours</b> with a site-visit slot.</p>
                    <button onClick={() => { setState("idle"); setForm({ ...form, message: "" }); }} className="mt-8 text-xs font-extrabold uppercase tracking-widest text-[#FF6B1A] hover:text-[#C1440E] transition-colors cursor-pointer">← Send another enquiry</button>
                  </motion.div>
                ) : (
                  <motion.form key="form" exit={{ opacity: 0, y: -16 }} onSubmit={submit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="cf-name" className={labelCls}>Full Name *</label>
                        <input id="cf-name" value={form.name} onChange={(evt) => setField("name", evt.target.value)} placeholder="e.g. Rohan Kulkarni" className={inputCls("name")} />
                        {errors.name && <p className="text-red-500 text-xs font-bold mt-1.5">{errors.name}</p>}
                      </div>
                      <div>
                        <label htmlFor="cf-email" className={labelCls}>Email Address *</label>
                        <input id="cf-email" type="email" value={form.email} onChange={(evt) => setField("email", evt.target.value)} placeholder="you@company.in" className={inputCls("email")} />
                        {errors.email && <p className="text-red-500 text-xs font-bold mt-1.5">{errors.email}</p>}
                      </div>
                      <div>
                        <label htmlFor="cf-phone" className={labelCls}>Phone Number *</label>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 font-extrabold text-[#0B2545] text-sm">+91</span>
                          <input id="cf-phone" value={form.phone} onChange={(evt) => setField("phone", evt.target.value)} placeholder="98765 43210" className={`${inputCls("phone")} pl-14`} />
                        </div>
                        {errors.phone && <p className="text-red-500 text-xs font-bold mt-1.5">{errors.phone}</p>}
                      </div>
                      <div>
                        <label htmlFor="cf-city" className={labelCls}>City / Location</label>
                        <select id="cf-city" value={form.city} onChange={(evt) => setField("city", evt.target.value)} className={`${inputCls("city")} cursor-pointer`}>{CITIES.map((cityName) => (<option key={cityName}>{cityName}</option>))}</select>
                      </div>
                      <div>
                        <label htmlFor="cf-type" className={labelCls}>Project Type</label>
                        <select id="cf-type" value={form.type} onChange={(evt) => setField("type", evt.target.value)} className={`${inputCls("type")} cursor-pointer`}>{PROJECT_TYPES.map((typeItem) => (<option key={typeItem}>{typeItem}</option>))}</select>
                      </div>
                      <div>
                        <label htmlFor="cf-budget" className={labelCls}>Estimated Budget (₹)</label>
                        <select id="cf-budget" value={form.budget} onChange={(evt) => setField("budget", evt.target.value)} className={`${inputCls("budget")} cursor-pointer`}>{BUDGET_RANGES.map((rangeItem) => (<option key={rangeItem}>{rangeItem}</option>))}</select>
                      </div>
                      <div className="md:col-span-2">
                        <label htmlFor="cf-timeline" className={labelCls}>Preferred Timeline</label>
                        <select id="cf-timeline" value={form.timeline} onChange={(evt) => setField("timeline", evt.target.value)} className={`${inputCls("timeline")} cursor-pointer`}>{TIMELINES.map((timelineItem) => (<option key={timelineItem}>{timelineItem}</option>))}</select>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="cf-msg" className={labelCls}>Project Description *</label>
                      <textarea id="cf-msg" rows={5} value={form.message} onChange={(evt) => setField("message", evt.target.value)} placeholder="Plot size, floors, style, must-haves, vastu needs…" className={`${inputCls("message")} resize-none`} />
                      {errors.message && <p className="text-red-500 text-xs font-bold mt-1.5">{errors.message}</p>}
                    </div>
                    <div>
                      <span className={labelCls}>Site Plans / Reference Images (optional)</span>
                      <label className="flex items-center gap-4 rounded-xl border-2 border-dashed border-neutral-300 hover:border-[#FF6B1A] transition-colors px-5 py-4 cursor-pointer bg-[#FAFAF8]">
                        <svg viewBox="0 0 24 24" fill="none" stroke="#FF6B1A" strokeWidth="2" className="w-6 h-6 shrink-0"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m17 8-5-5-5 5" /><path d="M12 3v12" /></svg>
                        <span className="text-sm font-bold text-neutral-500 truncate">{fileName || "Upload PDF / JPG / PNG (max 10 MB)"}</span>
                        <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="hidden" onChange={(evt) => setFileName(evt.target.files && evt.target.files[0] ? evt.target.files[0].name : "")} />
                      </label>
                    </div>
                    <button type="submit" disabled={state === "sending"} className="w-full grad-btn text-white font-extrabold uppercase tracking-[0.25em] text-sm py-5 rounded-full disabled:opacity-70 cursor-pointer">
                      {state === "sending" ? (<span className="inline-flex items-center gap-3"><span className="w-5 h-5 border-[3px] border-white/40 border-t-white rounded-full animate-spin" /> Sending…</span>) : ("Send Enquiry →")}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
          <div className="lg:col-span-2 space-y-6">
            <Reveal delay={0.1}>
              <div className="rounded-3xl overflow-hidden border border-neutral-100 shadow-xl shadow-[#0B2545]/10 relative">
                <img src={IMG_MAP} alt="Nirmaan head office map — BKC Mumbai" className="w-full aspect-[4/3] object-cover" />
                <span className="absolute inset-0 m-auto w-5 h-5">
                  <span className="absolute inset-0 rounded-full bg-[#FF6B1A] animate-ping opacity-60" />
                  <span className="absolute inset-0 rounded-full bg-[#FF6B1A] border-2 border-white" />
                </span>
                <span className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#0B2545] text-white text-xs font-extrabold px-5 py-2.5 rounded-full shadow-xl whitespace-nowrap">901, Trade Crest, BKC, Mumbai</span>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="rounded-3xl bg-white border border-neutral-100 shadow-xl shadow-[#0B2545]/5 p-7 space-y-5">
                {[{ icon: "📞", label: "Call", value: "+91 9508919693", href: "tel:+91 9508919693" }, { icon: "✉️", label: "Email", value: "krishnajai442@gmail.com", href: "mailto:krishnajai442@gmail.com" }, { icon: "🕘", label: "Hours", value: "Mon–Sat · 9:30 AM – 7 PM IST" }].map((infoItem) => (
                  <div key={infoItem.label} className="flex items-center gap-4">
                    <span className="w-12 h-12 rounded-xl grad-primary grid place-items-center text-xl shrink-0">{infoItem.icon}</span>
                    <div>
                      <div className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-neutral-400">{infoItem.label}</div>
                      {infoItem.href ? <a href={infoItem.href} className="font-extrabold text-[#0B2545] hover:text-[#FF6B1A] transition-colors">{infoItem.value}</a> : <div className="font-extrabold text-[#0B2545]">{infoItem.value}</div>}
                    </div>
                  </div>
                ))}
                <a href="https://wa.me/919508919693?text=Hi%20Nirmaan%20Group%2C%20I%20want%20a%20consultation." target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 rounded-full text-white font-extrabold uppercase tracking-widest text-xs py-4 hover:-translate-y-1 hover:shadow-xl hover:shadow-green-600/30 transition-all" style={{ backgroundImage: "linear-gradient(135deg,#25D366,#128C7E)" }}>
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.7-1.3 1.3-1.9 1.4-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5.1-4.5-.1-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.4.2.5.8 1.9.8 2 .1.1.1.3 0 .5-.3.6-.7.9-.5 1.2.7 1.2 1.6 2 2.8 2.6.3.2.5.1.7-.1.2-.2.8-.9 1-1.2.2-.3.4-.2.6-.1.3.1 1.7.8 2 1 .3.1.5.2.5.4.1.1.1.6-.2 1.3Z" /></svg>
                  Chat on WhatsApp
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="rounded-3xl p-7 grad-warm text-white shadow-xl shadow-[#FF6B1A]/25">
                <div className="font-display text-xl">⚡ 72-Hour Promise</div>
                <p className="text-sm text-white/90 mt-2 leading-relaxed">Every enquiry gets a callback, a free site visit and a written BOQ estimate within 72 hours.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

/* ----------------------------------- APP ----------------------------------- */
export default function App() {
  const [route, setRoute] = useState({ name: "home", param: null });
  useEffect(() => { window.scrollTo({ top: 0 }); }, [route]);
  const navigate = (name, param) => setRoute({ name, param: param || null });
  const routeKey = `${route.name}-${route.param || "x"}`;

  let Page = HomePage;
  if (route.name === "about") Page = AboutPage;
  else if (route.name === "services") Page = ServicesPage;
  else if (route.name === "projects") Page = ProjectsPage;
  else if (route.name === "project") Page = () => <ProjectDetailPage id={route.param} />;
  else if (route.name === "materials") Page = MaterialsPage;
  else if (route.name === "insights") Page = InsightsPage;
  else if (route.name === "insight") Page = () => <InsightDetailPage slug={route.param} />;
  else if (route.name === "contact") Page = ContactPage;

  return (
    <RouterContext.Provider value={{ route, navigate }}>
      <div className="bg-[#FAFAF8] text-[#1A1A1A] antialiased selection:bg-[#FF6B1A] selection:text-white">
        <style>{`
          @import url('https://cdn.jsdelivr.net/fontsource/css/archivo-black@latest/index.css');
          @import url('https://cdn.jsdelivr.net/fontsource/css/inter@latest/index.css');
          .font-display { font-family: 'Archivo Black', 'Arial Black', sans-serif; }
          body, html { font-family: 'Inter', sans-serif; }
          ::-webkit-scrollbar { width: 10px; }
          ::-webkit-scrollbar-track { background: #FAFAF8; }
          ::-webkit-scrollbar-thumb { background: linear-gradient(#0B2545, #FF6B1A); border-radius: 8px; }
          .grad-primary { background-image: linear-gradient(120deg, #0B2545 0%, #16386b 55%, #FF6B1A 130%); }
          .grad-warm { background-image: linear-gradient(120deg, #C1440E, #FF6B1A 60%, #FFB347); }
          .grad-btn { background-image: linear-gradient(120deg, #0B2545 10%, #C1440E 55%, #FF6B1A 100%); background-size: 200% 100%; transition: background-position .5s ease, box-shadow .3s ease, transform .2s ease; }
          .grad-btn:hover { background-position: 95% 0; box-shadow: 0 14px 34px rgba(255,107,26,.35); transform: translateY(-2px); }
          .text-grad { background-image: linear-gradient(90deg, #FF6B1A, #FFB347); -webkit-background-clip: text; background-clip: text; color: transparent; }
          .text-grad-warm { background-image: linear-gradient(90deg, #C1440E, #FFB347); -webkit-background-clip: text; background-clip: text; color: transparent; }
          @keyframes marqueeScroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
          .marquee-track { animation: marqueeScroll 30s linear infinite; }
          .marquee-track:hover { animation-play-state: paused; }
          .noise::after { content: ""; position: absolute; inset: 0; pointer-events: none; opacity: .05;
            background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/></filter><rect width='140' height='140' filter='url(%23n)'/></svg>"); }
        `}</style>

        <TopBar />
        <Navbar />
        <AnimatePresence mode="wait">
          <motion.main key={routeKey} initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.45, ease: "easeOut" }}>
            <Page />
          </motion.main>
        </AnimatePresence>
        <Footer />
        <WhatsAppFloat />
      </div>
    </RouterContext.Provider>
  );
}
