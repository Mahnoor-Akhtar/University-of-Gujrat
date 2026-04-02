import { motion } from "framer-motion";
import { CheckCircle, AlertCircle, BookOpen, GraduationCap, Award, FileCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";

const programCriteria = [
  {
    level: "Undergraduate (BS / BE / BBA)",
    icon: BookOpen,
    criteria: [
      "Intermediate / HSSC or equivalent with at least 2nd Division (45% marks)",
      "For Engineering: FSc Pre-Engineering with at least 60% marks",
      "For Computer Science / IT: FSc or ICS with at least 50% marks",
      "For BBA / Commerce: FA / FSc / ICS / ICom with at least 45% marks",
      "Valid UoG-GAT score",
      "Age: Generally up to 22 years (relaxation for reserved categories)",
    ],
  },
  {
    level: "Graduate (MS / MPhil / MBA)",
    icon: GraduationCap,
    criteria: [
      "16 years of education (Bachelor's 4 years) from HEC recognized institution",
      "Minimum CGPA 2.5/4.0 or 2nd Division in annual system",
      "Valid GAT-General score (minimum 50) or university test",
      "For MBA: BBA / BCom / equivalent with at least 2.5 CGPA",
      "No third division in entire academic career",
      "NOC from employer (for employed candidates)",
    ],
  },
  {
    level: "PhD Programs",
    icon: Award,
    criteria: [
      "MS / MPhil / equivalent (18 years of education) from HEC recognized institution",
      "Minimum CGPA 3.0/4.0 in Master's degree",
      "Valid GAT-Subject score (minimum 60)",
      "Research proposal aligned with faculty expertise",
      "Two recommendation letters from academic referees",
      "Published research paper(s) preferred",
    ],
  },
  {
    level: "Associate Degree (ADP)",
    icon: FileCheck,
    criteria: [
      "Matric / SSC or equivalent with at least 2nd Division (45% marks)",
      "For ADP programs: FA / FSc or equivalent",
      "Valid domicile certificate",
      "Age: Generally up to 25 years",
      "Entry test may be required for certain programs",
    ],
  },
];

const specialCategories = [
  { title: "Sports Quota", desc: "2% seats reserved for national/provincial level athletes with valid certificates from relevant sports associations." },
  { title: "Disabled Persons", desc: "2% seats reserved for differently-abled candidates with disability certificate from competent authority." },
  { title: "Minorities", desc: "Seats reserved as per government policy for minority candidates with valid documentation." },
  { title: "International Students", desc: "Foreign nationals can apply through the international admissions office with equivalence from IBCC." },
];

const Eligibility = () => {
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
            <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Eligibility Criteria</h1>
            <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">
              Review the academic requirements for each program level before applying.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="bg-orange/5 border-b border-orange/20">
        <div className="container mx-auto px-4 md:px-6 py-4">
          <div className="flex items-center gap-3 justify-center">
            <AlertCircle className="w-4 h-4 text-orange flex-shrink-0" />
            <p className="text-sm font-body text-foreground/80">
              Eligibility criteria may vary by department. Always check the latest admission advertisement for updated requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Program Criteria */}
      <section className="container mx-auto px-4 md:px-6 py-16 md:py-20">
        <div className="max-w-4xl mx-auto space-y-8">
          {programCriteria.map((program, pi) => (
            <motion.div
              key={program.level}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: pi * 0.1 }}
              className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm"
            >
              <div className="bg-gradient-to-r from-navy to-navy-light px-6 py-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-orange/20 flex items-center justify-center">
                  <program.icon className="w-5 h-5 text-orange-light" />
                </div>
                <h2 className="text-lg font-display font-bold text-primary-foreground">{program.level}</h2>
              </div>
              <div className="p-6">
                <ul className="space-y-3">
                  {program.criteria.map((c, ci) => (
                    <li key={ci} className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-orange mt-0.5 flex-shrink-0" />
                      <span className="text-sm font-body text-foreground/80">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Special Categories */}
      <section className="bg-muted/50 border-y border-border">
        <div className="container mx-auto px-4 md:px-6 py-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange mb-3 font-body">Reserved Seats</span>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">Special Categories</h2>
          </motion.div>
          <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
            {specialCategories.map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-card rounded-2xl border border-border p-6"
              >
                <h3 className="text-sm font-display font-bold text-foreground mb-2">{cat.title}</h3>
                <p className="text-xs text-muted-foreground font-body leading-relaxed">{cat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer hideVC />
    </div>
  );
};

export default Eligibility;
