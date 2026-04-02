import { motion } from "framer-motion";
import { Award, CheckCircle, Users, Globe, Heart, GraduationCap, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";
import convocation from "@/assets/convocation.jpg";
import campusAerial from "@/assets/campus-aerial.jpg";

const scholarships = [
  {
    icon: Award,
    title: "Merit-Based Scholarship",
    coverage: "50% - 100% Tuition Waiver",
    tag: "Most Popular",
    eligibility: [
      "CGPA 3.5+ or 80%+ marks in previous degree",
      "No disciplinary action on record",
      "Full-time enrolled student",
      "Maintain CGPA 3.5+ each semester to continue",
    ],
    desc: "Awarded to top academic performers in each faculty. Automatically considered based on admission merit.",
  },
  {
    icon: Heart,
    title: "Need-Based Financial Aid",
    coverage: "25% - 75% Tuition Waiver",
    tag: "Apply Now",
    eligibility: [
      "Family income below PKR 50,000/month",
      "Income certificate from competent authority",
      "Minimum CGPA 2.5 or 2nd Division",
      "Apply through Financial Aid Office",
    ],
    desc: "For students from economically disadvantaged backgrounds. Includes partial fee waiver and monthly stipend for qualifying students.",
  },
  {
    icon: GraduationCap,
    title: "HEC Need-Based Scholarship",
    coverage: "Full Tuition + Stipend",
    eligibility: [
      "Pakistani national enrolled in HEC recognized program",
      "Family income below PKR 45,000/month",
      "Minimum 60% marks or CGPA 2.5",
      "Apply online via HEC portal",
    ],
    desc: "Funded by the Higher Education Commission of Pakistan for deserving undergraduate students across the country.",
  },
  {
    icon: Users,
    title: "Sports Scholarship",
    coverage: "50% - 100% Tuition Waiver",
    eligibility: [
      "National or provincial level athlete",
      "Certificate from relevant sports federation",
      "Active participation in university sports",
      "Maintain satisfactory academic progress",
    ],
    desc: "For outstanding athletes representing the university at national and international competitions.",
  },
  {
    icon: Globe,
    title: "Ehsaas Undergraduate Scholarship",
    coverage: "Full Tuition + Living Stipend",
    tag: "Government",
    eligibility: [
      "Admitted in 1st semester of 4-year degree",
      "Family income below poverty line",
      "Score above 50% in intermediate",
      "Apply through Ehsaas portal",
    ],
    desc: "Government of Pakistan's flagship scholarship program providing 50,000 scholarships annually to deserving students nationwide.",
  },
  {
    icon: Award,
    title: "Punjab Educational Endowment Fund (PEEF)",
    coverage: "Full Tuition Waiver",
    tag: "Provincial",
    eligibility: [
      "Domicile holder of Punjab",
      "Marks above 60% in last examination",
      "Family income below PKR 300,000/year",
      "Apply through PEEF website",
    ],
    desc: "Provincial government scholarship for bright students from Punjab who cannot afford quality higher education.",
  },
];

const stats = [
  { value: "2,500+", label: "Scholarships Awarded Annually" },
  { value: "PKR 150M+", label: "Financial Aid Disbursed" },
  { value: "40%", label: "Students on Financial Support" },
  { value: "6", label: "Scholarship Programs" },
];

const Scholarships = () => {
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
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Financial Aid</span>
            <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Scholarships & Aid</h1>
            <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">
              We believe financial constraints should never hinder academic excellence. Explore our scholarship opportunities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-muted border-b border-border">
        <div className="container mx-auto px-4 md:px-6 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-xl md:text-2xl font-display font-bold text-orange">{s.value}</p>
                <p className="text-[11px] text-muted-foreground font-body mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Images */}
      <section className="container mx-auto px-4 md:px-6 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.img initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} src={convocation} alt="Scholarship recipients" className="w-full h-56 object-cover rounded-2xl" />
          <motion.img initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} src={campusAerial} alt="University campus" className="w-full h-56 object-cover rounded-2xl" />
        </div>
      </section>

      {/* Scholarships Grid */}
      <section className="container mx-auto px-4 md:px-6 py-16 md:py-20">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {scholarships.map((sch, i) => (
            <motion.div
              key={sch.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm hover:shadow-md transition-all group"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-orange/10 flex items-center justify-center group-hover:bg-orange/20 transition-colors">
                    <sch.icon className="w-5 h-5 text-orange" />
                  </div>
                  {sch.tag && (
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-orange/10 text-orange px-2.5 py-1 rounded-full border border-orange/20">
                      {sch.tag}
                    </span>
                  )}
                </div>
                <h3 className="text-base font-display font-bold text-foreground mb-1">{sch.title}</h3>
                <p className="text-sm font-bold text-orange mb-3 font-body">{sch.coverage}</p>
                <p className="text-xs text-muted-foreground font-body leading-relaxed mb-4">{sch.desc}</p>
                <div className="border-t border-border/50 pt-4">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2 font-body">Eligibility</p>
                  <ul className="space-y-1.5">
                    {sch.eligibility.map((e) => (
                      <li key={e} className="flex items-start gap-2 text-xs text-foreground/70 font-body">
                        <CheckCircle className="w-3.5 h-3.5 text-orange mt-0.5 flex-shrink-0" />
                        {e}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-dark to-navy-light" />
        <div className="relative container mx-auto px-4 md:px-6 py-16 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-primary-foreground mb-4">
              Need Help with <span className="text-orange">Financial Aid?</span>
            </h2>
            <p className="text-primary-foreground/70 font-body text-sm max-w-lg mx-auto mb-6">
              Visit the Financial Aid Office at the Admin Block or contact us for guidance on available scholarships and the application process.
            </p>
            <a href="#" className="inline-flex items-center gap-2 bg-orange hover:bg-orange-dark text-primary-foreground font-bold px-8 py-3.5 rounded-full text-sm uppercase tracking-wider shadow-lg transition-all duration-300">
              Contact Financial Aid Office <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>

      <Footer hideVC />
    </div>
  );
};

export default Scholarships;
