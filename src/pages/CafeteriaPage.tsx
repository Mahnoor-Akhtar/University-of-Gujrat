import { motion } from "framer-motion";
import { UtensilsCrossed, Clock, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";
import cafeteriaImg from "@/assets/cafeteria.jpg";

const outlets = [
  { name: "Main Cafeteria", location: "Central Block", hours: "8:00 AM – 8:00 PM", desc: "Full meals, snacks, and beverages at subsidized rates for students." },
  { name: "Faculty Lounge Café", location: "Admin Building", hours: "9:00 AM – 5:00 PM", desc: "Premium dining space for faculty and staff with à la carte options." },
  { name: "Hostel Mess", location: "Hostel Area", hours: "7:00 AM – 9:00 PM", desc: "Three daily meals included with hostel accommodation. Halal menu." },
  { name: "Juice & Snack Bar", location: "Sports Complex", hours: "10:00 AM – 6:00 PM", desc: "Fresh juices, shakes, sandwiches, and quick bites." },
];

const menuHighlights = [
  { item: "Student Meal Deal", price: "PKR 250", desc: "Rice/Roti + Curry + Salad + Drink" },
  { item: "Desi Breakfast", price: "PKR 150", desc: "Paratha + Omelette + Chai" },
  { item: "Burger Combo", price: "PKR 350", desc: "Chicken Burger + Fries + Drink" },
  { item: "Biryani Plate", price: "PKR 200", desc: "Chicken Biryani + Raita + Salad" },
  { item: "Fresh Juice", price: "PKR 100", desc: "Seasonal fruit juice (large)" },
  { item: "Chai (Tea)", price: "PKR 40", desc: "Doodh Patti / Green Tea" },
];

const CafeteriaPage = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="relative pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0"><img src={programsHero} alt="" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" /></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Services</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Cafeteria & Dining</h1>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">Affordable and hygienic food options across campus.</p>
        </motion.div>
      </div>
    </section>
    <section className="container mx-auto px-4 md:px-6 py-12">
      <motion.img initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} src={cafeteriaImg} alt="University cafeteria" className="w-full h-64 object-cover rounded-2xl" />
    </section>
    <section className="container mx-auto px-4 md:px-6 pb-16">
      <h2 className="text-2xl font-display font-bold text-foreground mb-8">Dining Outlets</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        {outlets.map((o, i) => (
          <motion.div key={o.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-border bg-card p-6">
            <UtensilsCrossed className="w-5 h-5 text-orange mb-3" />
            <h3 className="text-base font-display font-bold text-foreground mb-1">{o.name}</h3>
            <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
              <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {o.location}</span>
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {o.hours}</span>
            </div>
            <p className="text-sm text-muted-foreground font-body">{o.desc}</p>
          </motion.div>
        ))}
      </div>
      <h2 className="text-2xl font-display font-bold text-foreground mb-6">Menu Highlights</h2>
      <div className="max-w-2xl grid grid-cols-1 md:grid-cols-2 gap-4">
        {menuHighlights.map((m, i) => (
          <motion.div key={m.item} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
            className="flex items-center justify-between rounded-xl border border-border bg-card px-5 py-3">
            <div>
              <p className="text-sm font-display font-bold text-foreground">{m.item}</p>
              <p className="text-xs text-muted-foreground">{m.desc}</p>
            </div>
            <span className="text-sm font-display font-bold text-orange ml-4">{m.price}</span>
          </motion.div>
        ))}
      </div>
    </section>
    <Footer hideVC />
  </div>
);

export default CafeteriaPage;
