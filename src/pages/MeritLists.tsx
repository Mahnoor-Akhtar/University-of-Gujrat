import { motion } from "framer-motion";
import { ListOrdered, Search, Download, AlertCircle } from "lucide-react";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";

const meritData = [
  {
    title: "1st Merit List — Fall 2025",
    date: "September 5, 2025",
    status: "Pending",
    programs: [
      { name: "BS Computer Science", seats: 120, lastMerit: "82.5%", applied: 890 },
      { name: "BS Software Engineering", seats: 60, lastMerit: "80.3%", applied: 520 },
      { name: "BS Electrical Engineering", seats: 60, lastMerit: "78.1%", applied: 430 },
      { name: "BBA", seats: 100, lastMerit: "72.4%", applied: 670 },
      { name: "BS English", seats: 80, lastMerit: "65.2%", applied: 310 },
      { name: "BS Chemistry", seats: 60, lastMerit: "68.7%", applied: 280 },
      { name: "BS Mathematics", seats: 60, lastMerit: "70.1%", applied: 250 },
      { name: "BS Psychology", seats: 50, lastMerit: "71.8%", applied: 390 },
      { name: "LLB (5 Year)", seats: 50, lastMerit: "74.5%", applied: 340 },
      { name: "BS Economics", seats: 50, lastMerit: "66.3%", applied: 210 },
    ],
  },
  {
    title: "2nd Merit List — Fall 2025",
    date: "September 12, 2025",
    status: "Pending",
    programs: [],
  },
  {
    title: "3rd Merit List — Fall 2025",
    date: "September 20, 2025",
    status: "Pending",
    programs: [],
  },
];

const MeritLists = () => {
  const [search, setSearch] = useState("");

  return (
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
            <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Merit Lists</h1>
            <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">
              Check merit lists and last year's closing merit for all programs.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-orange/5 border-b border-orange/20">
        <div className="container mx-auto px-4 md:px-6 py-4">
          <div className="flex items-center gap-3 justify-center">
            <AlertCircle className="w-4 h-4 text-orange flex-shrink-0" />
            <p className="text-sm font-body text-foreground/80">Merit percentages shown below are from the previous session for reference only.</p>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-6 py-16">
        <div className="max-w-5xl mx-auto space-y-10">
          {meritData.map((merit, mi) => (
            <motion.div key={mi} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
              <div className="bg-gradient-to-r from-navy to-navy-light px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ListOrdered className="w-5 h-5 text-orange-light" />
                  <div>
                    <h2 className="text-base font-display font-bold text-primary-foreground">{merit.title}</h2>
                    <p className="text-xs text-primary-foreground/60 font-body">{merit.date}</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-orange/20 text-orange-light px-3 py-1 rounded-full border border-orange/20">
                  {merit.status}
                </span>
              </div>
              {merit.programs.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border bg-muted/50">
                        <th className="text-left px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Program</th>
                        <th className="text-center px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Seats</th>
                        <th className="text-center px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Applications</th>
                        <th className="text-right px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Last Closing Merit</th>
                      </tr>
                    </thead>
                    <tbody>
                      {merit.programs.map((p, pi) => (
                        <tr key={pi} className="border-b border-border/50 last:border-0 hover:bg-muted/30 transition-colors">
                          <td className="px-6 py-3.5 text-sm font-semibold text-foreground font-body">{p.name}</td>
                          <td className="px-4 py-3.5 text-sm text-muted-foreground font-body text-center">{p.seats}</td>
                          <td className="px-4 py-3.5 text-sm text-muted-foreground font-body text-center">{p.applied}</td>
                          <td className="px-6 py-3.5 text-sm text-orange font-bold font-body text-right">{p.lastMerit}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="px-6 py-10 text-center">
                  <p className="text-sm text-muted-foreground font-body">Merit list will be displayed on {merit.date}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </section>
      <Footer hideVC />
    </div>
  );
};

export default MeritLists;
