import { motion } from "framer-motion";
import { CheckCircle, FileText, ClipboardList, CreditCard, ArrowRight, Calendar, HelpCircle, Download } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";
import admissionsHero from "@/assets/admissions-hero.jpg";
import studentsStudy from "@/assets/students-study.jpg";

const steps = [
  {
    step: "01",
    icon: ClipboardList,
    title: "Check Eligibility",
    desc: "Review the eligibility criteria for your desired program. Each faculty has specific requirements including minimum marks, required subjects, and entry test scores.",
    details: ["Minimum 2nd Division in Intermediate / Equivalent", "Age limit as per HEC guidelines", "Domicile of Punjab (for reserved seats)"],
  },
  {
    step: "02",
    icon: FileText,
    title: "Online Registration",
    desc: "Create an account on the UoG Admission Portal and fill out the online application form with your personal and academic details.",
    details: ["Visit admissions.uog.edu.pk", "Create your account with CNIC/B-Form", "Fill in academic records accurately", "Upload passport-size photograph"],
  },
  {
    step: "03",
    icon: CreditCard,
    title: "Pay Application Fee",
    desc: "Generate the fee challan from the portal and pay the non-refundable application processing fee at any designated bank branch.",
    details: ["Application fee: PKR 2,500/-", "Pay via HBL / Bank Al-Habib / JazzCash", "Keep the receipt for record", "Fee is non-refundable"],
  },
  {
    step: "04",
    icon: CheckCircle,
    title: "Entry Test (UoG-GAT)",
    desc: "Appear for the University of Gujrat General Aptitude Test at your designated test center on the scheduled date.",
    details: ["Test duration: 90 minutes", "MCQ-based assessment", "Covers English, Math, General Knowledge", "Bring original CNIC & admit card"],
  },
  {
    step: "05",
    icon: Calendar,
    title: "Merit List & Interview",
    desc: "Check the merit list on the university website. Shortlisted candidates may be called for an interview depending on the program.",
    details: ["Merit based on academic + test score", "Multiple merit lists may be displayed", "Some programs require interviews", "Check portal regularly for updates"],
  },
  {
    step: "06",
    icon: Download,
    title: "Confirm Admission",
    desc: "Once selected, pay the semester fee within the given deadline and submit required documents to the admission office to confirm your seat.",
    details: ["Original documents verification", "Pay semester fee before deadline", "Collect student ID card", "Attend orientation session"],
  },
];

const requiredDocs = [
  "Matric / SSC Certificate & Mark Sheet (Attested)",
  "Intermediate / HSSC Certificate & Mark Sheet (Attested)",
  "Character Certificate from last institution",
  "Domicile Certificate",
  "CNIC / B-Form (Original + 2 copies)",
  "4 Passport-size Photographs (white background)",
  "Migration Certificate (if applicable)",
  "Equivalence Certificate from IBCC (for foreign qualifications)",
];

const faqs = [
  { q: "When do admissions open?", a: "Admissions typically open in July-August for Fall semester and January-February for Spring semester. Check the university website for exact dates." },
  { q: "Can I apply to multiple programs?", a: "Yes, you can select up to 3 program preferences in your application form. Admission will be offered based on merit and availability." },
  { q: "Is the entry test mandatory?", a: "Yes, UoG-GAT is mandatory for all undergraduate programs. Some graduate programs may accept GAT-General or GRE scores instead." },
  { q: "What is the medium of instruction?", a: "The medium of instruction is English for most programs. Some Arts and Social Sciences programs may use Urdu as well." },
];

const HowToApply = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-28 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <img src={programsHero} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Admissions</span>
            <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">How to Apply</h1>
            <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">
              Follow these simple steps to apply for admission at the University of Gujrat.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Steps */}
      <section className="container mx-auto px-4 md:px-6 py-16 md:py-20">
        <div className="max-w-3xl mx-auto">
          {steps.map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex gap-6 mb-10 last:mb-0"
            >
              <div className="flex-shrink-0 flex flex-col items-center">
                <div className="w-14 h-14 rounded-2xl bg-orange text-primary-foreground flex items-center justify-center shadow-lg">
                  <item.icon className="w-6 h-6" />
                </div>
                {i < steps.length - 1 && <div className="w-0.5 flex-1 bg-orange/20 mt-3" />}
              </div>
              <div className="pt-1 pb-6">
                <span className="text-[10px] font-bold text-orange uppercase tracking-widest font-body">Step {item.step}</span>
                <h3 className="text-lg font-display font-bold text-foreground mt-1 mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground font-body leading-relaxed mb-3">{item.desc}</p>
                <ul className="space-y-1.5">
                  {item.details.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-xs text-foreground/70 font-body">
                      <CheckCircle className="w-3.5 h-3.5 text-orange mt-0.5 flex-shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Images */}
      <section className="container mx-auto px-4 md:px-6 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.img initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} src={admissionsHero} alt="Admissions office" className="w-full h-56 object-cover rounded-2xl" />
          <motion.img initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} src={studentsStudy} alt="Students preparing applications" className="w-full h-56 object-cover rounded-2xl" />
        </div>
      </section>

      {/* Required Documents */}
      <section className="bg-muted/50 border-y border-border">
        <div className="container mx-auto px-4 md:px-6 py-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange mb-3 font-body">Checklist</span>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">Required Documents</h2>
          </motion.div>
          <div className="max-w-2xl mx-auto grid gap-3">
            {requiredDocs.map((doc, i) => (
              <motion.div
                key={doc}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 bg-card rounded-xl border border-border px-5 py-3.5"
              >
                <div className="w-7 h-7 rounded-lg bg-orange/10 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-3.5 h-3.5 text-orange" />
                </div>
                <p className="text-sm font-body text-foreground">{doc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="container mx-auto px-4 md:px-6 py-16">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange mb-3 font-body">FAQ</span>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">Frequently Asked Questions</h2>
        </motion.div>
        <div className="max-w-2xl mx-auto space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-card rounded-2xl border border-border p-6"
            >
              <div className="flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-orange mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-display font-bold text-foreground mb-2">{faq.q}</h4>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed">{faq.a}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer hideVC />
    </div>
  );
};

export default HowToApply;
