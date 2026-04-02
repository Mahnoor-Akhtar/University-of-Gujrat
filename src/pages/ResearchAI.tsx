import { motion } from "framer-motion";
import { Laptop, Brain, Database, Code, Users, BookOpen, ArrowRight, FlaskConical } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";
import computerLab from "@/assets/computer-lab.jpg";
import techLab from "@/assets/tech-lab.jpg";

const labs = [
  { name: "Artificial Intelligence Lab", lead: "Dr. Ahmed Khan", focus: "Deep learning, NLP, computer vision" },
  { name: "Data Science & Analytics Lab", lead: "Dr. Sara Malik", focus: "Big data, predictive modeling, data mining" },
  { name: "Cybersecurity Research Group", lead: "Dr. Kamran Javed", focus: "Network security, cryptography, ethical hacking" },
  { name: "IoT & Embedded Systems Lab", lead: "Dr. Farhan Iqbal", focus: "Smart devices, sensor networks, edge computing" },
];

const projects = [
  { title: "Smart Campus IoT Network", funding: "HEC / PKR 5.2M", status: "Active", year: "2024-2026" },
  { title: "Urdu Language NLP Toolkit", funding: "NRPU / PKR 3.8M", status: "Active", year: "2023-2025" },
  { title: "AI-based Crop Disease Detection", funding: "PSF / PKR 2.5M", status: "Active", year: "2024-2026" },
  { title: "Blockchain for Academic Records", funding: "UoG Internal / PKR 1.2M", status: "Completed", year: "2022-2024" },
  { title: "Machine Learning for Traffic Prediction", funding: "HEC / PKR 4.1M", status: "Active", year: "2024-2027" },
];

const publications = [
  { title: "Deep Learning Approaches for Urdu Text Classification", journal: "IEEE Access", year: "2024", citations: 23 },
  { title: "Edge Computing Framework for Smart Agriculture", journal: "Computers & Electronics in Agriculture", year: "2024", citations: 15 },
  { title: "Federated Learning in Healthcare: A Survey", journal: "Journal of AI Research", year: "2023", citations: 45 },
];

const ResearchAI = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="relative pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0"><img src={programsHero} alt="" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" /></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Research Areas</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">AI & Computing</h1>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">Advancing machine learning, data science, and intelligent systems research.</p>
        </motion.div>
      </div>
    </section>
    <section className="bg-muted border-b border-border">
      <div className="container mx-auto px-4 md:px-6 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div><Brain className="w-6 h-6 text-orange mx-auto mb-1" /><p className="text-2xl font-display font-bold text-foreground">4</p><p className="text-xs text-muted-foreground font-body">Research Labs</p></div>
          <div><Code className="w-6 h-6 text-orange mx-auto mb-1" /><p className="text-2xl font-display font-bold text-foreground">5</p><p className="text-xs text-muted-foreground font-body">Active Projects</p></div>
          <div><Users className="w-6 h-6 text-orange mx-auto mb-1" /><p className="text-2xl font-display font-bold text-foreground">15+</p><p className="text-xs text-muted-foreground font-body">Researchers</p></div>
          <div><BookOpen className="w-6 h-6 text-orange mx-auto mb-1" /><p className="text-2xl font-display font-bold text-foreground">50+</p><p className="text-xs text-muted-foreground font-body">Publications</p></div>
        </div>
      </div>
    </section>
    <section className="container mx-auto px-4 md:px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.img initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} src={computerLab} alt="AI computing lab" className="w-full h-56 object-cover rounded-2xl" />
        <motion.img initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} src={techLab} alt="Technology research" className="w-full h-56 object-cover rounded-2xl" />
      </div>
    </section>
    <section className="container mx-auto px-4 md:px-6 py-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-xl font-display font-bold text-foreground mb-6">Research Labs</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
          {labs.map((lab, i) => (
            <motion.div key={lab.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="rounded-2xl border border-border bg-card p-6 hover:shadow-md hover:border-orange/30 transition-all">
              <Laptop className="w-6 h-6 text-orange mb-3" />
              <h3 className="text-sm font-display font-bold text-foreground mb-1">{lab.name}</h3>
              <p className="text-xs text-orange font-semibold font-body mb-1">Lead: {lab.lead}</p>
              <p className="text-xs text-muted-foreground font-body">{lab.focus}</p>
            </motion.div>
          ))}
        </div>
        <h2 className="text-xl font-display font-bold text-foreground mb-6">Active Projects</h2>
        <div className="overflow-x-auto rounded-2xl border border-border bg-card mb-14">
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
        <h2 className="text-xl font-display font-bold text-foreground mb-6">Recent Publications</h2>
        <div className="space-y-3">
          {publications.map((pub, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
              className="bg-card rounded-xl border border-border px-5 py-4">
              <h4 className="text-sm font-semibold text-foreground font-body mb-1">{pub.title}</h4>
              <p className="text-xs text-muted-foreground font-body">{pub.journal} · {pub.year} · {pub.citations} citations</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
    <Footer hideVC />
  </div>
);

export default ResearchAI;
