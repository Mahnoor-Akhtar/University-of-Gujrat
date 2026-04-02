import { motion } from "framer-motion";
import { Calendar, Clock, AlertCircle, Bell } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";

const dates = [
  { event: "Online Application Portal Opens", date: "July 1, 2025", status: "upcoming" },
  { event: "Last Date for Online Application", date: "August 15, 2025", status: "upcoming" },
  { event: "UoG-GAT Entry Test", date: "August 25, 2025", status: "upcoming" },
  { event: "1st Merit List Display", date: "September 5, 2025", status: "upcoming" },
  { event: "Fee Submission Deadline (1st Merit)", date: "September 10, 2025", status: "upcoming" },
  { event: "2nd Merit List Display", date: "September 12, 2025", status: "upcoming" },
  { event: "Fee Submission Deadline (2nd Merit)", date: "September 17, 2025", status: "upcoming" },
  { event: "3rd Merit List Display", date: "September 20, 2025", status: "upcoming" },
  { event: "Commencement of Classes", date: "October 1, 2025", status: "upcoming" },
  { event: "Last Date for Late Admission (with fine)", date: "October 15, 2025", status: "upcoming" },
];

const springDates = [
  { event: "Spring Admission Portal Opens", date: "January 5, 2026", status: "upcoming" },
  { event: "Last Date for Application", date: "February 10, 2026", status: "upcoming" },
  { event: "Entry Test (Spring)", date: "February 20, 2026", status: "upcoming" },
  { event: "Merit List (Spring)", date: "February 28, 2026", status: "upcoming" },
  { event: "Classes Begin (Spring)", date: "March 10, 2026", status: "upcoming" },
];

const ImportantDates = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="relative pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0">
        <img src={programsHero} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" />
      </div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Admissions</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Important Dates</h1>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">
            Stay updated with all admission-related deadlines and schedules.
          </p>
        </motion.div>
      </div>
    </section>

    <section className="bg-orange/5 border-b border-orange/20">
      <div className="container mx-auto px-4 md:px-6 py-4">
        <div className="flex items-center gap-3 justify-center">
          <Bell className="w-4 h-4 text-orange flex-shrink-0" />
          <p className="text-sm font-body text-foreground/80">Dates are tentative and subject to change. Check the official website regularly.</p>
        </div>
      </div>
    </section>

    <section className="container mx-auto px-4 md:px-6 py-16">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-xl font-display font-bold text-foreground mb-6 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-orange" /> Fall Semester 2025
        </h2>
        <div className="space-y-3 mb-14">
          {dates.map((d, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
              className="flex items-center justify-between bg-card rounded-xl border border-border px-5 py-4 hover:shadow-sm transition-shadow">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-orange flex-shrink-0" />
                <p className="text-sm font-body font-semibold text-foreground">{d.event}</p>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                <p className="text-sm font-body text-orange font-bold whitespace-nowrap">{d.date}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <h2 className="text-xl font-display font-bold text-foreground mb-6 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-orange" /> Spring Semester 2026
        </h2>
        <div className="space-y-3">
          {springDates.map((d, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
              className="flex items-center justify-between bg-card rounded-xl border border-border px-5 py-4 hover:shadow-sm transition-shadow">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-orange/50 flex-shrink-0" />
                <p className="text-sm font-body font-semibold text-foreground">{d.event}</p>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                <p className="text-sm font-body text-muted-foreground font-bold whitespace-nowrap">{d.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
    <Footer hideVC />
  </div>
);

export default ImportantDates;
