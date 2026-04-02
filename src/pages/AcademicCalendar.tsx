import { motion } from "framer-motion";
import { Calendar, Download, Clock, BookOpen } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";

const fallEvents = [
  { date: "Oct 1", event: "Commencement of Classes" },
  { date: "Oct 15", event: "Last Date for Late Enrollment" },
  { date: "Nov 1", event: "Mid-Term Examinations Begin" },
  { date: "Nov 15", event: "Mid-Term Examinations End" },
  { date: "Dec 20", event: "Winter Break Begins" },
  { date: "Jan 5", event: "Classes Resume" },
  { date: "Feb 1", event: "Final Examinations Begin" },
  { date: "Feb 15", event: "Final Examinations End" },
  { date: "Feb 28", event: "Result Declaration" },
];
const springEvents = [
  { date: "Mar 10", event: "Commencement of Classes" },
  { date: "Mar 25", event: "Last Date for Late Enrollment" },
  { date: "Apr 20", event: "Mid-Term Examinations Begin" },
  { date: "May 5", event: "Mid-Term Examinations End" },
  { date: "Jun 10", event: "Summer Break Begins" },
  { date: "Jul 10", event: "Final Examinations Begin" },
  { date: "Jul 25", event: "Final Examinations End" },
  { date: "Aug 10", event: "Result Declaration" },
];

const AcademicCalendar = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="relative pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0"><img src={programsHero} alt="" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" /></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Resources</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Academic Calendar</h1>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">Key dates and deadlines for the academic year 2025-26.</p>
        </motion.div>
      </div>
    </section>
    <section className="container mx-auto px-4 md:px-6 py-16">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-xl font-display font-bold text-foreground mb-6 flex items-center gap-2"><Calendar className="w-5 h-5 text-orange" /> Fall Semester 2025</h2>
        <div className="space-y-3 mb-14">
          {fallEvents.map((e, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
              className="flex items-center justify-between bg-card rounded-xl border border-border px-5 py-4">
              <div className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-orange flex-shrink-0" /><p className="text-sm font-body font-semibold text-foreground">{e.event}</p></div>
              <div className="flex items-center gap-2"><Clock className="w-3.5 h-3.5 text-muted-foreground" /><p className="text-sm font-body text-orange font-bold whitespace-nowrap">{e.date}</p></div>
            </motion.div>
          ))}
        </div>
        <h2 className="text-xl font-display font-bold text-foreground mb-6 flex items-center gap-2"><Calendar className="w-5 h-5 text-orange" /> Spring Semester 2026</h2>
        <div className="space-y-3 mb-10">
          {springEvents.map((e, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
              className="flex items-center justify-between bg-card rounded-xl border border-border px-5 py-4">
              <div className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-orange/50 flex-shrink-0" /><p className="text-sm font-body font-semibold text-foreground">{e.event}</p></div>
              <div className="flex items-center gap-2"><Clock className="w-3.5 h-3.5 text-muted-foreground" /><p className="text-sm font-body text-muted-foreground font-bold whitespace-nowrap">{e.date}</p></div>
            </motion.div>
          ))}
        </div>
        <div className="text-center">
          <a href="#" className="inline-flex items-center gap-2 bg-orange hover:bg-orange-dark text-primary-foreground font-bold px-8 py-3.5 rounded-full text-sm uppercase tracking-wider shadow-lg transition-all duration-300">
            <Download className="w-4 h-4" /> Download Full Calendar (PDF)
          </a>
        </div>
      </div>
    </section>
    <Footer hideVC />
  </div>
);

export default AcademicCalendar;
