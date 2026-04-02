import { motion } from "framer-motion";
import { Handshake, Globe, Flag, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";

const international = [
  { university: "University of Leeds", country: "United Kingdom", type: "Faculty Exchange & Joint Research", since: "2018" },
  { university: "Technical University of Munich", country: "Germany", type: "PhD Scholarships & Research", since: "2019" },
  { university: "University of Malaya", country: "Malaysia", type: "Student Exchange & Joint Publications", since: "2017" },
  { university: "Istanbul Technical University", country: "Turkey", type: "Engineering Research Collaboration", since: "2020" },
  { university: "Kunming University of Science", country: "China", type: "Joint Labs & Faculty Training", since: "2019" },
  { university: "University of Wollongong", country: "Australia", type: "Research Grants & Conference Support", since: "2021" },
];

const national = [
  { institution: "COMSATS University", focus: "AI & Data Science Research" },
  { institution: "NUST Islamabad", focus: "Engineering & Technology Projects" },
  { institution: "LUMS Lahore", focus: "Social Sciences & Policy Research" },
  { institution: "PCSIR Labs", focus: "Applied Chemistry & Material Sciences" },
  { institution: "National Institute of Health", focus: "Public Health Research" },
];

const industry = [
  { company: "PTCL", focus: "IoT & Smart Campus Projects" },
  { company: "Engro Corporation", focus: "Chemical Engineering Research" },
  { company: "Jazz (VEON)", focus: "Digital Literacy Programs" },
  { company: "Nestle Pakistan", focus: "Food Science & Quality Analysis" },
];

const Collaborations = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="relative pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0"><img src={programsHero} alt="" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" /></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">For Researchers</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Collaborations</h1>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">Building global partnerships for impactful research and innovation.</p>
        </motion.div>
      </div>
    </section>
    <section className="container mx-auto px-4 md:px-6 py-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-xl font-display font-bold text-foreground mb-6 flex items-center gap-2"><Globe className="w-5 h-5 text-orange" /> International Partners</h2>
        <div className="overflow-x-auto rounded-2xl border border-border bg-card mb-14">
          <table className="w-full">
            <thead><tr className="border-b border-border bg-muted/50">
              <th className="text-left px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">University</th>
              <th className="text-left px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Country</th>
              <th className="text-left px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Collaboration Type</th>
              <th className="text-right px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Since</th>
            </tr></thead>
            <tbody>{international.map((p, i) => (
              <tr key={i} className="border-b border-border/50 last:border-0 hover:bg-muted/30 transition-colors">
                <td className="px-5 py-3.5 text-sm font-semibold text-foreground font-body">{p.university}</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground font-body">{p.country}</td>
                <td className="px-5 py-3.5 text-xs text-muted-foreground font-body">{p.type}</td>
                <td className="px-5 py-3.5 text-sm text-orange font-bold font-body text-right">{p.since}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        <h2 className="text-xl font-display font-bold text-foreground mb-6 flex items-center gap-2"><Flag className="w-5 h-5 text-orange" /> National Collaborations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-14">
          {national.map((n, i) => (
            <motion.div key={n.institution} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
              className="bg-card rounded-xl border border-border px-5 py-4">
              <h3 className="text-sm font-semibold text-foreground font-body">{n.institution}</h3>
              <p className="text-xs text-muted-foreground font-body">{n.focus}</p>
            </motion.div>
          ))}
        </div>
        <h2 className="text-xl font-display font-bold text-foreground mb-6 flex items-center gap-2"><Handshake className="w-5 h-5 text-orange" /> Industry Partners</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {industry.map((ind, i) => (
            <motion.div key={ind.company} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
              className="bg-card rounded-xl border border-border px-5 py-4">
              <h3 className="text-sm font-semibold text-foreground font-body">{ind.company}</h3>
              <p className="text-xs text-muted-foreground font-body">{ind.focus}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
    <Footer hideVC />
  </div>
);

export default Collaborations;
