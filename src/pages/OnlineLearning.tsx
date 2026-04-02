import { motion } from "framer-motion";
import { Laptop, Wifi, Clock, BookOpen, CheckCircle, Video, Users, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";
import computerLab from "@/assets/computer-lab.jpg";
import studentsStudy from "@/assets/students-study.jpg";

const programs = [
  { name: "BS Computer Science (Online)", duration: "4 Years", mode: "Fully Online" },
  { name: "BBA (Online)", duration: "4 Years", mode: "Fully Online" },
  { name: "BS Education (Online)", duration: "4 Years", mode: "Fully Online" },
  { name: "MBA (Online)", duration: "2 Years", mode: "Hybrid" },
  { name: "MA English (Online)", duration: "2 Years", mode: "Fully Online" },
  { name: "BS Islamic Studies (Online)", duration: "4 Years", mode: "Fully Online" },
];

const features = [
  { icon: Video, title: "Live & Recorded Lectures", desc: "Attend live sessions or watch recorded lectures at your convenience." },
  { icon: Laptop, title: "LMS Portal", desc: "Access course materials, submit assignments, and take quizzes through our Learning Management System." },
  { icon: Users, title: "Virtual Office Hours", desc: "Connect with faculty through scheduled virtual meetings and discussion forums." },
  { icon: Clock, title: "Flexible Schedule", desc: "Study at your own pace with flexible deadlines and semester timelines." },
  { icon: BookOpen, title: "Digital Library", desc: "Full access to HEC Digital Library, e-books, and research databases." },
  { icon: Wifi, title: "24/7 Access", desc: "All learning materials and platforms available round the clock from anywhere." },
];

const OnlineLearning = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="relative pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0"><img src={programsHero} alt="" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" /></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Distance Education</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Online Learning</h1>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">Earn your degree from anywhere with our HEC-recognized online programs.</p>
        </motion.div>
      </div>
    </section>

    {/* Campus Images */}
    <section className="container mx-auto px-4 md:px-6 pt-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.img initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} src={computerLab} alt="Computer lab" className="w-full h-56 object-cover rounded-2xl" />
        <motion.img initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} src={studentsStudy} alt="Online study" className="w-full h-56 object-cover rounded-2xl" />
      </div>
    </section>

    <section className="container mx-auto px-4 md:px-6 py-16">
      <div className="text-center mb-12">
        <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange mb-3 font-body">Why Online</span>
        <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">Learning Made Flexible</h2>
      </div>
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
        {features.map((f, i) => (
          <motion.div key={f.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
            className="bg-card rounded-2xl border border-border p-6 hover:shadow-md hover:border-orange/30 transition-all group">
            <div className="w-11 h-11 rounded-xl bg-orange/10 flex items-center justify-center mb-4 group-hover:bg-orange/20 transition-colors">
              <f.icon className="w-5 h-5 text-orange" />
            </div>
            <h3 className="text-sm font-display font-bold text-foreground mb-2">{f.title}</h3>
            <p className="text-xs text-muted-foreground font-body leading-relaxed">{f.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="max-w-3xl mx-auto">
        <h2 className="text-xl font-display font-bold text-foreground mb-6">Available Programs</h2>
        <div className="overflow-x-auto rounded-2xl border border-border bg-card">
          <table className="w-full">
            <thead><tr className="border-b border-border bg-muted/50">
              <th className="text-left px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Program</th>
              <th className="text-center px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Duration</th>
              <th className="text-right px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Mode</th>
            </tr></thead>
            <tbody>
              {programs.map((p, i) => (
                <tr key={i} className="border-b border-border/50 last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-3.5 text-sm font-semibold text-foreground font-body">{p.name}</td>
                  <td className="px-4 py-3.5 text-sm text-muted-foreground font-body text-center">{p.duration}</td>
                  <td className="px-6 py-3.5 text-sm text-orange font-semibold font-body text-right">{p.mode}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
    <Footer hideVC />
  </div>
);

export default OnlineLearning;
