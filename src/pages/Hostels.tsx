import { motion } from "framer-motion";
import { Home, Users, Wifi, Shield } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";
import hostelBuilding from "@/assets/hostel-building.jpg";

const hostels = [
  { name: "Allama Iqbal Hostel", gender: "Male", capacity: 400, rooms: "Double & Triple Sharing", facilities: ["Wi-Fi", "Common Room", "Mess", "Laundry"] },
  { name: "Quaid-e-Azam Hostel", gender: "Male", capacity: 350, rooms: "Double Sharing", facilities: ["Wi-Fi", "Study Hall", "Mess", "Sports Area"] },
  { name: "Fatima Jinnah Hostel", gender: "Female", capacity: 300, rooms: "Double & Single", facilities: ["Wi-Fi", "Common Room", "Mess", "Security"] },
  { name: "Sir Syed Hostel", gender: "Male", capacity: 250, rooms: "Triple Sharing", facilities: ["Wi-Fi", "Mess", "Canteen", "Parking"] },
];

const fees = [
  { type: "Single Room", semester: "PKR 45,000" },
  { type: "Double Sharing", semester: "PKR 30,000" },
  { type: "Triple Sharing", semester: "PKR 22,000" },
  { type: "Mess Charges (Monthly)", semester: "PKR 12,000" },
];

const Hostels = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="relative pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0"><img src={programsHero} alt="" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" /></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Campus Life</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Hostels & Housing</h1>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">Comfortable on-campus accommodation for students from across Pakistan.</p>
        </motion.div>
      </div>
    </section>
    <section className="container mx-auto px-4 md:px-6 py-12">
      <motion.img initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} src={hostelBuilding} alt="University hostel" className="w-full h-64 object-cover rounded-2xl" />
    </section>
    <section className="container mx-auto px-4 md:px-6 pb-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        {hostels.map((h, i) => (
          <motion.div key={h.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
            className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-display font-bold text-foreground">{h.name}</h3>
              <span className="text-[10px] font-bold uppercase tracking-wider text-orange bg-orange/10 px-2 py-1 rounded-full">{h.gender}</span>
            </div>
            <div className="text-sm text-muted-foreground mb-2"><Users className="w-3.5 h-3.5 inline mr-1" /> Capacity: {h.capacity} | {h.rooms}</div>
            <div className="flex flex-wrap gap-2 mt-3">
              {h.facilities.map((f) => <span key={f} className="text-xs px-2 py-1 rounded-full bg-muted text-foreground/70">{f}</span>)}
            </div>
          </motion.div>
        ))}
      </div>
      <h2 className="text-2xl font-display font-bold text-foreground mb-6">Fee Structure</h2>
      <div className="max-w-lg rounded-2xl border border-border bg-card overflow-hidden">
        {fees.map((f, i) => (
          <div key={f.type} className={`flex items-center justify-between px-6 py-4 ${i < fees.length - 1 ? "border-b border-border" : ""}`}>
            <span className="text-sm font-body text-foreground">{f.type}</span>
            <span className="text-sm font-display font-bold text-orange">{f.semester}</span>
          </div>
        ))}
      </div>
    </section>
    <Footer hideVC />
  </div>
);

export default Hostels;
