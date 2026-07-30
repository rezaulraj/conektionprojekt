import {
  HiOutlineMagnifyingGlass, HiOutlineUserPlus, HiOutlineClock, HiOutlineUserGroup,
  HiOutlineShieldCheck, HiOutlineCalendarDays, HiOutlineDocumentText, HiOutlineBanknotes,
  HiOutlineChatBubbleLeftRight, HiOutlineGlobeAlt, HiOutlineClipboardDocumentList,
  HiOutlineAcademicCap, HiOutlineBolt, HiOutlineDocumentCheck, HiOutlineHandRaised,
} from "react-icons/hi2";
import {
  FaTractor, FaHeartPulse, FaIndustry, FaHelmetSafety, FaBellConcierge, FaOilWell,
  FaCartShopping, FaTruckFast, FaCarSide, FaGears, FaScrewdriverWrench,
} from "react-icons/fa6";

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "Global Talent", href: "#global-talent" },
  // { label: "Why Us", href: "#why-us" },
  { label: "Process", href: "#process" },
  // { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  // { label: "Contact", href: "#contact" },
];

export const HERO_STATS = [
  { value: 15, suffix: "+", label: "Years Experience" },
  { value: 12000, suffix: "+", label: "Candidates Placed", compact: true },
  { value: 30, suffix: "+", label: "Countries Reached" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
];

export const TRUSTED_SECTORS = [
  { label: "Agriculture", icon: FaTractor },
  { label: "Healthcare", icon: FaHeartPulse },
  { label: "Manufacturing", icon: FaIndustry },
  { label: "Construction", icon: FaHelmetSafety },
  { label: "Hospitality", icon: FaBellConcierge },
  { label: "Logistics", icon: FaTruckFast },
  { label: "Engineering", icon: FaGears },
  { label: "Retail", icon: FaCartShopping },
  { label: "Trade Skills", icon: FaScrewdriverWrench },
];

export const ABOUT_PILLARS = [
  "Executive Search",
  "Permanent Staffing",
  "International Recruitment",
  "Workforce Planning",
];

export const SERVICES = [
  { title: "Executive Search", icon: HiOutlineMagnifyingGlass, text: "Locating senior leaders who match your strategy, culture, and growth stage." },
  { title: "Permanent Recruitment", icon: HiOutlineUserPlus, text: "Full-cycle hiring for long-term roles across every level of your organisation." },
  { title: "Temporary Staffing", icon: HiOutlineClock, text: "Flexible, ready-to-deploy professionals for seasonal or short-term demand." },
  { title: "Bulk Hiring", icon: HiOutlineUserGroup, text: "High-volume sourcing pipelines built for large-scale workforce expansion." },
  { title: "Candidate Screening", icon: HiOutlineShieldCheck, text: "Rigorous background, reference, and competency verification for every hire." },
  { title: "Trade Testing", icon: FaScrewdriverWrench, text: "On-site and simulated skill assessments for technical and trade roles." },
  { title: "Interview Coordination", icon: HiOutlineCalendarDays, text: "Scheduling, panels, and logistics handled end-to-end across time zones." },
  { title: "Visa Documentation", icon: HiOutlineDocumentText, text: "Work-permit and visa processing managed with full regulatory compliance." },
  { title: "Payroll Support", icon: HiOutlineBanknotes, text: "Accurate, on-time payroll administration for placed and deployed staff." },
  { title: "HR Consulting", icon: HiOutlineChatBubbleLeftRight, text: "Strategic advisory on structure, policy, and workforce planning." },
  { title: "Remote Workforce", icon: HiOutlineGlobeAlt, text: "Distributed teams sourced, vetted, and supported across borders." },
  { title: "Project-Based Hiring", icon: HiOutlineClipboardDocumentList, text: "Scoped teams assembled and deployed for fixed-term project delivery." },
];

// Unsplash photo IDs (all published under the Unsplash License — free to use,
// no attribution required). Swap the ID to change a photo anywhere it's used.
export const IMG = {
  hero: "1521791136064-7986c2920216",
  about: "1758873269317-51888e824b28",
  finalCta: "1758873269276-9518d0cb4a0b",
};

export const unsplash = (id, w = 1600, q = 75) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const INDUSTRIES = [
  {
    label: "Agriculture",
    icon: FaTractor,
    img: "1533062618053-d51e617307ec",
    roles: ["Farm Supervisors", "Harvest Technicians", "Equipment Operators"],
  },
  {
    label: "Healthcare",
    icon: FaHeartPulse,
    img: "1551601651-09492b5468b6",
    roles: ["Registered Nurses", "Care Assistants", "Medical Technicians"],
  },
  {
    label: "Construction",
    icon: FaHelmetSafety,
    img: "1553946550-4b8f3eea5451",
    roles: ["Site Engineers", "Foremen", "Skilled Tradespeople"],
  },
  {
    label: "Manufacturing",
    icon: FaIndustry,
    img: "1742535035779-089b7d31cb4d",
    roles: ["Production Operators", "Quality Inspectors", "Line Supervisors"],
  },
  {
    label: "Hospitality",
    icon: FaBellConcierge,
    img: "1760169799369-2b8574466735",
    roles: ["Chefs", "Front Office Staff", "Housekeeping Leads"],
  },
  {
    label: "Oil & Gas",
    icon: FaOilWell,
    img: "1516937941344-00b4e0337589",
    roles: ["Rig Operators", "HSE Officers", "Pipeline Technicians"],
  },
  {
    label: "Retail",
    icon: FaCartShopping,
    img: "1441986300917-64674bd600d8",
    roles: ["Store Managers", "Merchandisers", "Sales Associates"],
  },
  {
    label: "Logistics",
    icon: FaTruckFast,
    img: "1694885156873-6a0823e14848",
    roles: ["Fleet Coordinators", "Warehouse Leads", "Dispatch Officers"],
  },
  {
    label: "Automotive",
    icon: FaCarSide,
    img: "1632733711679-529326f6db12",
    roles: ["Technicians", "Assembly Operators", "Parts Specialists"],
  },
];

export const PROCESS_STEPS = [
  { title: "Requirement Analysis", text: "We define role scope, competencies, and cultural fit with your team." },
  { title: "Talent Sourcing", text: "Our network and channels surface qualified candidates across regions." },
  { title: "Candidate Screening", text: "Profiles are verified for experience, credentials, and references." },
  { title: "Interviews", text: "Structured interviews are coordinated between you and shortlisted talent." },
  { title: "Skill Assessment", text: "Trade tests and practical evaluations confirm hands-on capability." },
  { title: "Documentation", text: "Contracts, visas, and compliance paperwork are prepared and filed." },
  { title: "Deployment", text: "Candidates are mobilised and onboarded into your operation." },
  { title: "After Placement Support", text: "We stay engaged to resolve issues and support retention." },
];

export const WHY_US = [
  { title: "Industry Expertise", icon: HiOutlineAcademicCap, text: "Consultants who understand the technical demands of your sector." },
  { title: "Fast Hiring Process", icon: HiOutlineBolt, text: "Streamlined workflows that shorten time-to-deployment." },
  { title: "Verified Candidates", icon: HiOutlineShieldCheck, text: "Every profile is screened, tested, and reference-checked." },
  { title: "Transparent Communication", icon: HiOutlineChatBubbleLeftRight, text: "Clear updates at every stage, with no hidden surprises." },
  { title: "Dedicated Recruiters", icon: HiOutlineUserGroup, text: "A named consultant who owns your requirement from start to finish." },
  { title: "Global Talent Pool", icon: HiOutlineGlobeAlt, text: "Access to sourcing networks across four continents." },
  { title: "Compliance Support", icon: HiOutlineDocumentCheck, text: "Documentation handled to local and international standard." },
  { title: "Long-Term Partnership", icon: HiOutlineHandRaised, text: "We measure success by retention, not just placement." },
];

export const METRICS = [
  { value: 12000, suffix: "+", label: "Candidates Placed" },
  { value: 700, suffix: "+", label: "Hiring Partners" },
  { value: 30, suffix: "+", label: "Countries Served" },
  { value: 98, suffix: "%", label: "Retention Rate" },
];

export const TESTIMONIALS = [
  { name: "Amara Osei", company: "Head of Operations, Kestrel Foods", rating: 5, text: "ConektionProjekt sourced and mobilised forty production staff in under six weeks, fully documented and ready to work." },
  { name: "Daniel Cruz", company: "HR Director, Vantage Build Co.", rating: 5, text: "Their screening is thorough. Every candidate arrived exactly as briefed, with skills verified before deployment." },
  { name: "Priya Nair", company: "COO, Meridian Health Group", rating: 5, text: "We needed specialised clinical staff across three countries. The process was transparent from sourcing to onboarding." },
  { name: "Tomas Berg", company: "Plant Manager, Norrfrost Logistics", rating: 5, text: "A dedicated consultant, honest timelines, and candidates who were genuinely ready for the role on day one." },
];

export const FAQS = [
  { q: "How long does recruitment take?", a: "Most permanent roles are filled within two to six weeks depending on seniority and location. Bulk hiring timelines are agreed upfront and scoped around your deployment date." },
  { q: "Which industries do you specialize in?", a: "We recruit across agriculture, healthcare, construction, manufacturing, hospitality, oil and gas, retail, logistics, and automotive, with consultants dedicated to each sector." },
  { q: "Do you recruit internationally?", a: "Yes. We source across Europe, the Middle East, Asia, and Africa, and manage cross-border documentation and visa processing in-house." },
  { q: "How do you screen candidates?", a: "Every candidate passes background verification, reference checks, and where relevant, a hands-on trade or competency assessment before being shortlisted." },
  { q: "Can you handle large hiring projects?", a: "Bulk and project-based hiring is one of our core services, with sourcing pipelines built to deliver dozens or hundreds of vetted candidates on schedule." },
  { q: "What documentation do you provide?", a: "We prepare contracts, work permits, visa filings, and compliance records, and keep the full set on file for your audit and reference." },
];

export const REGIONS = [
  { name: "Europe", top: "26%", left: "48%", count: "3,400+", countries: ["GB", "DE", "FR", "ES", "IT", "PL", "NL"] },
  { name: "Middle East", top: "45%", left: "58%", count: "4,150+", countries: ["AE", "SA", "QA", "OM", "KW", "BH"] },
  { name: "Asia", top: "40%", left: "76%", count: "3,900+", countries: ["IN", "PH", "BD", "VN", "ID", "MY", "TH"] },
  { name: "Africa", top: "62%", left: "50%", count: "2,600+", countries: ["KE", "NG", "ZA", "EG", "GH", "TZ"] },
];
