import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Users, Dumbbell, BookOpen, Home, Bus, Heart, Briefcase, Laptop, UtensilsCrossed } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import campusLifeHero from "@/assets/campus-life-hero.jpg";
import campusSports from "@/assets/campus-sports.jpg";
import studentsStudy from "@/assets/students-study.jpg";
import convocation from "@/assets/convocation.jpg";

const experiences = [
  { title: "Student Societies", desc: "Join 20+ clubs and organizations — from debating to entrepreneurship.", icon: Users, href: "/campus/societies", color: "bg-violet-500/10 text-violet-600" },
  { title: "Sports & Recreation", desc: "Compete in cricket, football, basketball, and more with world-class facilities.", icon: Dumbbell, href: "/campus/sports", color: "bg-green-500/10 text-green-600" },
  { title: "University Library", desc: "250,000+ books, e-resources, and quiet study spaces across campus.", icon: BookOpen, href: "/campus/library", color: "bg-blue-500/10 text-blue-600" },
  { title: "Hostels & Housing", desc: "Comfortable on-campus accommodation with mess, Wi-Fi, and security.", icon: Home, href: "/campus/hostels", color: "bg-amber-500/10 text-amber-600" },
];

const services = [
  { label: "Transport", href: "/campus/transport", icon: Bus, desc: "Daily bus routes to nearby cities" },
  { label: "Health Center", href: "/campus/health", icon: Heart, desc: "Medical care & counseling" },
  { label: "Career Services", href: "/campus/careers", icon: Briefcase, desc: "Placement & career guidance" },
  { label: "IT Support", href: "/campus/it-support", icon: Laptop, desc: "Wi-Fi, labs, & tech help" },
  { label: "Cafeteria", href: "/campus/cafeteria", icon: UtensilsCrossed, desc: "Affordable dining options" },
];

const stats = [
  { value: "3", label: "Campuses" },
  { value: "20+", label: "Student Clubs" },
  { value: "4", label: "Hostels" },
  { value: "5,000+", label: "Hostel Beds" },
];

const CampusLifeHub = () => (
  <div className="min-h-screen bg-background">
    <Navbar />

    {/* Hero */}
    <section className="relative pt-28 pb-20 overflow-hidden">
      <div className="absolute inset-0">
        <img src={campusLifeHero} alt="Campus life" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy-dark/75 backdrop-blur-sm" />
      </div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Explore UOG</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Campus Life</h1>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">Experience a vibrant community where learning extends beyond the classroom.</p>
        </motion.div>
      </div>
    </section>

    {/* Stats */}
    <section className="container mx-auto px-4 md:px-6 -mt-10 relative z-20 mb-16">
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

    {/* Student Experience */}
    <section className="container mx-auto px-4 md:px-6 pb-20">
      <div className="text-center mb-12">
        <span className="text-xs font-bold text-orange uppercase tracking-[0.2em] font-body">Student Experience</span>
        <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mt-2">Life at UOG</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {experiences.map((e, i) => (
          <motion.div key={e.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
            <Link to={e.href} className="flex items-start gap-5 rounded-2xl border border-border bg-card p-6 hover:shadow-lg transition-shadow group">
              <div className={`w-12 h-12 rounded-xl ${e.color} flex items-center justify-center flex-shrink-0`}>
                <e.icon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-display font-bold text-foreground mb-2 group-hover:text-orange transition-colors">{e.title}</h3>
                <p className="text-sm text-muted-foreground font-body">{e.desc}</p>
              </div>
              <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-orange transition-colors mt-1 flex-shrink-0" />
            </Link>
          </motion.div>
        ))}
      </div>
    </section>

    {/* Campus Gallery */}
    <section className="container mx-auto px-4 md:px-6 pb-16">
      <div className="text-center mb-8">
        <span className="text-xs font-bold text-orange uppercase tracking-[0.2em] font-body">Gallery</span>
        <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mt-2">Campus Snapshots</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <img src={campusSports} alt="Campus sports" className="w-full h-56 object-cover rounded-2xl" />
        <img src={studentsStudy} alt="Students studying" className="w-full h-56 object-cover rounded-2xl" />
        <img src={convocation} alt="Convocation" className="w-full h-56 object-cover rounded-2xl" />
      </div>
    </section>

    {/* Services */}
    <section className="bg-muted/30 py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-orange uppercase tracking-[0.2em] font-body">Campus Services</span>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mt-2">Support & Facilities</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {services.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}>
              <Link to={s.href} className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 hover:shadow-md transition-shadow group">
                <div className="w-10 h-10 rounded-lg bg-orange/10 flex items-center justify-center flex-shrink-0">
                  <s.icon className="w-5 h-5 text-orange" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-display font-bold text-foreground group-hover:text-orange transition-colors">{s.label}</h3>
                  <p className="text-xs text-muted-foreground font-body">{s.desc}</p>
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

export default CampusLifeHub;
