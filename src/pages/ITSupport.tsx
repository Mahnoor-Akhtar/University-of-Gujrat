import { motion } from "framer-motion";
import { Laptop, Wifi, Shield, HelpCircle, Mail, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";
import computerLab from "@/assets/computer-lab.jpg";

const services = [
  { title: "Campus Wi-Fi", desc: "High-speed wireless internet across all academic buildings, hostels, and common areas.", icon: Wifi },
  { title: "Email & Office 365", desc: "Free Microsoft Office 365 suite and university email for all students and faculty.", icon: Mail },
  { title: "Computer Labs", desc: "12 fully equipped computer labs with 600+ workstations running licensed software.", icon: Laptop },
  { title: "Cyber Security", desc: "Network security, antivirus protection, and data privacy for all university systems.", icon: Shield },
];

const faqs = [
  { q: "How do I connect to campus Wi-Fi?", a: "Use your student ID and LMS password to connect to 'UOG-WiFi'. Contact IT if you need a password reset." },
  { q: "How do I access my university email?", a: "Go to outlook.office365.com and sign in with your [student-id]@uog.edu.pk credentials." },
  { q: "How do I report a technical issue?", a: "Submit a ticket at helpdesk.uog.edu.pk or call the IT Help Desk at 053-3643100 ext. 215." },
  { q: "Can I install Office 365 on my personal device?", a: "Yes, you can install Office 365 on up to 5 personal devices using your university license." },
];

const ITSupport = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="relative pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0"><img src={programsHero} alt="" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" /></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Services</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">IT Support</h1>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">Technology infrastructure and support services for the university community.</p>
        </motion.div>
      </div>
    </section>
    <section className="container mx-auto px-4 md:px-6 py-12">
      <motion.img initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} src={computerLab} alt="IT computer lab" className="w-full h-64 object-cover rounded-2xl" />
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
      <h2 className="text-2xl font-display font-bold text-foreground mb-6">FAQs</h2>
      <div className="max-w-3xl space-y-4 mb-10">
        {faqs.map((f, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
            className="rounded-xl border border-border bg-card p-5">
            <h3 className="text-sm font-display font-bold text-foreground flex items-center gap-2"><HelpCircle className="w-4 h-4 text-orange" /> {f.q}</h3>
            <p className="text-sm text-muted-foreground font-body mt-2 ml-6">{f.a}</p>
          </motion.div>
        ))}
      </div>
      <div className="rounded-2xl bg-muted/50 border border-border p-6 flex flex-col md:flex-row items-center gap-4">
        <HelpCircle className="w-5 h-5 text-orange" />
        <div><p className="text-sm font-display font-bold text-foreground">IT Help Desk</p><p className="text-sm text-muted-foreground">Mon–Fri: 8:00 AM – 6:00 PM | helpdesk.uog.edu.pk</p></div>
        <div className="md:ml-auto flex items-center gap-2"><Phone className="w-4 h-4 text-orange" /><span className="text-sm font-body text-foreground">053-3643100 ext. 215</span></div>
      </div>
    </section>
    <Footer hideVC />
  </div>
);

export default ITSupport;
