import { motion } from "framer-motion";
import { Heart, Clock, Phone, Stethoscope } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";
import healthClinic from "@/assets/health-clinic.jpg";

const services = [
  { title: "General Consultation", desc: "Walk-in consultations with qualified physicians for common illnesses and health concerns.", icon: Stethoscope },
  { title: "First Aid & Emergency", desc: "24/7 first-aid support and ambulance service for campus emergencies.", icon: Heart },
  { title: "Mental Health Counseling", desc: "Confidential counseling sessions with licensed psychologists. Appointments available.", icon: Heart },
  { title: "Health Screenings", desc: "Free annual health checkups including blood pressure, diabetes, and vision screening.", icon: Stethoscope },
];

const staff = [
  { name: "Dr. Ayesha Malik", role: "Chief Medical Officer", specialization: "General Medicine" },
  { name: "Dr. Usman Tariq", role: "Medical Officer", specialization: "Internal Medicine" },
  { name: "Ms. Sadia Noor", role: "Psychologist", specialization: "Clinical Psychology" },
  { name: "Mr. Kamran Ali", role: "Paramedic", specialization: "Emergency Care" },
];

const HealthCenter = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="relative pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0"><img src={programsHero} alt="" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" /></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Services</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Health Center</h1>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">Comprehensive healthcare services for the university community.</p>
        </motion.div>
      </div>
    </section>
    <section className="container mx-auto px-4 md:px-6 py-12">
      <motion.img initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} src={healthClinic} alt="Health center" className="w-full h-64 object-cover rounded-2xl" />
    </section>
    <section className="container mx-auto px-4 md:px-6 pb-16">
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
      <h2 className="text-2xl font-display font-bold text-foreground mb-6">Medical Staff</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {staff.map((s, i) => (
          <motion.div key={s.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
            className="rounded-xl border border-border bg-card p-4 text-center">
            <div className="w-12 h-12 rounded-full bg-orange/10 flex items-center justify-center mx-auto mb-3"><Stethoscope className="w-5 h-5 text-orange" /></div>
            <h3 className="text-sm font-display font-bold text-foreground">{s.name}</h3>
            <p className="text-xs text-orange">{s.role}</p>
            <p className="text-xs text-muted-foreground mt-1">{s.specialization}</p>
          </motion.div>
        ))}
      </div>
      <div className="mt-10 rounded-2xl bg-muted/50 border border-border p-6 flex flex-col md:flex-row items-center gap-4">
        <Clock className="w-5 h-5 text-orange" />
        <div><p className="text-sm font-display font-bold text-foreground">Operating Hours</p><p className="text-sm text-muted-foreground">Mon–Fri: 8:00 AM – 8:00 PM | Sat: 9:00 AM – 2:00 PM | Emergency: 24/7</p></div>
        <div className="md:ml-auto flex items-center gap-2"><Phone className="w-4 h-4 text-orange" /><span className="text-sm font-body text-foreground">053-3643112</span></div>
      </div>
    </section>
    <Footer hideVC />
  </div>
);

export default HealthCenter;
