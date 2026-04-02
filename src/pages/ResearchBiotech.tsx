import { motion } from "framer-motion";
import { FlaskConical, Dna, Microscope, Users, BookOpen } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";
import scienceLab from "@/assets/science-lab.jpg";

const labs = [
  { name: "Molecular Biology Lab", lead: "Dr. Amna Khalid", focus: "Gene expression, cloning, PCR techniques" },
  { name: "Plant Tissue Culture Lab", lead: "Dr. Saima Naz", focus: "Micropropagation, plant genetics" },
  { name: "Microbiology & Fermentation Lab", lead: "Dr. Asif Hussain", focus: "Industrial microbiology, biofuels" },
  { name: "Environmental Biotechnology Lab", lead: "Dr. Rubina Akhtar", focus: "Bioremediation, waste treatment" },
];

const projects = [
  { title: "Biofortification of Wheat for Zinc Deficiency", funding: "HEC / PKR 4.5M", status: "Active", year: "2024-2026" },
  { title: "Antimicrobial Peptides from Indigenous Plants", funding: "PSF / PKR 3.2M", status: "Active", year: "2023-2025" },
  { title: "CRISPR-based Disease Resistance in Rice", funding: "NRPU / PKR 6.8M", status: "Active", year: "2024-2027" },
  { title: "Biodegradable Plastics from Agricultural Waste", funding: "PARB / PKR 2.1M", status: "Completed", year: "2022-2024" },
];

const ResearchBiotech = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="relative pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0"><img src={programsHero} alt="" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" /></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Research Areas</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Biotechnology</h1>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">Pioneering life sciences research in molecular biology, genetics, and environmental biotechnology.</p>
        </motion.div>
      </div>
    </section>
    <section className="bg-muted border-b border-border">
      <div className="container mx-auto px-4 md:px-6 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[{ icon: Microscope, val: "4", lab: "Research Labs" }, { icon: FlaskConical, val: "4", lab: "Active Projects" }, { icon: Users, val: "12+", lab: "Researchers" }, { icon: BookOpen, val: "40+", lab: "Publications" }].map(s => (
            <div key={s.lab}><s.icon className="w-6 h-6 text-orange mx-auto mb-1" /><p className="text-2xl font-display font-bold text-foreground">{s.val}</p><p className="text-xs text-muted-foreground font-body">{s.lab}</p></div>
          ))}
        </div>
      </div>
    </section>
    <section className="container mx-auto px-4 md:px-6 py-12">
      <motion.img initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} src={scienceLab} alt="Biotechnology lab" className="w-full h-64 object-cover rounded-2xl" />
    </section>
    <section className="container mx-auto px-4 md:px-6 pb-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-xl font-display font-bold text-foreground mb-6">Research Labs</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
          {labs.map((lab, i) => (
            <motion.div key={lab.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="rounded-2xl border border-border bg-card p-6 hover:shadow-md hover:border-orange/30 transition-all">
              <Dna className="w-6 h-6 text-orange mb-3" />
              <h3 className="text-sm font-display font-bold text-foreground mb-1">{lab.name}</h3>
              <p className="text-xs text-orange font-semibold font-body mb-1">Lead: {lab.lead}</p>
              <p className="text-xs text-muted-foreground font-body">{lab.focus}</p>
            </motion.div>
          ))}
        </div>
        <h2 className="text-xl font-display font-bold text-foreground mb-6">Research Projects</h2>
        <div className="overflow-x-auto rounded-2xl border border-border bg-card">
          <table className="w-full">
            <thead><tr className="border-b border-border bg-muted/50">
              <th className="text-left px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Project</th>
              <th className="text-left px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Funding</th>
              <th className="text-center px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Duration</th>
              <th className="text-right px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Status</th>
            </tr></thead>
            <tbody>{projects.map((p, i) => (
              <tr key={i} className="border-b border-border/50 last:border-0 hover:bg-muted/30 transition-colors">
                <td className="px-5 py-3.5 text-sm font-semibold text-foreground font-body">{p.title}</td>
                <td className="px-5 py-3.5 text-xs text-muted-foreground font-body">{p.funding}</td>
                <td className="px-5 py-3.5 text-xs text-muted-foreground font-body text-center">{p.year}</td>
                <td className="px-5 py-3.5 text-right"><span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${p.status === "Active" ? "bg-green-100 text-green-700" : "bg-muted text-muted-foreground"}`}>{p.status}</span></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </div>
    </section>
    <Footer hideVC />
  </div>
);

export default ResearchBiotech;
