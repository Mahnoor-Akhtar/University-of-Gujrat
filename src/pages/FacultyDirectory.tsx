import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Search, Mail, Phone, BookOpen } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";

const faculty = [
  { name: "Dr. Ahmed Khan", department: "Computer Science", designation: "Professor / Chairman", email: "ahmed.khan@uog.edu.pk", phone: "Ext. 301", specialization: "AI & Machine Learning" },
  { name: "Dr. Sara Malik", department: "Computer Science", designation: "Associate Professor", email: "sara.malik@uog.edu.pk", phone: "Ext. 302", specialization: "Data Science" },
  { name: "Dr. Usman Ali", department: "Electrical Engineering", designation: "Professor / Chairman", email: "usman.ali@uog.edu.pk", phone: "Ext. 310", specialization: "Power Systems" },
  { name: "Dr. Fatima Noor", department: "English", designation: "Professor / Chairperson", email: "fatima.noor@uog.edu.pk", phone: "Ext. 320", specialization: "Linguistics" },
  { name: "Dr. Hassan Raza", department: "Chemistry", designation: "Professor / Chairman", email: "hassan.raza@uog.edu.pk", phone: "Ext. 330", specialization: "Organic Chemistry" },
  { name: "Dr. Ayesha Siddiq", department: "Management Sciences", designation: "Associate Professor", email: "ayesha.siddiq@uog.edu.pk", phone: "Ext. 340", specialization: "HRM" },
  { name: "Dr. Bilal Tariq", department: "Mathematics", designation: "Professor / Chairman", email: "bilal.tariq@uog.edu.pk", phone: "Ext. 350", specialization: "Applied Mathematics" },
  { name: "Dr. Nadia Parveen", department: "Physics", designation: "Associate Professor", email: "nadia.parveen@uog.edu.pk", phone: "Ext. 360", specialization: "Material Science" },
  { name: "Dr. Imran Shah", department: "Economics", designation: "Professor / Chairman", email: "imran.shah@uog.edu.pk", phone: "Ext. 370", specialization: "Development Economics" },
  { name: "Dr. Zainab Bibi", department: "Psychology", designation: "Assistant Professor", email: "zainab.bibi@uog.edu.pk", phone: "Ext. 380", specialization: "Clinical Psychology" },
  { name: "Dr. Kamran Javed", department: "Software Engineering", designation: "Associate Professor", email: "kamran.javed@uog.edu.pk", phone: "Ext. 303", specialization: "Software Architecture" },
  { name: "Dr. Samina Ashraf", department: "Education", designation: "Professor / Chairperson", email: "samina.ashraf@uog.edu.pk", phone: "Ext. 390", specialization: "Curriculum Development" },
  { name: "Dr. Tariq Mehmood", department: "Law", designation: "Professor / Dean", email: "tariq.mehmood@uog.edu.pk", phone: "Ext. 400", specialization: "Constitutional Law" },
  { name: "Dr. Amna Khalid", department: "Biotechnology", designation: "Associate Professor", email: "amna.khalid@uog.edu.pk", phone: "Ext. 335", specialization: "Molecular Biology" },
  { name: "Dr. Rizwan Ahmad", department: "Mechanical Engineering", designation: "Professor / Chairman", email: "rizwan.ahmad@uog.edu.pk", phone: "Ext. 315", specialization: "Thermodynamics" },
];

const FacultyDirectory = () => {
  const [search, setSearch] = useState("");
  const filtered = faculty.filter(f =>
    f.name.toLowerCase().includes(search.toLowerCase()) ||
    f.department.toLowerCase().includes(search.toLowerCase()) ||
    f.specialization.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="relative pt-28 pb-16 overflow-hidden">
        <div className="absolute inset-0"><img src={programsHero} alt="" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" /></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Resources</span>
            <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Faculty Directory</h1>
            <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">Find contact information for our distinguished faculty members.</p>
          </motion.div>
        </div>
      </section>
      <section className="bg-muted border-b border-border">
        <div className="container mx-auto px-4 md:px-6 py-5">
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input type="text" placeholder="Search by name, department, or specialization..." value={search} onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-border bg-card text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-orange/30 focus:border-orange/50 transition-all" />
          </div>
        </div>
      </section>
      <section className="container mx-auto px-4 md:px-6 py-16">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((f, i) => (
            <motion.div key={f.email} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
              className="rounded-2xl border border-border bg-card p-5 hover:shadow-md hover:border-orange/30 transition-all">
              <div className="w-12 h-12 rounded-full bg-orange/10 flex items-center justify-center mb-3">
                <Users className="w-5 h-5 text-orange" />
              </div>
              <h3 className="text-sm font-display font-bold text-foreground">{f.name}</h3>
              <p className="text-xs text-orange font-semibold font-body">{f.designation}</p>
              <p className="text-xs text-muted-foreground font-body mt-1">{f.department}</p>
              <p className="text-[11px] text-muted-foreground font-body mt-0.5 italic">{f.specialization}</p>
              <div className="mt-3 pt-3 border-t border-border/50 space-y-1">
                <p className="text-xs text-foreground/70 font-body flex items-center gap-1.5"><Mail className="w-3 h-3 text-muted-foreground" />{f.email}</p>
                <p className="text-xs text-foreground/70 font-body flex items-center gap-1.5"><Phone className="w-3 h-3 text-muted-foreground" />{f.phone}</p>
              </div>
            </motion.div>
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12"><Users className="w-10 h-10 text-muted-foreground mx-auto mb-3" /><p className="text-sm text-muted-foreground font-body">No faculty found matching "{search}"</p></div>
        )}
      </section>
      <Footer hideVC />
    </div>
  );
};

export default FacultyDirectory;
