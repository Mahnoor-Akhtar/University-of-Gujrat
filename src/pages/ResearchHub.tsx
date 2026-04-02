import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Laptop, FlaskConical, Building2, Globe, BookOpen, Award, Users, Shield, FileText } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import researchHero from "@/assets/research-hero.jpg";
import techLab from "@/assets/tech-lab.jpg";
import studentsStudy from "@/assets/students-study.jpg";

const areas = [
  { title: "AI & Computing", desc: "Machine learning, data science, natural language processing, and computer vision research.", icon: Laptop, href: "/research/ai-computing", color: "bg-blue-500/10 text-blue-600" },
  { title: "Biotechnology", desc: "Genomics, molecular biology, pharmaceutical sciences, and agricultural biotech.", icon: FlaskConical, href: "/research/biotechnology", color: "bg-green-500/10 text-green-600" },
  { title: "Engineering", desc: "Renewable energy, materials science, robotics, and sustainable infrastructure.", icon: Building2, href: "/research/engineering", color: "bg-amber-500/10 text-amber-600" },
  { title: "Social Sciences", desc: "Public policy, economic development, education reform, and cultural studies.", icon: Globe, href: "/research/social-sciences", color: "bg-violet-500/10 text-violet-600" },
];

const stats = [
  { value: "500+", label: "Published Papers" },
  { value: "PKR 850M", label: "Research Funding" },
  { value: "12", label: "Research Centers" },
  { value: "45+", label: "International Partners" },
];

const resources = [
  { label: "Research Centers", href: "/research/centers", icon: Building2, desc: "12 interdisciplinary research facilities" },
  { label: "Publications", href: "/research/publications", icon: BookOpen, desc: "Peer-reviewed journals & papers" },
  { label: "Funding & Grants", href: "/research/funding", icon: Award, desc: "Grant programs & financial support" },
  { label: "Collaborations", href: "/research/collaborations", icon: Users, desc: "International & industry partnerships" },
  { label: "Research Ethics", href: "/research/ethics", icon: Shield, desc: "IRB guidelines & compliance" },
];

const highlights = [
  { title: "HEC Best Research University Award 2023", desc: "Recognized for outstanding research contributions in engineering and technology." },
  { title: "Joint PhD Program with University of Manchester", desc: "Collaborative doctoral program in AI and machine learning launched." },
  { title: "PKR 120M Grant for Clean Energy Research", desc: "Funded by HEC for renewable energy solutions in rural Pakistan." },
  { title: "15 Patents Filed in 2023", desc: "Faculty innovations in biotech, software, and engineering materials." },
];

const ResearchHub = () => (
  <div className="min-h-screen bg-background">
    <Navbar />

    {/* Hero */}
    <section className="relative pt-28 pb-20 overflow-hidden">
      <div className="absolute inset-0">
        <img src={researchHero} alt="Research laboratory" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy-dark/80 backdrop-blur-sm" />
      </div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Innovation Hub</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Research & Innovation</h1>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">Pushing boundaries through cutting-edge research that transforms lives and communities.</p>
        </motion.div>
      </div>
    </section>

    {/* Stats */}
    <section className="container mx-auto px-4 md:px-6 -mt-10 relative z-20 mb-16">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="text-center rounded-2xl border border-border bg-card p-6 shadow-sm">
            <p className="text-2xl md:text-3xl font-display font-bold text-orange">{s.value}</p>
            <p className="text-sm text-muted-foreground mt-1 font-body">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>

    {/* Research Areas */}
    <section className="container mx-auto px-4 md:px-6 pb-20">
      <div className="text-center mb-12">
        <span className="text-xs font-bold text-orange uppercase tracking-[0.2em] font-body">Focus Areas</span>
        <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mt-2">Research Domains</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {areas.map((a, i) => (
          <motion.div key={a.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
            <Link to={a.href} className="flex items-start gap-5 rounded-2xl border border-border bg-card p-6 hover:shadow-lg transition-shadow group">
              <div className={`w-12 h-12 rounded-xl ${a.color} flex items-center justify-center flex-shrink-0`}>
                <a.icon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-display font-bold text-foreground mb-2 group-hover:text-orange transition-colors">{a.title}</h3>
                <p className="text-sm text-muted-foreground font-body">{a.desc}</p>
              </div>
              <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-orange transition-colors mt-1 flex-shrink-0" />
            </Link>
          </motion.div>
        ))}
      </div>
    </section>

    {/* Images */}
    <section className="container mx-auto px-4 md:px-6 pb-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 rounded-2xl overflow-hidden">
        <img src={techLab} alt="Technology lab" className="w-full h-64 md:h-80 object-cover rounded-2xl" />
        <img src={studentsStudy} alt="Research study" className="w-full h-64 md:h-80 object-cover rounded-2xl" />
      </div>
    </section>

    {/* Highlights */}
    <section className="bg-muted/30 py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-orange uppercase tracking-[0.2em] font-body">Achievements</span>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mt-2">Research Highlights</h2>
        </div>
        <div className="max-w-3xl mx-auto space-y-4">
          {highlights.map((h, i) => (
            <motion.div key={h.title} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
              className="flex items-start gap-4 rounded-xl border border-border bg-card p-5">
              <Award className="w-5 h-5 text-orange flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-display font-bold text-foreground">{h.title}</h3>
                <p className="text-sm text-muted-foreground font-body mt-1">{h.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Resources */}
    <section className="container mx-auto px-4 md:px-6 py-20">
      <div className="text-center mb-12">
        <span className="text-xs font-bold text-orange uppercase tracking-[0.2em] font-body">For Researchers</span>
        <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mt-2">Resources & Support</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {resources.map((r, i) => (
          <motion.div key={r.label} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}>
            <Link to={r.href} className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 hover:shadow-md transition-shadow group">
              <div className="w-10 h-10 rounded-lg bg-orange/10 flex items-center justify-center flex-shrink-0">
                <r.icon className="w-5 h-5 text-orange" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-display font-bold text-foreground group-hover:text-orange transition-colors">{r.label}</h3>
                <p className="text-xs text-muted-foreground font-body">{r.desc}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-orange transition-colors flex-shrink-0" />
            </Link>
          </motion.div>
        ))}
      </div>
    </section>

    <Footer hideVC />
  </div>
);

export default ResearchHub;
