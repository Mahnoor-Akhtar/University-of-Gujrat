import { motion } from "framer-motion";
import { Briefcase, Users, TrendingUp, Calendar } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";
import convocation from "@/assets/convocation.jpg";

const services = [
  { title: "Career Counseling", desc: "One-on-one sessions with career advisors to explore career paths and set professional goals.", icon: Users },
  { title: "Resume & Interview Prep", desc: "Workshops on CV writing, cover letters, and mock interview sessions with industry professionals.", icon: Briefcase },
  { title: "Job Placement", desc: "Direct placement support with 200+ partner companies across Pakistan and abroad.", icon: TrendingUp },
  { title: "Internship Program", desc: "Facilitated internship placements with top firms during summer and semester breaks.", icon: Calendar },
];

const stats = [
  { label: "Placement Rate", value: "78%" },
  { label: "Partner Companies", value: "200+" },
  { label: "Career Fairs/Year", value: "4" },
  { label: "Alumni Network", value: "50,000+" },
];

const recruiters = ["Systems Limited", "Netsol Technologies", "Jazz", "Nestlé Pakistan", "Engro Corporation", "Habib Bank", "National Bank", "PTCL", "Descon Engineering", "Packages Limited"];

const CareerServices = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="relative pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0"><img src={programsHero} alt="" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" /></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Services</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Career Services</h1>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">Preparing students for successful careers through guidance, training, and placement.</p>
        </motion.div>
      </div>
    </section>
    <section className="container mx-auto px-4 md:px-6 py-12">
      <motion.img initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} src={convocation} alt="Career fair" className="w-full h-64 object-cover rounded-2xl" />
    </section>
    <section className="container mx-auto px-4 md:px-6 pb-16">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="text-center rounded-2xl border border-border bg-card p-6">
            <p className="text-2xl md:text-3xl font-display font-bold text-orange">{s.value}</p>
            <p className="text-sm text-muted-foreground mt-1 font-body">{s.label}</p>
          </motion.div>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        {services.map((s, i) => (
          <motion.div key={s.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-border bg-card p-6">
            <s.icon className="w-5 h-5 text-orange mb-3" />
            <h3 className="text-base font-display font-bold text-foreground mb-2">{s.title}</h3>
            <p className="text-sm text-muted-foreground font-body">{s.desc}</p>
          </motion.div>
        ))}
      </div>
      <h2 className="text-2xl font-display font-bold text-foreground mb-6">Top Recruiters</h2>
      <div className="flex flex-wrap gap-3">
        {recruiters.map((r) => <span key={r} className="px-4 py-2 rounded-full bg-muted text-sm font-body text-foreground/80 border border-border">{r}</span>)}
      </div>
    </section>
    <Footer hideVC />
  </div>
);

export default CareerServices;
