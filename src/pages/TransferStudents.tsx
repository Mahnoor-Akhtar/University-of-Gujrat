import { motion } from "framer-motion";
import { ArrowRightLeft, CheckCircle, FileText, AlertCircle, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";

const eligibility = [
  "Must be enrolled in an HEC-recognized university",
  "Minimum CGPA 2.5/4.0 or equivalent percentage",
  "No disciplinary action from previous institution",
  "At least one semester completed at current institution",
  "Maximum 50% of total credit hours can be transferred",
  "Course equivalence approved by the relevant department",
];

const documents = [
  "Transfer application form (available at Admission Office)",
  "Detailed Mark Sheet / Transcript from current university",
  "Course outline / syllabus of completed courses",
  "Migration / NOC letter from current university",
  "Character certificate from previous institution",
  "CNIC / B-Form (original + 2 copies)",
  "Domicile certificate",
  "2 Passport-size photographs",
];

const steps = [
  { step: "01", title: "Submit Transfer Request", desc: "Visit the Admission Office and submit the transfer application form along with all required documents." },
  { step: "02", title: "Course Equivalence", desc: "The relevant department will review your completed courses and determine which credits can be transferred." },
  { step: "03", title: "Approval Process", desc: "The Equivalence Committee and Dean's office will review and approve the transfer request." },
  { step: "04", title: "Fee Payment & Enrollment", desc: "Upon approval, pay the required fees and complete the enrollment process for the new semester." },
];

const TransferStudents = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="relative pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0">
        <img src={programsHero} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" />
      </div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Admissions</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Transfer Students</h1>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">
            Transfer your credits from another HEC-recognized university to continue your education at UoG.
          </p>
        </motion.div>
      </div>
    </section>

    <section className="bg-orange/5 border-b border-orange/20">
      <div className="container mx-auto px-4 md:px-6 py-4 flex items-center gap-3 justify-center">
        <AlertCircle className="w-4 h-4 text-orange flex-shrink-0" />
        <p className="text-sm font-body text-foreground/80">Transfer admissions are subject to seat availability and departmental approval.</p>
      </div>
    </section>

    {/* Eligibility */}
    <section className="container mx-auto px-4 md:px-6 py-16">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange mb-3 font-body">Requirements</span>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">Eligibility for Transfer</h2>
        </motion.div>
        <div className="space-y-3 mb-14">
          {eligibility.map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="flex items-start gap-3 bg-card rounded-xl border border-border px-5 py-3.5">
              <CheckCircle className="w-4 h-4 text-orange mt-0.5 flex-shrink-0" />
              <p className="text-sm font-body text-foreground">{item}</p>
            </motion.div>
          ))}
        </div>

        {/* Process */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange mb-3 font-body">Process</span>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">How to Transfer</h2>
        </motion.div>
        <div className="mb-14">
          {steps.map((s, i) => (
            <motion.div key={s.step} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="flex gap-5 mb-8 last:mb-0">
              <div className="flex-shrink-0 flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-orange text-primary-foreground flex items-center justify-center font-display font-bold text-sm">{s.step}</div>
                {i < steps.length - 1 && <div className="w-0.5 flex-1 bg-orange/20 mt-2" />}
              </div>
              <div className="pt-2.5">
                <h3 className="text-base font-display font-bold text-foreground mb-1">{s.title}</h3>
                <p className="text-sm text-muted-foreground font-body">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Documents */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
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
    <Footer hideVC />
  </div>
);

export default TransferStudents;
