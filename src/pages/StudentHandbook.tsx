import { motion } from "framer-motion";
import { BookOpen, Download, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";

const chapters = [
  { title: "University Overview", topics: ["History & Mission", "Vision Statement", "Core Values", "Organizational Structure"] },
  { title: "Admission Policies", topics: ["Eligibility Criteria", "Application Process", "Fee Payment Procedures", "Transfer & Migration"] },
  { title: "Academic Regulations", topics: ["Semester System", "Credit Hour Policy", "Grading System (4.0 GPA)", "Academic Probation & Dismissal"] },
  { title: "Examination Rules", topics: ["Attendance Requirements (75%)", "Mid-Term & Final Exams", "Unfair Means Policy", "Re-examination & Improvement"] },
  { title: "Student Conduct", topics: ["Code of Ethics", "Disciplinary Committee", "Anti-Harassment Policy", "Dress Code Guidelines"] },
  { title: "Student Services", topics: ["Financial Aid & Scholarships", "Career Counseling", "Health Services", "IT & Library Services"] },
  { title: "Campus Facilities", topics: ["Hostels & Accommodation", "Transport Services", "Sports & Recreation", "Cafeteria & Food Courts"] },
  { title: "Co-Curricular Activities", topics: ["Student Societies & Clubs", "Annual Events", "Community Service", "Competitions & Awards"] },
];

const StudentHandbook = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="relative pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0"><img src={programsHero} alt="" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" /></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Resources</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Student Handbook</h1>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">Your complete guide to academic life at the University of Gujrat.</p>
        </motion.div>
      </div>
    </section>
    <section className="container mx-auto px-4 md:px-6 py-16">
      <div className="max-w-4xl mx-auto space-y-6">
        {chapters.map((ch, ci) => (
          <motion.div key={ch.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: ci * 0.06 }}
            className="rounded-2xl border border-border bg-card overflow-hidden">
            <div className="bg-gradient-to-r from-navy to-navy-light px-6 py-4 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-orange/20 flex items-center justify-center text-sm font-bold text-orange-light font-display">{ci + 1}</div>
              <h2 className="text-base font-display font-bold text-primary-foreground">{ch.title}</h2>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-2">
              {ch.topics.map((t) => (
                <div key={t} className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted/50 transition-colors">
                  <CheckCircle className="w-3.5 h-3.5 text-orange flex-shrink-0" />
                  <p className="text-sm font-body text-foreground/80">{t}</p>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
      <div className="text-center mt-10">
        <a href="#" className="inline-flex items-center gap-2 bg-orange hover:bg-orange-dark text-primary-foreground font-bold px-8 py-3.5 rounded-full text-sm uppercase tracking-wider shadow-lg transition-all duration-300">
          <Download className="w-4 h-4" /> Download Full Handbook (PDF)
        </a>
      </div>
    </section>
    <Footer hideVC />
  </div>
);

export default StudentHandbook;
