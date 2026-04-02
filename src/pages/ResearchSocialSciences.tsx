import { motion } from "framer-motion";
import { Globe, Users, BookOpen, BarChart3 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";

const areas = [
  { title: "Public Policy Analysis", desc: "Evaluating government policies on education, health, and economic development in Pakistan.", lead: "Dr. Imran Shah" },
  { title: "Gender & Development Studies", desc: "Research on women empowerment, gender equality, and social inclusion in rural communities.", lead: "Dr. Zainab Bibi" },
  { title: "Migration & Diaspora Studies", desc: "Studying patterns of internal and international migration and their socioeconomic impacts.", lead: "Dr. Tariq Nadeem" },
  { title: "Education Policy Research", desc: "Curriculum reform, teacher training effectiveness, and access to quality education.", lead: "Dr. Samina Ashraf" },
  { title: "Political Economy of South Asia", desc: "Analyzing economic policies, trade relations, and governance structures in the region.", lead: "Dr. Faisal Mehmood" },
  { title: "Community Psychology", desc: "Mental health awareness, substance abuse prevention, and community well-being programs.", lead: "Dr. Nadia Parveen" },
];

const projects = [
  { title: "Impact of Digital Literacy on Rural Youth Employment", funding: "HEC / PKR 3.1M", year: "2024-2026" },
  { title: "Social Media and Political Participation in Pakistan", funding: "UoG Internal / PKR 0.8M", year: "2024-2025" },
  { title: "Climate Change Adaptation in Farming Communities", funding: "UNDP / PKR 5.5M", year: "2023-2026" },
  { title: "Mental Health Services Access in Punjab", funding: "WHO / PKR 4.2M", year: "2024-2027" },
];

const ResearchSocialSciences = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="relative pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0"><img src={programsHero} alt="" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" /></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Research Areas</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Social Sciences</h1>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">Research on policy, society, governance, and community development.</p>
        </motion.div>
      </div>
    </section>
    <section className="bg-muted border-b border-border">
      <div className="container mx-auto px-4 md:px-6 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[{ icon: Globe, val: "6", lab: "Research Areas" }, { icon: BarChart3, val: "4", lab: "Active Projects" }, { icon: Users, val: "20+", lab: "Researchers" }, { icon: BookOpen, val: "60+", lab: "Publications" }].map(s => (
            <div key={s.lab}><s.icon className="w-6 h-6 text-orange mx-auto mb-1" /><p className="text-2xl font-display font-bold text-foreground">{s.val}</p><p className="text-xs text-muted-foreground font-body">{s.lab}</p></div>
          ))}
        </div>
      </div>
    </section>
    <section className="container mx-auto px-4 md:px-6 py-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-xl font-display font-bold text-foreground mb-6">Research Areas</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
          {areas.map((a, i) => (
            <motion.div key={a.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="rounded-2xl border border-border bg-card p-6 hover:shadow-md hover:border-orange/30 transition-all">
              <h3 className="text-sm font-display font-bold text-foreground mb-1">{a.title}</h3>
              <p className="text-xs text-orange font-semibold font-body mb-2">Lead: {a.lead}</p>
              <p className="text-xs text-muted-foreground font-body leading-relaxed">{a.desc}</p>
            </motion.div>
          ))}
        </div>
        <h2 className="text-xl font-display font-bold text-foreground mb-6">Funded Projects</h2>
        <div className="space-y-3">
          {projects.map((p, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
              className="flex items-center justify-between bg-card rounded-xl border border-border px-5 py-4">
              <div><p className="text-sm font-semibold text-foreground font-body">{p.title}</p><p className="text-xs text-muted-foreground font-body">{p.funding}</p></div>
              <p className="text-xs text-orange font-bold font-body whitespace-nowrap">{p.year}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
    <Footer hideVC />
  </div>
);

export default ResearchSocialSciences;
