import { motion } from "framer-motion";
import { GraduationCap, Users, FlaskConical, BookOpen, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";

interface FacultyPageProps {
  name: string;
  tagline: string;
  description: string;
  departments: { name: string; programs: string[] }[];
  stats: { label: string; value: string }[];
}

const facultyPages: Record<string, FacultyPageProps> = {
  "engineering": {
    name: "Faculty of Engineering & Technology",
    tagline: "Innovation Through Engineering",
    description: "The Faculty of Engineering & Technology offers cutting-edge programs in Chemical, Electrical, and Mechanical Engineering with modern labs and industry partnerships.",
    departments: [
      { name: "Department of Chemical Engineering", programs: ["BE Chemical Engineering", "MS Chemical Engineering"] },
      { name: "Department of Electrical Engineering", programs: ["BE Electrical Engineering", "MS Electrical Engineering", "PhD Electrical Engineering"] },
      { name: "Department of Mechanical Engineering", programs: ["BE Mechanical Engineering", "MS Mechanical Engineering"] },
    ],
    stats: [{ label: "Students", value: "800+" }, { label: "Faculty", value: "45" }, { label: "Labs", value: "12" }, { label: "Programs", value: "8" }],
  },
  "sciences": {
    name: "Faculty of Science",
    tagline: "Discovering the Natural World",
    description: "The Faculty of Science is home to 9 departments covering the fundamental and applied sciences, with strong emphasis on laboratory research and fieldwork.",
    departments: [
      { name: "Department of Chemistry", programs: ["BS Chemistry", "MPhil Chemistry", "PhD Chemistry"] },
      { name: "Department of Physics", programs: ["BS Physics", "MPhil Physics", "PhD Physics"] },
      { name: "Department of Mathematics", programs: ["BS Mathematics", "MPhil Mathematics", "PhD Mathematics"] },
      { name: "Department of Biochemistry & Biotechnology", programs: ["BS Biochemistry", "MPhil Biotechnology"] },
      { name: "Department of Botany", programs: ["BS Botany", "MPhil Botany"] },
      { name: "Department of Zoology", programs: ["BS Zoology", "MPhil Zoology"] },
      { name: "Department of Environmental Sciences", programs: ["BS Environmental Sciences"] },
      { name: "Department of Statistics", programs: ["BS Statistics"] },
      { name: "Department of Geography", programs: ["BS Geography"] },
    ],
    stats: [{ label: "Students", value: "2,500+" }, { label: "Faculty", value: "85" }, { label: "Labs", value: "25" }, { label: "Programs", value: "20+" }],
  },
  "arts": {
    name: "Faculty of Arts",
    tagline: "Language, Culture & Expression",
    description: "The Faculty of Arts nurtures critical thinking, creativity, and cultural awareness through programs in languages, media, law, and Islamic studies.",
    departments: [
      { name: "Department of English", programs: ["BS English", "MPhil English", "PhD English"] },
      { name: "Department of Islamic Studies", programs: ["BS Islamic Studies", "MPhil Islamic Studies"] },
      { name: "Centre for Languages & Translation", programs: ["BS Translation Studies"] },
      { name: "Centre for Media & Communication", programs: ["BS Media Studies"] },
      { name: "Department of Physical Education", programs: ["BS Sports Sciences"] },
      { name: "School of Law", programs: ["LLB (5 Year)", "LLM"] },
    ],
    stats: [{ label: "Students", value: "1,800+" }, { label: "Faculty", value: "60" }, { label: "Departments", value: "6" }, { label: "Programs", value: "12" }],
  },
  "business": {
    name: "Faculty of Management & Administrative Sciences",
    tagline: "Leaders of Tomorrow",
    description: "Preparing future business leaders with programs in Commerce, Management Sciences, and Hospitality Management with strong industry linkages.",
    departments: [
      { name: "Department of Commerce", programs: ["BS Commerce", "M.Com"] },
      { name: "Department of Management Sciences", programs: ["BBA", "MBA (1.5 Year)", "MBA (2.5 Year)", "MS Management", "PhD Management"] },
      { name: "Institute of Hotel & Restaurant Management", programs: ["BS Hospitality Management"] },
    ],
    stats: [{ label: "Students", value: "1,200+" }, { label: "Faculty", value: "35" }, { label: "Programs", value: "8" }, { label: "Partners", value: "20+" }],
  },
  "medicine": {
    name: "Faculty of Medicine & Health Sciences",
    tagline: "Healing Through Knowledge",
    description: "The Faculty of Medicine & Health Sciences is under development, with plans for programs in Public Health, Nursing, and Allied Health Sciences.",
    departments: [
      { name: "Department of Public Health (Proposed)", programs: ["BS Public Health (Upcoming)"] },
      { name: "Department of Nursing (Proposed)", programs: ["BS Nursing (Upcoming)"] },
      { name: "Department of Pharmacy (Proposed)", programs: ["Pharm-D (Upcoming)"] },
    ],
    stats: [{ label: "Status", value: "Planned" }, { label: "Programs", value: "3" }, { label: "Launch", value: "2026" }, { label: "Seats", value: "TBD" }],
  },
  "law": {
    name: "School of Law",
    tagline: "Justice, Ethics & Governance",
    description: "The School of Law offers comprehensive legal education with moot courts, legal aid clinics, and partnerships with the judiciary and bar councils.",
    departments: [
      { name: "School of Law", programs: ["LLB (5 Year)", "LLM", "PhD Law (Upcoming)"] },
    ],
    stats: [{ label: "Students", value: "300+" }, { label: "Faculty", value: "15" }, { label: "Moot Courts", value: "4/year" }, { label: "Programs", value: "3" }],
  },
};

const FacultyPage = ({ slug }: { slug: string }) => {
  const data = facultyPages[slug];
  if (!data) return null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="relative pt-28 pb-16 overflow-hidden">
        <div className="absolute inset-0"><img src={programsHero} alt="" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" /></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Faculties</span>
            <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">{data.name}</h1>
            <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">{data.tagline}</p>
          </motion.div>
        </div>
      </section>

      <section className="bg-muted border-b border-border">
        <div className="container mx-auto px-4 md:px-6 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {data.stats.map((s) => (
              <div key={s.label}><p className="text-xl md:text-2xl font-display font-bold text-orange">{s.value}</p><p className="text-[11px] text-muted-foreground font-body mt-0.5">{s.label}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-base text-muted-foreground font-body leading-relaxed mb-12">{data.description}</motion.p>

          <h2 className="text-xl font-display font-bold text-foreground mb-6 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-orange" /> Departments & Programs
          </h2>
          <div className="space-y-5">
            {data.departments.map((dept, di) => (
              <motion.div key={dept.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: di * 0.08 }}
                className="rounded-2xl border border-border bg-card overflow-hidden">
                <div className="px-6 py-4 bg-gradient-to-r from-navy/5 to-transparent border-b border-border/50">
                  <h3 className="text-sm font-display font-bold text-foreground">{dept.name}</h3>
                </div>
                <div className="p-5 flex flex-wrap gap-2">
                  {dept.programs.map((p) => (
                    <span key={p} className="text-xs font-body font-semibold bg-orange/10 text-orange border border-orange/20 px-3 py-1.5 rounded-full">{p}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-dark to-navy-light" />
        <div className="relative container mx-auto px-4 md:px-6 py-14 text-center">
          <h2 className="text-2xl font-display font-bold text-primary-foreground mb-4">Interested in <span className="text-orange">Joining?</span></h2>
          <Link to="/how-to-apply" className="inline-flex items-center gap-2 bg-orange hover:bg-orange-dark text-primary-foreground font-bold px-8 py-3.5 rounded-full text-sm uppercase tracking-wider shadow-lg transition-all duration-300">
            Apply Now <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
      <Footer hideVC />
    </div>
  );
};

export default FacultyPage;
export { facultyPages };
