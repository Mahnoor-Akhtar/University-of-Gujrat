import { motion } from "framer-motion";
import { Shield, CheckCircle, FileText, Users, Download, AlertCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";

const principles = [
  "Respect for human dignity and rights of all research participants",
  "Informed consent must be obtained before any data collection",
  "Confidentiality and privacy of participant data must be maintained",
  "Research must be conducted with honesty, integrity, and transparency",
  "Avoiding plagiarism, data fabrication, and falsification",
  "Fair attribution and authorship in all publications",
  "Animal research must follow international ethical guidelines",
  "Environmental impact must be considered in all research activities",
];

const committees = [
  { name: "Institutional Review Board (IRB)", role: "Reviews all research involving human subjects", chair: "Dr. Samina Ashraf", meetings: "Monthly" },
  { name: "Bio-Ethics Committee", role: "Oversees biological and medical research ethics", chair: "Dr. Amna Khalid", meetings: "Quarterly" },
  { name: "Animal Ethics Committee", role: "Reviews research involving animal subjects", chair: "Dr. Hassan Raza", meetings: "As needed" },
  { name: "Research Integrity Committee", role: "Investigates allegations of research misconduct", chair: "Dr. Tariq Mehmood", meetings: "As needed" },
];

const process = [
  { step: "01", title: "Submit Ethics Application", desc: "Complete the ethics application form and submit to the relevant committee along with your research proposal." },
  { step: "02", title: "Committee Review", desc: "The ethics committee reviews your application, methodology, consent forms, and data protection measures." },
  { step: "03", title: "Feedback & Revision", desc: "You may receive feedback requiring revisions to your methodology or consent procedures." },
  { step: "04", title: "Approval Certificate", desc: "Upon satisfactory review, an ethics approval certificate is issued valid for the duration of the project." },
];

const documents = [
  "Ethics Application Form",
  "Research Proposal (Summary)",
  "Informed Consent Form Template",
  "Data Protection & Privacy Plan",
  "Risk Assessment Form",
  "Conflict of Interest Declaration",
];

const ResearchEthics = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="relative pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0"><img src={programsHero} alt="" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" /></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">For Researchers</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Research Ethics</h1>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">Ensuring integrity, transparency, and ethical conduct in all research activities.</p>
        </motion.div>
      </div>
    </section>

    <section className="bg-orange/5 border-b border-orange/20">
      <div className="container mx-auto px-4 md:px-6 py-4 flex items-center gap-3 justify-center">
        <AlertCircle className="w-4 h-4 text-orange flex-shrink-0" />
        <p className="text-sm font-body text-foreground/80">All research at UoG must receive ethics approval before data collection begins.</p>
      </div>
    </section>

    <section className="container mx-auto px-4 md:px-6 py-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-xl font-display font-bold text-foreground mb-6 flex items-center gap-2"><Shield className="w-5 h-5 text-orange" /> Core Principles</h2>
        <div className="space-y-3 mb-14">
          {principles.map((p, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
              className="flex items-start gap-3 bg-card rounded-xl border border-border px-5 py-3.5">
              <CheckCircle className="w-4 h-4 text-orange mt-0.5 flex-shrink-0" /><p className="text-sm font-body text-foreground">{p}</p>
            </motion.div>
          ))}
        </div>

        <h2 className="text-xl font-display font-bold text-foreground mb-6 flex items-center gap-2"><Users className="w-5 h-5 text-orange" /> Ethics Committees</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
          {committees.map((c, i) => (
            <motion.div key={c.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="rounded-2xl border border-border bg-card p-6">
              <h3 className="text-sm font-display font-bold text-foreground mb-1">{c.name}</h3>
              <p className="text-xs text-muted-foreground font-body mb-2">{c.role}</p>
              <p className="text-xs text-orange font-semibold font-body">Chair: {c.chair}</p>
              <p className="text-[10px] text-muted-foreground font-body">Meetings: {c.meetings}</p>
            </motion.div>
          ))}
        </div>

        <h2 className="text-xl font-display font-bold text-foreground mb-6">Approval Process</h2>
        <div className="mb-14">
          {process.map((s, i) => (
            <motion.div key={s.step} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="flex gap-5 mb-8 last:mb-0">
              <div className="flex-shrink-0 flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-orange text-primary-foreground flex items-center justify-center font-display font-bold text-sm">{s.step}</div>
                {i < process.length - 1 && <div className="w-0.5 flex-1 bg-orange/20 mt-2" />}
              </div>
              <div className="pt-2.5"><h3 className="text-base font-display font-bold text-foreground mb-1">{s.title}</h3><p className="text-sm text-muted-foreground font-body">{s.desc}</p></div>
            </motion.div>
          ))}
        </div>

        <h2 className="text-xl font-display font-bold text-foreground mb-6">Required Documents</h2>
        <div className="space-y-3">
          {documents.map((d, i) => (
            <motion.div key={d} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
              className="flex items-center gap-3 bg-card rounded-xl border border-border px-5 py-3.5">
              <FileText className="w-4 h-4 text-orange flex-shrink-0" /><p className="text-sm font-body text-foreground">{d}</p>
              <Download className="w-3.5 h-3.5 text-muted-foreground ml-auto cursor-pointer hover:text-orange transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
    <Footer hideVC />
  </div>
);

export default ResearchEthics;
