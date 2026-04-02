import { motion } from "framer-motion";
import { FileText, Download, Clock, AlertCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";

const schedule = [
  { code: "CS-101", name: "Introduction to Computing", date: "Feb 3, 2026", time: "9:00 AM - 12:00 PM", venue: "Hall A" },
  { code: "CS-201", name: "Data Structures", date: "Feb 4, 2026", time: "9:00 AM - 12:00 PM", venue: "Hall B" },
  { code: "EE-101", name: "Circuit Analysis", date: "Feb 4, 2026", time: "2:00 PM - 5:00 PM", venue: "Hall C" },
  { code: "MT-101", name: "Calculus I", date: "Feb 5, 2026", time: "9:00 AM - 12:00 PM", venue: "Hall A" },
  { code: "EN-101", name: "English Composition", date: "Feb 5, 2026", time: "2:00 PM - 5:00 PM", venue: "Hall D" },
  { code: "PH-101", name: "Mechanics", date: "Feb 6, 2026", time: "9:00 AM - 12:00 PM", venue: "Hall B" },
  { code: "BBA-201", name: "Principles of Management", date: "Feb 6, 2026", time: "2:00 PM - 5:00 PM", venue: "Hall A" },
  { code: "CH-101", name: "General Chemistry", date: "Feb 7, 2026", time: "9:00 AM - 12:00 PM", venue: "Hall C" },
  { code: "IS-101", name: "Islamic Studies", date: "Feb 7, 2026", time: "2:00 PM - 5:00 PM", venue: "Hall D" },
  { code: "PS-101", name: "Pakistan Studies", date: "Feb 10, 2026", time: "9:00 AM - 12:00 PM", venue: "Hall A" },
];

const ExamSchedule = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="relative pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0"><img src={programsHero} alt="" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" /></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Resources</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Exam Schedule</h1>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">Final examination schedule for the current semester.</p>
        </motion.div>
      </div>
    </section>
    <section className="bg-orange/5 border-b border-orange/20">
      <div className="container mx-auto px-4 md:px-6 py-4 flex items-center gap-3 justify-center">
        <AlertCircle className="w-4 h-4 text-orange flex-shrink-0" />
        <p className="text-sm font-body text-foreground/80">This is a sample schedule. Actual schedule will be notified by the Examination Branch.</p>
      </div>
    </section>
    <section className="container mx-auto px-4 md:px-6 py-16">
      <div className="max-w-5xl mx-auto overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full">
          <thead><tr className="border-b border-border bg-muted/50">
            <th className="text-left px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Code</th>
            <th className="text-left px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Subject</th>
            <th className="text-center px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Date</th>
            <th className="text-center px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Time</th>
            <th className="text-right px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Venue</th>
          </tr></thead>
          <tbody>
            {schedule.map((s, i) => (
              <motion.tr key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.03 }}
                className="border-b border-border/50 last:border-0 hover:bg-muted/30 transition-colors">
                <td className="px-5 py-3.5 text-sm font-bold text-orange font-body">{s.code}</td>
                <td className="px-5 py-3.5 text-sm font-semibold text-foreground font-body">{s.name}</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground font-body text-center">{s.date}</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground font-body text-center">{s.time}</td>
                <td className="px-5 py-3.5 text-sm text-foreground font-semibold font-body text-right">{s.venue}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="text-center mt-8">
        <a href="#" className="inline-flex items-center gap-2 bg-orange hover:bg-orange-dark text-primary-foreground font-bold px-8 py-3.5 rounded-full text-sm uppercase tracking-wider shadow-lg transition-all duration-300">
          <Download className="w-4 h-4" /> Download Complete Schedule
        </a>
      </div>
    </section>
    <Footer hideVC />
  </div>
);

export default ExamSchedule;
