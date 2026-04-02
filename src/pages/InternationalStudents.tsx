import { motion } from "framer-motion";
import { Globe, CheckCircle, FileText, MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";

const eligibility = [
  "Equivalent qualification recognized by IBCC (Inter Board Committee of Chairmen)",
  "Equivalence certificate from IBCC for foreign qualifications",
  "Valid passport and student visa",
  "Minimum academic requirements as per program criteria",
  "English proficiency (IELTS 5.5+ or TOEFL 60+ preferred)",
  "Medical fitness certificate",
];

const documents = [
  "Completed application form for international students",
  "Attested copies of all academic transcripts & certificates",
  "IBCC equivalence certificate",
  "Valid passport (copy of all pages)",
  "4 Passport-size photographs (white background)",
  "English proficiency certificate (IELTS / TOEFL)",
  "Medical fitness certificate",
  "Police clearance certificate from home country",
  "Financial statement / bank statement (6 months)",
  "Letter of recommendation (for graduate programs)",
];

const fees = [
  { program: "Undergraduate (BS / BE)", fee: "USD 1,500 - 2,500 / year" },
  { program: "Graduate (MS / MPhil)", fee: "USD 2,000 - 3,000 / year" },
  { program: "PhD Programs", fee: "USD 2,500 - 3,500 / year" },
  { program: "Hostel Accommodation", fee: "USD 400 - 600 / year" },
];

const facilities = [
  { title: "Dedicated International Office", desc: "A dedicated office to assist international students with visa, accommodation, and academic guidance." },
  { title: "On-Campus Housing", desc: "Separate hostel facilities for international students with modern amenities and 24/7 security." },
  { title: "Cultural Integration", desc: "Regular cultural events and buddy programs to help international students adapt to campus life." },
  { title: "Airport Pickup", desc: "Free airport pickup service from Islamabad / Lahore airport upon arrival for new students." },
];

const InternationalStudents = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="relative pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0">
        <img src={programsHero} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" />
      </div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Global Community</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">International Students</h1>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">
            Join a diverse community of scholars from around the world at the University of Gujrat.
          </p>
        </motion.div>
      </div>
    </section>

    {/* Facilities */}
    <section className="bg-muted/50 border-b border-border">
      <div className="container mx-auto px-4 md:px-6 py-16">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange mb-3 font-body">Support</span>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">Facilities for International Students</h2>
        </motion.div>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
          {facilities.map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="bg-card rounded-2xl border border-border p-6 hover:shadow-md transition-shadow">
              <Globe className="w-6 h-6 text-orange mb-3" />
              <h3 className="text-sm font-display font-bold text-foreground mb-2">{f.title}</h3>
              <p className="text-xs text-muted-foreground font-body leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Eligibility */}
    <section className="container mx-auto px-4 md:px-6 py-16">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange mb-3 font-body">Requirements</span>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">Eligibility</h2>
        </motion.div>
        <div className="space-y-3 mb-14">
          {eligibility.map((e, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="flex items-start gap-3 bg-card rounded-xl border border-border px-5 py-3.5">
              <CheckCircle className="w-4 h-4 text-orange mt-0.5 flex-shrink-0" />
              <p className="text-sm font-body text-foreground">{e}</p>
            </motion.div>
          ))}
        </div>

        {/* Fee Table */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange mb-3 font-body">Fee Structure</span>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">International Fee</h2>
        </motion.div>
        <div className="rounded-2xl border border-border bg-card overflow-hidden mb-14">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Program Level</th>
                <th className="text-right px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Estimated Fee</th>
              </tr>
            </thead>
            <tbody>
              {fees.map((f, i) => (
                <tr key={i} className="border-b border-border/50 last:border-0">
                  <td className="px-6 py-3.5 text-sm font-semibold text-foreground font-body">{f.program}</td>
                  <td className="px-6 py-3.5 text-sm text-orange font-bold font-body text-right">{f.fee}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Documents */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange mb-3 font-body">Checklist</span>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">Required Documents</h2>
        </motion.div>
        <div className="space-y-3">
          {documents.map((doc, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
              className="flex items-center gap-3 bg-card rounded-xl border border-border px-5 py-3.5">
              <FileText className="w-4 h-4 text-orange flex-shrink-0" />
              <p className="text-sm font-body text-foreground">{doc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Contact CTA */}
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-dark to-navy-light" />
      <div className="relative container mx-auto px-4 md:px-6 py-16 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-primary-foreground mb-4">
            International <span className="text-orange">Admissions Office</span>
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-primary-foreground/70 font-body text-sm mb-6">
            <span className="inline-flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" /> international@uog.edu.pk</span>
            <span className="inline-flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" /> +92-53-3643112 Ext. 205</span>
          </div>
          <a href="#" className="inline-flex items-center gap-2 bg-orange hover:bg-orange-dark text-primary-foreground font-bold px-8 py-3.5 rounded-full text-sm uppercase tracking-wider shadow-lg transition-all duration-300">
            Apply as International Student <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
    <Footer hideVC />
  </div>
);

export default InternationalStudents;
