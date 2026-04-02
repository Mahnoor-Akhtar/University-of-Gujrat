import { motion } from "framer-motion";
import { Users, Star, Calendar, Award } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";
import campusLifeHero from "@/assets/campus-life-hero.jpg";
import convocation from "@/assets/convocation.jpg";

const societies = [
  { name: "Debating Society", members: 120, category: "Academic", desc: "Competitive debating and public speaking events across Pakistan." },
  { name: "Dramatic Club", members: 85, category: "Arts", desc: "Theater productions, skits, and performing arts showcases." },
  { name: "IEEE Student Branch", members: 200, category: "Technical", desc: "Engineering workshops, hackathons, and tech talks." },
  { name: "Literary Circle", members: 65, category: "Academic", desc: "Poetry recitals, book clubs, and creative writing workshops." },
  { name: "Community Service Society", members: 150, category: "Social", desc: "Blood drives, tree planting, and rural education initiatives." },
  { name: "Photography Club", members: 90, category: "Arts", desc: "Photo walks, exhibitions, and digital photography workshops." },
  { name: "Entrepreneurship Society", members: 110, category: "Business", desc: "Startup pitches, business plan competitions, and mentorship." },
  { name: "Sports Club", members: 180, category: "Sports", desc: "Inter-university tournaments and recreational sports activities." },
];

const events = [
  { title: "Annual Cultural Festival", date: "March 15-17, 2024", society: "All Societies" },
  { title: "Inter-University Debate Championship", date: "April 5, 2024", society: "Debating Society" },
  { title: "Tech Expo 2024", date: "April 20, 2024", society: "IEEE Student Branch" },
  { title: "Spring Drama Night", date: "May 1, 2024", society: "Dramatic Club" },
];

const StudentSocieties = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="relative pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0"><img src={programsHero} alt="" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" /></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Campus Life</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Student Societies</h1>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">Join vibrant clubs and organizations that shape your university experience.</p>
        </motion.div>
      </div>
    </section>
    <section className="container mx-auto px-4 md:px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.img initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} src={campusLifeHero} alt="Student activities" className="w-full h-56 object-cover rounded-2xl" />
        <motion.img initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} src={convocation} alt="Events" className="w-full h-56 object-cover rounded-2xl" />
      </div>
    </section>
    <section className="container mx-auto px-4 md:px-6 pb-16">
      <h2 className="text-2xl font-display font-bold text-foreground mb-8">Active Societies</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {societies.map((s, i) => (
          <motion.div key={s.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-border bg-card p-6 hover:shadow-lg transition-shadow">
            <span className="text-[10px] font-bold uppercase tracking-wider text-orange bg-orange/10 px-2 py-1 rounded-full">{s.category}</span>
            <h3 className="text-lg font-display font-bold text-foreground mt-3 mb-2">{s.name}</h3>
            <p className="text-sm text-muted-foreground font-body mb-3">{s.desc}</p>
            <div className="flex items-center gap-1 text-xs text-muted-foreground"><Users className="w-3.5 h-3.5" /> {s.members} members</div>
          </motion.div>
        ))}
      </div>
      <h2 className="text-2xl font-display font-bold text-foreground mb-6">Upcoming Events</h2>
      <div className="max-w-3xl space-y-4">
        {events.map((e, i) => (
          <motion.div key={e.title} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
            className="flex items-center gap-4 rounded-xl border border-border bg-card p-4">
            <Calendar className="w-5 h-5 text-orange flex-shrink-0" />
            <div className="flex-1">
              <h3 className="text-sm font-display font-bold text-foreground">{e.title}</h3>
              <p className="text-xs text-muted-foreground">{e.society}</p>
            </div>
            <span className="text-xs text-muted-foreground font-body">{e.date}</span>
          </motion.div>
        ))}
      </div>
    </section>
    <Footer hideVC />
  </div>
);

export default StudentSocieties;
