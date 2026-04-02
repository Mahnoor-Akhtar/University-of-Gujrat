import { motion } from "framer-motion";
import { Bus, Clock, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";
import transportBus from "@/assets/transport-bus.jpg";

const routes = [
  { name: "Route 1 — Gujrat City", stops: "Railway Station → GT Road → Main Campus", timing: "7:30 AM / 4:30 PM", fee: "PKR 2,000/month" },
  { name: "Route 2 — Jhelum", stops: "Jhelum Bus Stand → Dina → Main Campus", timing: "7:00 AM / 4:30 PM", fee: "PKR 3,500/month" },
  { name: "Route 3 — Kharian", stops: "Kharian Cantt → Sarai Alamgir → Main Campus", timing: "7:15 AM / 4:30 PM", fee: "PKR 3,000/month" },
  { name: "Route 4 — Lalamusa", stops: "Lalamusa → Kharian → Main Campus", timing: "7:00 AM / 4:30 PM", fee: "PKR 3,000/month" },
  { name: "Route 5 — Mandi Bahauddin", stops: "Mandi Bahauddin → Phalia → Main Campus", timing: "6:45 AM / 4:30 PM", fee: "PKR 4,000/month" },
];

const Transport = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="relative pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0"><img src={programsHero} alt="" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" /></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Services</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Transport Services</h1>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">Daily bus service connecting the campus to nearby cities and towns.</p>
        </motion.div>
      </div>
    </section>
    <section className="container mx-auto px-4 md:px-6 py-12">
      <motion.img initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} src={transportBus} alt="University transport" className="w-full h-64 object-cover rounded-2xl" />
    </section>
    <section className="container mx-auto px-4 md:px-6 pb-16">
      <div className="max-w-4xl mx-auto space-y-4">
        {routes.map((r, i) => (
          <motion.div key={r.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
            className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-base font-display font-bold text-foreground flex items-center gap-2"><Bus className="w-4 h-4 text-orange" /> {r.name}</h3>
              <span className="text-sm font-display font-bold text-orange">{r.fee}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1"><MapPin className="w-3.5 h-3.5" /> {r.stops}</div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground"><Clock className="w-3.5 h-3.5" /> {r.timing}</div>
          </motion.div>
        ))}
      </div>
    </section>
    <Footer hideVC />
  </div>
);

export default Transport;
