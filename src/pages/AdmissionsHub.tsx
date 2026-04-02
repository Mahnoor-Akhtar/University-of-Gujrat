import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Award, CreditCard, GraduationCap, Calendar, FileText, Globe, Users, HelpCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import admissionsHero from "@/assets/admissions-hero.jpg";
import studentsStudy from "@/assets/students-study.jpg";
import convocation from "@/assets/convocation.jpg";

const steps = [
  { step: "1", title: "Check Eligibility", desc: "Review admission criteria for your desired program and ensure you meet all requirements.", link: "/eligibility" },
  { step: "2", title: "Submit Application", desc: "Fill out the online application form with your personal and academic details.", link: "/how-to-apply" },
  { step: "3", title: "Pay Fee & Confirm", desc: "Complete fee payment through bank challan or online portal to secure your seat.", link: "/fee-structure" },
  { step: "4", title: "Check Merit List", desc: "View merit lists and selection results on the university portal.", link: "/merit-lists" },
];

const quickLinks = [
  { label: "How to Apply", href: "/how-to-apply", icon: ArrowRight, desc: "Step-by-step application guide" },
  { label: "Eligibility Criteria", href: "/eligibility", icon: Award, desc: "Program requirements" },
  { label: "Fee Structure", href: "/fee-structure", icon: CreditCard, desc: "Tuition & costs breakdown" },
  { label: "Scholarships", href: "/scholarships", icon: GraduationCap, desc: "Financial aid & merit awards" },
  { label: "Important Dates", href: "/important-dates", icon: Calendar, desc: "Deadlines & schedule" },
  { label: "Merit Lists", href: "/merit-lists", icon: FileText, desc: "Selection results" },
  { label: "International Students", href: "/international-students", icon: Globe, desc: "Overseas admissions" },
  { label: "Transfer Students", href: "/transfer-students", icon: Users, desc: "Migration & credit transfer" },
  { label: "FAQs", href: "/faqs", icon: HelpCircle, desc: "Common questions answered" },
];

const stats = [
  { value: "25,000+", label: "Applications Yearly" },
  { value: "120+", label: "Programs Offered" },
  { value: "85%", label: "Acceptance Rate" },
  { value: "40+", label: "Scholarships Available" },
];

const AdmissionsHub = () => (
  <div className="min-h-screen bg-background">
    <Navbar />

    {/* Hero */}
    <section className="relative pt-28 pb-20 overflow-hidden">
      <div className="absolute inset-0">
        <img src={admissionsHero} alt="University admissions" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy-dark/80 backdrop-blur-sm" />
      </div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Admissions 2024</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Your Journey Starts Here</h1>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body mb-8">Join thousands of students who choose University of Gujrat every year. Applications are now open for Fall 2024.</p>
          <Link to="/how-to-apply" className="inline-flex items-center gap-2 bg-orange hover:bg-orange-dark text-primary-foreground font-bold px-8 py-3.5 rounded-full text-sm uppercase tracking-wider shadow-lg transition-all duration-300">
            Apply Now <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>

    {/* Stats */}
    <section className="container mx-auto px-4 md:px-6 -mt-10 relative z-20">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="text-center rounded-2xl border border-border bg-card p-6 shadow-sm">
            <p className="text-2xl md:text-3xl font-display font-bold text-orange">{s.value}</p>
            <p className="text-sm text-muted-foreground mt-1 font-body">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>

    {/* Steps */}
    <section className="container mx-auto px-4 md:px-6 py-20">
      <div className="text-center mb-12">
        <span className="text-xs font-bold text-orange uppercase tracking-[0.2em] font-body">How It Works</span>
        <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mt-2">Admission Process</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((s, i) => (
          <motion.div key={s.step} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <Link to={s.link} className="block rounded-2xl border border-border bg-card p-6 hover:shadow-lg transition-shadow group">
              <div className="w-10 h-10 rounded-xl bg-orange/10 flex items-center justify-center text-lg font-display font-bold text-orange mb-4">{s.step}</div>
              <h3 className="text-base font-display font-bold text-foreground mb-2 group-hover:text-orange transition-colors">{s.title}</h3>
              <p className="text-sm text-muted-foreground font-body">{s.desc}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>

    {/* Image break */}
    <section className="container mx-auto px-4 md:px-6 pb-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 rounded-2xl overflow-hidden">
        <img src={studentsStudy} alt="Students studying" className="w-full h-64 md:h-80 object-cover rounded-2xl" />
        <img src={convocation} alt="Convocation ceremony" className="w-full h-64 md:h-80 object-cover rounded-2xl" />
      </div>
    </section>

    {/* Quick Links */}
    <section className="bg-muted/30 py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-orange uppercase tracking-[0.2em] font-body">Quick Links</span>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mt-2">Everything You Need</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickLinks.map((link, i) => (
            <motion.div key={link.label} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}>
              <Link to={link.href} className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 hover:shadow-md transition-shadow group">
                <div className="w-10 h-10 rounded-lg bg-orange/10 flex items-center justify-center flex-shrink-0">
                  <link.icon className="w-5 h-5 text-orange" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-display font-bold text-foreground group-hover:text-orange transition-colors">{link.label}</h3>
                  <p className="text-xs text-muted-foreground font-body">{link.desc}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-orange transition-colors flex-shrink-0" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <Footer hideVC />
  </div>
);

export default AdmissionsHub;
