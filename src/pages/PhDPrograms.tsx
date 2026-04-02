import { motion } from "framer-motion";
import { Award, FlaskConical, BookOpen, CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";
import scienceLab from "@/assets/science-lab.jpg";
import techLab from "@/assets/tech-lab.jpg";

const programs = [
  { name: "PhD Computer Science", area: "AI, Machine Learning, Data Science", supervisor: 5 },
  { name: "PhD Chemistry", area: "Organic, Analytical, Physical Chemistry", supervisor: 4 },
  { name: "PhD Physics", area: "Material Science, Nuclear Physics", supervisor: 3 },
  { name: "PhD Mathematics", area: "Applied Math, Algebra, Analysis", supervisor: 3 },
  { name: "PhD English", area: "Linguistics, Literature, ELT", supervisor: 4 },
  { name: "PhD Education", area: "Curriculum, Assessment, Policy", supervisor: 3 },
  { name: "PhD Management Sciences", area: "Finance, HRM, Marketing", supervisor: 4 },
  { name: "PhD Economics", area: "Development, Econometrics", supervisor: 3 },
  { name: "PhD Electrical Engineering", area: "Power Systems, Telecommunications", supervisor: 3 },
  { name: "PhD Biotechnology", area: "Molecular Biology, Genetics", supervisor: 3 },
];

const requirements = [
  "MS/MPhil (18 years education) from HEC-recognized institution",
  "Minimum CGPA 3.0/4.0 in Master's degree",
  "Valid GAT-Subject score (minimum 60)",
  "Research proposal aligned with department expertise",
  "Two academic recommendation letters",
  "Interview with departmental PhD committee",
  "Published research preferred but not mandatory",
];

const PhDPrograms = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="relative pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0"><img src={programsHero} alt="" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" /></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Doctoral Research</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">PhD Programs</h1>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">Pursue cutting-edge research under the guidance of distinguished faculty.</p>
        </motion.div>
      </div>
    </section>
    <section className="bg-muted border-b border-border">
      <div className="container mx-auto px-4 md:px-6 py-6">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div><Award className="w-6 h-6 text-orange mx-auto mb-1" /><p className="text-2xl font-display font-bold text-foreground">10</p><p className="text-xs text-muted-foreground font-body">PhD Programs</p></div>
          <div><FlaskConical className="w-6 h-6 text-orange mx-auto mb-1" /><p className="text-2xl font-display font-bold text-foreground">35+</p><p className="text-xs text-muted-foreground font-body">Supervisors</p></div>
          <div><BookOpen className="w-6 h-6 text-orange mx-auto mb-1" /><p className="text-2xl font-display font-bold text-foreground">3-5</p><p className="text-xs text-muted-foreground font-body">Year Duration</p></div>
        </div>
      </div>
    </section>
    <section className="container mx-auto px-4 md:px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.img initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} src={scienceLab} alt="PhD research lab" className="w-full h-56 object-cover rounded-2xl" />
        <motion.img initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} src={techLab} alt="Technology lab" className="w-full h-56 object-cover rounded-2xl" />
      </div>
    </section>
    <section className="container mx-auto px-4 md:px-6 pb-16">
      <div className="max-w-4xl mx-auto">
        <div className="overflow-x-auto rounded-2xl border border-border bg-card mb-14">
          <table className="w-full">
            <thead><tr className="border-b border-border bg-muted/50">
              <th className="text-left px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Program</th>
              <th className="text-left px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Research Areas</th>
              <th className="text-center px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Supervisors</th>
            </tr></thead>
            <tbody>
              {programs.map((p, i) => (
                <motion.tr key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                  className="border-b border-border/50 last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-3.5 text-sm font-semibold text-foreground font-body">{p.name}</td>
                  <td className="px-4 py-3.5 text-xs text-muted-foreground font-body">{p.area}</td>
                  <td className="px-6 py-3.5 text-sm text-orange font-bold font-body text-center">{p.supervisor}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2 className="text-xl font-display font-bold text-foreground mb-5">Admission Requirements</h2>
        <div className="space-y-3">
          {requirements.map((r, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="flex items-start gap-3 bg-card rounded-xl border border-border px-5 py-3.5">
              <CheckCircle className="w-4 h-4 text-orange mt-0.5 flex-shrink-0" /><p className="text-sm font-body text-foreground">{r}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
    <Footer hideVC />
  </div>
);

export default PhDPrograms;
