import { motion } from "framer-motion";
import { BookOpen, Clock, Wifi, Search } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";
import studentsStudy from "@/assets/students-study.jpg";

const stats = [
  { label: "Books & Journals", value: "250,000+" },
  { label: "E-Resources", value: "50,000+" },
  { label: "Study Seats", value: "1,200" },
  { label: "Computer Stations", value: "300" },
];

const services = [
  { title: "Digital Library (HEC)", desc: "Access thousands of international journals, e-books, and research databases through HEC Digital Library.", icon: Wifi },
  { title: "Book Lending", desc: "Borrow up to 5 books at a time with a 14-day lending period. Renewals available online.", icon: BookOpen },
  { title: "Research Support", desc: "Dedicated research librarians available for literature review assistance and citation guidance.", icon: Search },
  { title: "Extended Hours", desc: "Library open from 8:00 AM to 10:00 PM on weekdays, 9:00 AM to 6:00 PM on weekends.", icon: Clock },
];

const databases = ["HEC Digital Library", "JSTOR", "IEEE Xplore", "SpringerLink", "ScienceDirect", "ProQuest", "Web of Science", "Scopus"];

const LibraryPage = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="relative pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0"><img src={programsHero} alt="" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" /></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Campus Life</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">University Library</h1>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">Your gateway to knowledge — resources, study spaces, and research support.</p>
        </motion.div>
      </div>
    </section>
    <section className="container mx-auto px-4 md:px-6 py-12">
      <motion.img initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} src={studentsStudy} alt="University library" className="w-full h-64 object-cover rounded-2xl" />
    </section>
    <section className="container mx-auto px-4 md:px-6 pb-16">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="text-center rounded-2xl border border-border bg-card p-6">
            <p className="text-2xl md:text-3xl font-display font-bold text-orange">{s.value}</p>
            <p className="text-sm text-muted-foreground mt-1 font-body">{s.label}</p>
          </motion.div>
        ))}
      </div>
      <h2 className="text-2xl font-display font-bold text-foreground mb-8">Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        {services.map((s, i) => (
          <motion.div key={s.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-border bg-card p-6">
            <s.icon className="w-5 h-5 text-orange mb-3" />
            <h3 className="text-base font-display font-bold text-foreground mb-2">{s.title}</h3>
            <p className="text-sm text-muted-foreground font-body">{s.desc}</p>
          </motion.div>
        ))}
      </div>
      <h2 className="text-2xl font-display font-bold text-foreground mb-6">Online Databases</h2>
      <div className="flex flex-wrap gap-3">
        {databases.map((db) => (
          <span key={db} className="px-4 py-2 rounded-full bg-muted text-sm font-body text-foreground/80 border border-border">{db}</span>
        ))}
      </div>
    </section>
    <Footer hideVC />
  </div>
);

export default LibraryPage;
