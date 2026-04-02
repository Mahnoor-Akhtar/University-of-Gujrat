import { motion } from "framer-motion";
import { Dumbbell, Trophy, Users, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";
import campusSports from "@/assets/campus-sports.jpg";

const sports = [
  { name: "Cricket", teams: "Men's & Women's", facility: "University Cricket Ground", achievements: "HEC Champions 2023" },
  { name: "Football", teams: "Men's", facility: "Main Sports Complex", achievements: "Regional Runners-up 2023" },
  { name: "Hockey", teams: "Men's & Women's", facility: "Astro Turf Ground", achievements: "National Finalists 2022" },
  { name: "Basketball", teams: "Men's & Women's", facility: "Indoor Sports Hall", achievements: "Inter-University Gold 2023" },
  { name: "Table Tennis", teams: "Mixed", facility: "Indoor Sports Hall", achievements: "Punjab Champions 2023" },
  { name: "Badminton", teams: "Mixed", facility: "Indoor Courts", achievements: "HEC Silver Medal 2023" },
];

const facilities = [
  { name: "Main Sports Complex", desc: "Multi-purpose facility with indoor courts, gym, and swimming pool." },
  { name: "Cricket Ground", desc: "International-standard pitch with pavilion seating for 2,000." },
  { name: "Fitness Center", desc: "Modern gym with cardio equipment, free weights, and personal trainers." },
  { name: "Astro Turf Ground", desc: "FIFA-standard synthetic turf for hockey and football." },
];

const Sports = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="relative pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0"><img src={programsHero} alt="" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" /></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Campus Life</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Sports & Recreation</h1>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">Compete, train, and stay fit with world-class sports facilities.</p>
        </motion.div>
      </div>
    </section>
    <section className="container mx-auto px-4 md:px-6 py-12">
      <motion.img initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} src={campusSports} alt="Sports ground" className="w-full h-64 object-cover rounded-2xl" />
    </section>
    <section className="container mx-auto px-4 md:px-6 pb-16">
      <h2 className="text-2xl font-display font-bold text-foreground mb-8">Varsity Sports</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {sports.map((s, i) => (
          <motion.div key={s.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-border bg-card p-6">
            <h3 className="text-lg font-display font-bold text-foreground mb-2">{s.name}</h3>
            <p className="text-sm text-muted-foreground mb-3">{s.teams}</p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1"><MapPin className="w-3.5 h-3.5" /> {s.facility}</div>
            <div className="flex items-center gap-2 text-xs text-orange"><Trophy className="w-3.5 h-3.5" /> {s.achievements}</div>
          </motion.div>
        ))}
      </div>
      <h2 className="text-2xl font-display font-bold text-foreground mb-6">Facilities</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {facilities.map((f, i) => (
          <motion.div key={f.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-border bg-card p-6">
            <Dumbbell className="w-5 h-5 text-orange mb-3" />
            <h3 className="text-base font-display font-bold text-foreground mb-2">{f.name}</h3>
            <p className="text-sm text-muted-foreground font-body">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
    <Footer hideVC />
  </div>
);

export default Sports;
