import { motion } from "framer-motion";
import { DollarSign, CheckCircle, Calendar, ArrowRight, ExternalLink } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";

const grants = [
  { name: "National Research Program for Universities (NRPU)", agency: "Higher Education Commission (HEC)", amount: "Up to PKR 10M", deadline: "Rolling", eligibility: ["PhD faculty at HEC-recognized university", "Minimum 3 publications in last 5 years", "Collaborative proposals preferred"], url: "#" },
  { name: "Pakistan Science Foundation (PSF) Grants", agency: "Ministry of Science & Technology", amount: "Up to PKR 5M", deadline: "March & September", eligibility: ["Full-time faculty members", "Research aligned with national priorities", "Institutional endorsement required"], url: "#" },
  { name: "Punjab Agricultural Research Board (PARB)", agency: "Government of Punjab", amount: "Up to PKR 8M", deadline: "January", eligibility: ["Agriculture & allied sciences research", "Punjab-based institution", "Multi-disciplinary teams preferred"], url: "#" },
  { name: "UoG Internal Research Fund", agency: "University of Gujrat", amount: "Up to PKR 2M", deadline: "July", eligibility: ["Full-time UoG faculty", "Minimum Assistant Professor", "No active internal grant"], url: "#" },
  { name: "HEC Technology Development Fund (TDF)", agency: "Higher Education Commission", amount: "Up to PKR 15M", deadline: "Rolling", eligibility: ["Industry-applicable research", "Prototype or product development", "Industry partner letter of intent"], url: "#" },
  { name: "International Research Collaboration Grants", agency: "Various International Agencies", amount: "Varies", deadline: "Varies", eligibility: ["Joint proposal with international partner", "Minimum 2 co-PIs (one local, one foreign)", "Strong publication record"], url: "#" },
];

const FundingGrants = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="relative pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0"><img src={programsHero} alt="" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" /></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">For Researchers</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Funding & Grants</h1>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">Explore funding opportunities for your research projects.</p>
        </motion.div>
      </div>
    </section>
    <section className="container mx-auto px-4 md:px-6 py-16">
      <div className="max-w-4xl mx-auto space-y-6">
        {grants.map((g, i) => (
          <motion.div key={g.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
            className="rounded-2xl border border-border bg-card overflow-hidden hover:shadow-md transition-shadow">
            <div className="px-6 py-5">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <h2 className="text-base font-display font-bold text-foreground">{g.name}</h2>
                  <p className="text-xs text-orange font-semibold font-body">{g.agency}</p>
                </div>
                <span className="text-sm font-display font-bold text-orange whitespace-nowrap">{g.amount}</span>
              </div>
              <div className="flex items-center gap-4 mb-4 text-xs text-muted-foreground font-body">
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Deadline: {g.deadline}</span>
              </div>
              <div className="border-t border-border/50 pt-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2 font-body">Eligibility</p>
                <ul className="space-y-1.5">
                  {g.eligibility.map(e => (
                    <li key={e} className="flex items-start gap-2 text-xs text-foreground/70 font-body">
                      <CheckCircle className="w-3.5 h-3.5 text-orange mt-0.5 flex-shrink-0" />{e}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-dark to-navy-light" />
      <div className="relative container mx-auto px-4 md:px-6 py-14 text-center">
        <h2 className="text-2xl font-display font-bold text-primary-foreground mb-4">Need Help with <span className="text-orange">Grant Applications?</span></h2>
        <p className="text-primary-foreground/70 font-body text-sm max-w-lg mx-auto mb-6">The Office of Research, Innovation & Commercialization (ORIC) provides support for proposal writing and grant management.</p>
        <a href="#" className="inline-flex items-center gap-2 bg-orange hover:bg-orange-dark text-primary-foreground font-bold px-8 py-3.5 rounded-full text-sm uppercase tracking-wider shadow-lg transition-all duration-300">Contact ORIC <ArrowRight className="w-4 h-4" /></a>
      </div>
    </section>
    <Footer hideVC />
  </div>
);

export default FundingGrants;
