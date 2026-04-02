import { motion } from "framer-motion";
import { CreditCard, AlertCircle, Download } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";

const feeData = [
  {
    category: "Engineering Programs (BE)",
    programs: [
      { name: "Chemical Engineering", admission: "25,000", semester: "85,000", annual: "170,000" },
      { name: "Electrical Engineering", admission: "25,000", semester: "85,000", annual: "170,000" },
      { name: "Mechanical Engineering", admission: "25,000", semester: "85,000", annual: "170,000" },
    ],
  },
  {
    category: "Computing & IT (BS)",
    programs: [
      { name: "Computer Science", admission: "20,000", semester: "65,000", annual: "130,000" },
      { name: "Information Technology", admission: "20,000", semester: "65,000", annual: "130,000" },
      { name: "Software Engineering", admission: "20,000", semester: "70,000", annual: "140,000" },
    ],
  },
  {
    category: "Management Sciences",
    programs: [
      { name: "BBA", admission: "18,000", semester: "55,000", annual: "110,000" },
      { name: "BS Commerce", admission: "15,000", semester: "45,000", annual: "90,000" },
      { name: "MBA (1.5 Year)", admission: "25,000", semester: "75,000", annual: "150,000" },
    ],
  },
  {
    category: "Science Programs (BS)",
    programs: [
      { name: "Chemistry", admission: "15,000", semester: "45,000", annual: "90,000" },
      { name: "Physics", admission: "15,000", semester: "45,000", annual: "90,000" },
      { name: "Mathematics", admission: "15,000", semester: "42,000", annual: "84,000" },
      { name: "Biochemistry & Biotechnology", admission: "18,000", semester: "55,000", annual: "110,000" },
    ],
  },
  {
    category: "Arts & Social Sciences (BS)",
    programs: [
      { name: "English", admission: "12,000", semester: "38,000", annual: "76,000" },
      { name: "Economics", admission: "12,000", semester: "38,000", annual: "76,000" },
      { name: "Psychology", admission: "12,000", semester: "40,000", annual: "80,000" },
      { name: "Law (LLB 5 Year)", admission: "20,000", semester: "60,000", annual: "120,000" },
    ],
  },
  {
    category: "Graduate Programs (MS / MPhil)",
    programs: [
      { name: "MS Computer Science", admission: "30,000", semester: "90,000", annual: "180,000" },
      { name: "MPhil English", admission: "25,000", semester: "70,000", annual: "140,000" },
      { name: "MS Management Sciences", admission: "30,000", semester: "85,000", annual: "170,000" },
      { name: "MPhil Education", admission: "22,000", semester: "60,000", annual: "120,000" },
    ],
  },
];

const additionalCharges = [
  { label: "Library Security (Refundable)", amount: "5,000" },
  { label: "Student Activity Fund", amount: "2,000" },
  { label: "Examination Fee (per semester)", amount: "3,000" },
  { label: "Lab Charges (Science/Engineering)", amount: "5,000 - 10,000" },
  { label: "Transport (Optional)", amount: "8,000 - 15,000" },
  { label: "Hostel (Per Semester)", amount: "20,000 - 35,000" },
];

const FeeStructure = () => {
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
            <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Fee Structure</h1>
            <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">
              Transparent fee details for all academic programs at the University of Gujrat.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Notice */}
      <section className="bg-orange/5 border-b border-orange/20">
        <div className="container mx-auto px-4 md:px-6 py-4">
          <div className="flex items-center gap-3 justify-center">
            <AlertCircle className="w-4 h-4 text-orange flex-shrink-0" />
            <p className="text-sm font-body text-foreground/80">
              All amounts are in Pakistani Rupees (PKR). Fee structure is subject to revision by the university authorities.
            </p>
          </div>
        </div>
      </section>

      {/* Fee Tables */}
      <section className="container mx-auto px-4 md:px-6 py-16 md:py-20">
        <div className="max-w-5xl mx-auto space-y-10">
          {feeData.map((cat, ci) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ci * 0.08 }}
              className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm"
            >
              <div className="bg-gradient-to-r from-navy to-navy-light px-6 py-4 flex items-center gap-3">
                <CreditCard className="w-5 h-5 text-orange-light" />
                <h2 className="text-base font-display font-bold text-primary-foreground">{cat.category}</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-muted/50">
                      <th className="text-left px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Program</th>
                      <th className="text-right px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Admission Fee</th>
                      <th className="text-right px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Per Semester</th>
                      <th className="text-right px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-body">Annual (Est.)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cat.programs.map((prog, pi) => (
                      <tr key={pi} className="border-b border-border/50 last:border-0 hover:bg-muted/30 transition-colors">
                        <td className="px-6 py-3.5 text-sm font-semibold text-foreground font-body">{prog.name}</td>
                        <td className="px-6 py-3.5 text-sm text-muted-foreground font-body text-right">PKR {prog.admission}</td>
                        <td className="px-6 py-3.5 text-sm text-foreground font-semibold font-body text-right">PKR {prog.semester}</td>
                        <td className="px-6 py-3.5 text-sm text-orange font-bold font-body text-right">PKR {prog.annual}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Additional Charges */}
      <section className="bg-muted/50 border-y border-border">
        <div className="container mx-auto px-4 md:px-6 py-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange mb-3 font-body">Other Charges</span>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">Additional Charges</h2>
          </motion.div>
          <div className="max-w-2xl mx-auto grid gap-3">
            {additionalCharges.map((ch, i) => (
              <motion.div
                key={ch.label}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center justify-between bg-card rounded-xl border border-border px-5 py-3.5"
              >
                <p className="text-sm font-body text-foreground">{ch.label}</p>
                <p className="text-sm font-bold font-body text-orange">PKR {ch.amount}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Download CTA */}
      <section className="container mx-auto px-4 md:px-6 py-12 text-center">
        <a href="#" className="inline-flex items-center gap-2 bg-orange hover:bg-orange-dark text-primary-foreground font-bold px-8 py-3.5 rounded-full text-sm uppercase tracking-wider shadow-lg hover:shadow-xl transition-all duration-300">
          <Download className="w-4 h-4" /> Download Complete Fee Schedule
        </a>
      </section>

      <Footer hideVC />
    </div>
  );
};

export default FeeStructure;
