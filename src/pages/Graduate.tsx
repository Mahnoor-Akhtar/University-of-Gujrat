import { motion } from "framer-motion";
import { GraduationCap, Clock, Users, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";
import classroom from "@/assets/classroom.jpg";
import scienceLab from "@/assets/science-lab.jpg";

const programs = [
  { name: "MS Computer Science", duration: "2 Years", seats: 30, type: "Thesis" },
  { name: "MS Software Engineering", duration: "2 Years", seats: 20, type: "Thesis" },
  { name: "MS Electrical Engineering", duration: "2 Years", seats: 20, type: "Thesis" },
  { name: "MBA (1.5 Year)", duration: "1.5 Years", seats: 40, type: "Coursework" },
  { name: "MBA (2.5 Year)", duration: "2.5 Years", seats: 30, type: "Coursework" },
  { name: "MPhil English", duration: "2 Years", seats: 25, type: "Thesis" },
  { name: "MPhil Education", duration: "2 Years", seats: 25, type: "Thesis" },
  { name: "MPhil Chemistry", duration: "2 Years", seats: 20, type: "Thesis" },
  { name: "MPhil Physics", duration: "2 Years", seats: 15, type: "Thesis" },
  { name: "MPhil Mathematics", duration: "2 Years", seats: 15, type: "Thesis" },
  { name: "MPhil Economics", duration: "2 Years", seats: 20, type: "Thesis" },
  { name: "MPhil Psychology", duration: "2 Years", seats: 15, type: "Thesis" },
  { name: "MS Management Sciences", duration: "2 Years", seats: 25, type: "Thesis" },
  { name: "MPhil Islamic Studies", duration: "2 Years", seats: 20, type: "Thesis" },
  { name: "MPhil History", duration: "2 Years", seats: 15, type: "Thesis" },
];

const Graduate = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="relative pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0"><img src={programsHero} alt="" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" /></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Programs</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Graduate Programs</h1>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">Advance your career with our MS, MPhil, and MBA programs.</p>
        </motion.div>
      </div>
    </section>
    <section className="bg-muted border-b border-border">
      <div className="container mx-auto px-4 md:px-6 py-6">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div><GraduationCap className="w-6 h-6 text-orange mx-auto mb-1" /><p className="text-2xl font-display font-bold text-foreground">15+</p><p className="text-xs text-muted-foreground font-body">Programs</p></div>
          <div><Clock className="w-6 h-6 text-orange mx-auto mb-1" /><p className="text-2xl font-display font-bold text-foreground">1.5-2.5</p><p className="text-xs text-muted-foreground font-body">Year Duration</p></div>
          <div><Users className="w-6 h-6 text-orange mx-auto mb-1" /><p className="text-2xl font-display font-bold text-foreground">340+</p><p className="text-xs text-muted-foreground font-body">Total Seats</p></div>
        </div>
      </div>
    </section>
    <section className="container mx-auto px-4 md:px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.img initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} src={classroom} alt="Graduate classroom" className="w-full h-56 object-cover rounded-2xl" />
        <motion.img initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} src={scienceLab} alt="Research lab" className="w-full h-56 object-cover rounded-2xl" />
      </div>
    </section>
    <section className="container mx-auto px-4 md:px-6 pb-16">
      <div className="max-w-4xl mx-auto overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full">
          <thead><tr className="border-b border-border bg-muted/50">
            <th className="text-left px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Program</th>
            <th className="text-center px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Duration</th>
            <th className="text-center px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Seats</th>
            <th className="text-right px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Type</th>
          </tr></thead>
          <tbody>
            {programs.map((p, i) => (
              <motion.tr key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.03 }}
                className="border-b border-border/50 last:border-0 hover:bg-muted/30 transition-colors">
                <td className="px-6 py-3.5 text-sm font-semibold text-foreground font-body">{p.name}</td>
                <td className="px-4 py-3.5 text-sm text-muted-foreground font-body text-center">{p.duration}</td>
                <td className="px-4 py-3.5 text-sm text-muted-foreground font-body text-center">{p.seats}</td>
                <td className="px-6 py-3.5 text-sm text-orange font-semibold font-body text-right">{p.type}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-dark to-navy-light" />
      <div className="relative container mx-auto px-4 md:px-6 py-14 text-center">
        <h2 className="text-2xl font-display font-bold text-primary-foreground mb-4">Ready to <span className="text-orange">Apply?</span></h2>
        <Link to="/how-to-apply" className="inline-flex items-center gap-2 bg-orange hover:bg-orange-dark text-primary-foreground font-bold px-8 py-3.5 rounded-full text-sm uppercase tracking-wider shadow-lg transition-all duration-300">How to Apply <ArrowRight className="w-4 h-4" /></Link>
      </div>
    </section>
    <Footer hideVC />
  </div>
);

export default Graduate;
