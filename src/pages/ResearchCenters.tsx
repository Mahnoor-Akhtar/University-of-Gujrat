import { motion } from "framer-motion";
import { Building, Users, FlaskConical, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";

const centers = [
  { name: "Centre for Advanced Studies in AI", director: "Dr. Ahmed Khan", established: "2020", departments: "Computer Science, Software Engineering", focus: "Machine learning, NLP, computer vision, data analytics", projects: 8, publications: 45 },
  { name: "Centre for Biotechnology Research", director: "Dr. Amna Khalid", established: "2018", departments: "Biochemistry, Botany, Zoology", focus: "Molecular biology, genetics, bioremediation", projects: 6, publications: 38 },
  { name: "Centre for Energy & Environment", director: "Dr. Usman Ali", established: "2019", departments: "Chemical, Electrical, Environmental Sciences", focus: "Renewable energy, waste management, green chemistry", projects: 5, publications: 30 },
  { name: "Centre for Social Policy Research", director: "Dr. Imran Shah", established: "2017", departments: "Economics, Sociology, Political Science", focus: "Public policy, governance, development studies", projects: 7, publications: 55 },
  { name: "Centre for Material Sciences", director: "Dr. Rizwan Ahmad", established: "2021", departments: "Physics, Chemistry, Mechanical Engineering", focus: "Nanomaterials, polymers, composites", projects: 4, publications: 22 },
  { name: "Centre for Language & Literary Studies", director: "Dr. Fatima Noor", established: "2016", departments: "English, Translation Studies", focus: "Linguistics, comparative literature, ELT research", projects: 3, publications: 40 },
];

const ResearchCenters = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="relative pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0"><img src={programsHero} alt="" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" /></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">For Researchers</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Research Centers</h1>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">Interdisciplinary research centers driving innovation across multiple fields.</p>
        </motion.div>
      </div>
    </section>
    <section className="container mx-auto px-4 md:px-6 py-16">
      <div className="max-w-4xl mx-auto space-y-6">
        {centers.map((c, i) => (
          <motion.div key={c.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
            className="rounded-2xl border border-border bg-card overflow-hidden hover:shadow-md transition-shadow">
            <div className="bg-gradient-to-r from-navy to-navy-light px-6 py-4 flex items-center gap-3">
              <Building className="w-5 h-5 text-orange-light" />
              <div><h2 className="text-base font-display font-bold text-primary-foreground">{c.name}</h2><p className="text-[10px] text-primary-foreground/60 font-body">Est. {c.established} · Director: {c.director}</p></div>
            </div>
            <div className="p-6">
              <p className="text-sm text-muted-foreground font-body mb-4"><strong className="text-foreground">Focus:</strong> {c.focus}</p>
              <p className="text-xs text-muted-foreground font-body mb-4"><strong className="text-foreground">Departments:</strong> {c.departments}</p>
              <div className="flex gap-6">
                <div><p className="text-lg font-display font-bold text-orange">{c.projects}</p><p className="text-[10px] text-muted-foreground font-body">Projects</p></div>
                <div><p className="text-lg font-display font-bold text-orange">{c.publications}</p><p className="text-[10px] text-muted-foreground font-body">Publications</p></div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
    <Footer hideVC />
  </div>
);

export default ResearchCenters;
