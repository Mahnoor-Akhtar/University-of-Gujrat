import { useState, useEffect, useRef } from "react";
import { Search, User, Menu, X, ChevronDown, ArrowRight, BookOpen, GraduationCap, FlaskConical, Globe, Users, Building2, Award, Laptop, Library, Dumbbell, Home, Phone, Mail, MapPin, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import uogLogo from "@/assets/uog-logo.svg";

const megaMenuData: Record<string, { columns: { title: string; links: { label: string; href: string; icon?: any; desc?: string }[] }[]; featured?: { title: string; desc: string; href: string; tag?: string } }> = {
  Academics: {
    columns: [
      {
        title: "Programs",
        links: [
          { label: "Undergraduate", href: "/undergraduate", icon: BookOpen, desc: "Bachelor's degrees" },
          { label: "Graduate", href: "/graduate", icon: GraduationCap, desc: "Master's programs" },
          { label: "PhD Programs", href: "/phd-programs", icon: Award, desc: "Doctoral research" },
          { label: "Online Learning", href: "/online-learning", icon: Laptop, desc: "Distance education" },
        ],
      },
      {
        title: "Faculties",
        links: [
          { label: "Engineering & Technology", href: "/faculty/engineering" },
          { label: "Sciences", href: "/faculty/sciences" },
          { label: "Arts & Social Sciences", href: "/faculty/arts" },
          { label: "Business Administration", href: "/faculty/business" },
          { label: "Medicine & Health", href: "/faculty/medicine" },
          { label: "Law", href: "/faculty/law" },
        ],
      },
      {
        title: "Resources",
        links: [
          { label: "Academic Calendar", href: "/academic-calendar" },
          { label: "Exam Schedule", href: "/exam-schedule" },
          { label: "Student Handbook", href: "/student-handbook" },
          { label: "Faculty Directory", href: "/faculty-directory" },
        ],
      },
    ],
    featured: { title: "Fall 2024 Admissions", desc: "Applications are now open for all undergraduate and graduate programs.", href: "#", tag: "New" },
  },
  Admissions: {
    columns: [
      {
        title: "Apply",
        links: [
          { label: "How to Apply", href: "/how-to-apply", icon: ArrowRight, desc: "Step-by-step guide" },
          { label: "Eligibility Criteria", href: "/eligibility", icon: Award, desc: "Requirements" },
          { label: "Fee Structure", href: "/fee-structure", icon: BookOpen, desc: "Tuition & costs" },
          { label: "Scholarships", href: "/scholarships", icon: GraduationCap, desc: "Financial aid" },
        ],
      },
      {
        title: "Information",
        links: [
          { label: "Important Dates", href: "/important-dates" },
          { label: "Merit Lists", href: "/merit-lists" },
          { label: "Transfer Students", href: "/transfer-students" },
          { label: "International Students", href: "/international-students" },
          { label: "FAQs", href: "/faqs" },
        ],
      },
    ],
    featured: { title: "Virtual Campus Tour", desc: "Explore our beautiful campus from anywhere in the world.", href: "https://youtu.be/JSyP38enaqc?si=Z-swMkgfWukN-AIJ" },
  },
  Research: {
    columns: [
      {
        title: "Research Areas",
        links: [
          { label: "AI & Computing", href: "/research/ai-computing", icon: Laptop, desc: "Machine learning & data" },
          { label: "Biotechnology", href: "/research/biotechnology", icon: FlaskConical, desc: "Life sciences" },
          { label: "Engineering", href: "/research/engineering", icon: Building2, desc: "Applied research" },
          { label: "Social Sciences", href: "/research/social-sciences", icon: Globe, desc: "Policy & society" },
        ],
      },
      {
        title: "For Researchers",
        links: [
          { label: "Research Centers", href: "/research/centers" },
          { label: "Publications", href: "/research/publications" },
          { label: "Funding & Grants", href: "/research/funding" },
          { label: "Collaborations", href: "/research/collaborations" },
          { label: "Research Ethics", href: "/research/ethics" },
        ],
      },
    ],
  },
  "Campus Life": {
    columns: [
      {
        title: "Student Experience",
        links: [
          { label: "Student Societies", href: "/campus/societies", icon: Users, desc: "Clubs & organizations" },
          { label: "Sports & Recreation", href: "/campus/sports", icon: Dumbbell, desc: "Athletics & fitness" },
          { label: "Library", href: "/campus/library", icon: Library, desc: "Resources & study" },
          { label: "Hostels", href: "/campus/hostels", icon: Home, desc: "On-campus housing" },
        ],
      },
      {
        title: "Services",
        links: [
          { label: "Transport", href: "/campus/transport" },
          { label: "Health Center", href: "/campus/health" },
          { label: "Career Services", href: "/campus/careers" },
          { label: "IT Support", href: "/campus/it-support" },
          { label: "Cafeteria", href: "/campus/cafeteria" },
        ],
      },
    ],
    featured: { title: "Campus Events", desc: "Check out upcoming events, workshops, and cultural activities.", href: "#", tag: "This Week" },
  },
};

const topNavLinks = [
  { label: "Home", href: "/" },
];

const megaKeys = Object.keys(megaMenuData);

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMouseEnter = (key: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMenu(key);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveMenu(null), 200);
  };

  const handlePanelEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  return (
    <>
      {/* Main navbar */}
      <motion.header
        ref={navRef}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed z-50 transition-all duration-500 ${
          scrolled
            ? "top-3 left-4 right-4 bg-primary-foreground/98 backdrop-blur-xl shadow-[0_8px_32px_hsl(225_65%_18%/0.12)] border border-border/60 rounded-2xl"
            : "top-0 left-0 right-0 bg-navy-dark/90 backdrop-blur-md"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center group flex-shrink-0">
              <div className={`relative transition-all duration-300 ${scrolled ? "" : "drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)]"}`}>
                <img src={uogLogo} alt="University of Gujrat" className="w-44 h-28 object-contain" />
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center">
              {topNavLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`relative px-4 py-2 text-[13px] font-semibold font-body transition-colors duration-200 rounded-lg group ${
                    scrolled ? "text-foreground/70 hover:text-navy" : "text-primary-foreground hover:text-orange-light"
                  }`}
                >
                  {link.label}
                  <span className={`absolute bottom-0.5 left-4 right-4 h-0.5 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left ${
                    scrolled ? "bg-orange" : "bg-orange-light"
                  }`} />
                </Link>
              ))}

              {megaKeys.map((key) => (
                <div
                  key={key}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(key)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    className={`relative px-4 py-2 text-[13px] font-semibold font-body transition-all duration-200 rounded-lg inline-flex items-center gap-1 group ${
                      activeMenu === key
                        ? scrolled ? "text-navy bg-muted" : "text-primary-foreground bg-primary-foreground/10"
                        : scrolled ? "text-foreground/70 hover:text-navy" : "text-primary-foreground hover:text-orange-light"
                    }`}
                  >
                    {key}
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeMenu === key ? "rotate-180" : ""}`} />
                    <span className={`absolute bottom-0.5 left-4 right-4 h-0.5 rounded-full transition-transform duration-300 origin-left ${
                      activeMenu === key ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    } ${scrolled ? "bg-orange" : "bg-orange-light"}`} />
                  </button>
                </div>
              ))}
            </nav>

            {/* Right actions */}
            <div className="hidden lg:flex items-center gap-2">
              <Link to="/login" className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 ${
                scrolled
                  ? "text-foreground/50 hover:text-navy hover:bg-muted"
                  : "text-primary-foreground hover:text-orange-light hover:bg-primary-foreground/10"
              }`}>
                <User className="w-4 h-4" />
              </Link>
              <Link
                to="/login?tab=register"
                className={`ml-1 px-5 py-2 rounded-full text-[13px] font-bold font-body transition-all duration-300 ${
                  scrolled
                    ? "bg-orange text-primary-foreground hover:bg-orange-dark shadow-[0_2px_12px_hsl(24_95%_53%/0.3)]"
                    : "bg-orange text-primary-foreground hover:bg-orange-dark shadow-[0_2px_16px_hsl(24_95%_53%/0.4)]"
                }`}
              >
                Apply Now
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              className={`lg:hidden w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                scrolled ? "text-foreground bg-muted" : "text-primary-foreground bg-primary-foreground/10"
              }`}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mega Menu Panel (Desktop) */}
        <AnimatePresence>
          {activeMenu && megaMenuData[activeMenu] && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute left-0 right-0 top-full hidden lg:block"
              onMouseEnter={handlePanelEnter}
              onMouseLeave={handleMouseLeave}
            >
              <div className={`border-b shadow-2xl ${
                scrolled
                  ? "bg-primary-foreground border-border"
                  : "bg-primary-foreground border-border rounded-b-2xl"
              }`}>
                {/* Orange accent line */}
                <div className="h-0.5 bg-gradient-to-r from-transparent via-orange to-transparent" />
                <div className="container mx-auto px-6 py-8">
                  <div className="flex gap-8">
                    {/* Columns */}
                    <div className="flex-1 grid grid-cols-3 gap-8">
                      {megaMenuData[activeMenu].columns.map((col, ci) => (
                        <div key={ci}>
                          <h4 className="text-[10px] font-bold text-orange-dark uppercase tracking-[0.2em] mb-4 font-body">
                            {col.title}
                          </h4>
                          <ul className="space-y-1">
                            {col.links.map((link) => (
                              <li key={link.label}>
                                <a
                                  href={link.href}
                                  className="flex items-start gap-3 px-3 py-2.5 rounded-xl text-foreground hover:bg-muted/80 transition-all duration-200 group"
                                >
                                  {link.icon && (
                                    <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center flex-shrink-0 group-hover:bg-orange/10 group-hover:shadow-sm transition-all duration-200">
                                      <link.icon className="w-4 h-4 text-navy group-hover:text-orange-dark transition-colors" />
                                    </div>
                                  )}
                                  <div>
                                    <span className="text-sm font-semibold font-body block group-hover:text-navy transition-colors">{link.label}</span>
                                    {link.desc && <span className="text-[11px] text-muted-foreground font-body">{link.desc}</span>}
                                  </div>
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    {/* Featured card */}
                    {megaMenuData[activeMenu].featured && (
                      <div className="w-64 flex-shrink-0">
                        <a
                          href={megaMenuData[activeMenu].featured!.href}
                          className="block h-full rounded-2xl bg-gradient-to-br from-navy to-navy-light p-6 text-primary-foreground hover:shadow-navy transition-all duration-300 group relative overflow-hidden"
                        >
                          {/* Decorative glow */}
                          <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-orange/20 blur-2xl group-hover:bg-orange/30 transition-colors" />
                          {megaMenuData[activeMenu].featured!.tag && (
                            <span className="relative inline-block text-[10px] font-bold uppercase tracking-wider bg-orange/20 text-orange-light px-2.5 py-1 rounded-full mb-3 border border-orange/20">
                              {megaMenuData[activeMenu].featured!.tag}
                            </span>
                          )}
                          <h5 className="relative text-base font-display font-bold mb-2">{megaMenuData[activeMenu].featured!.title}</h5>
                          <p className="relative text-xs text-primary-foreground/50 font-body leading-relaxed mb-4">
                            {megaMenuData[activeMenu].featured!.desc}
                          </p>
                          <span className="relative inline-flex items-center gap-1 text-xs font-semibold text-orange-light group-hover:text-orange transition-colors font-body">
                            Learn more <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                          </span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className={`lg:hidden overflow-hidden max-h-[80vh] overflow-y-auto ${
                scrolled ? "bg-primary-foreground border-t border-border" : "bg-navy-dark/95 backdrop-blur-md"
              }`}
            >
              <div className="container mx-auto px-4 py-4 flex flex-col gap-0.5">
                {topNavLinks.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className={`px-4 py-3 rounded-xl text-sm font-medium ${
                      scrolled ? "text-foreground/70 hover:bg-muted" : "text-primary-foreground/80 hover:bg-primary-foreground/10"
                    }`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </motion.a>
                ))}

                {megaKeys.map((key, i) => (
                  <div key={key}>
                    <motion.button
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: (topNavLinks.length + i) * 0.04 }}
                      onClick={() => setMobileExpanded(mobileExpanded === key ? null : key)}
                      className={`w-full px-4 py-3 rounded-xl text-sm font-medium flex items-center justify-between ${
                        scrolled ? "text-foreground/70 hover:bg-muted" : "text-primary-foreground/80 hover:bg-primary-foreground/10"
                      }`}
                    >
                      {key}
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileExpanded === key ? "rotate-180" : ""}`} />
                    </motion.button>

                    <AnimatePresence>
                      {mobileExpanded === key && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="pl-4 pb-2">
                            {megaMenuData[key].columns.map((col, ci) => (
                              <div key={ci} className="mb-3">
                                <p className={`text-[10px] font-bold uppercase tracking-[0.15em] px-4 py-1.5 ${
                                  scrolled ? "text-orange-dark" : "text-orange-light/60"
                                }`}>{col.title}</p>
                                {col.links.map((link) => (
                                  <a
                                    key={link.label}
                                    href={link.href}
                                    className={`block px-4 py-2 text-[13px] rounded-lg ${
                                      scrolled ? "text-foreground/60 hover:bg-muted hover:text-navy" : "text-primary-foreground/60 hover:bg-primary-foreground/10 hover:text-primary-foreground"
                                    }`}
                                    onClick={() => setMobileOpen(false)}
                                  >
                                    {link.label}
                                  </a>
                                ))}
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}

                <div className="h-px bg-primary-foreground/10 my-2" />

                <Link
                  to="/login?tab=register"
                  className="text-center px-6 py-3 rounded-xl text-sm font-bold bg-orange text-primary-foreground hover:bg-orange-dark transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  Apply Now
                </Link>

                <Link
                  to="/login"
                  className={`text-center px-6 py-3 rounded-xl text-sm font-semibold ${
                    scrolled ? "bg-muted text-navy" : "bg-primary-foreground/10 text-primary-foreground"
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  Student Portal
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
};

export default Navbar;
