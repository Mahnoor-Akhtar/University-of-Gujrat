import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Search, ExternalLink } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";

const pubs = [
  { title: "Deep Learning Approaches for Urdu Text Classification", authors: "Khan A., Malik S., Iqbal F.", journal: "IEEE Access", year: "2024", type: "Journal", citations: 23 },
  { title: "Biofortification Strategies for Zinc-Enriched Wheat", authors: "Khalid A., Naz S.", journal: "Plant Science", year: "2024", type: "Journal", citations: 18 },
  { title: "Smart Grid Optimization Using Reinforcement Learning", authors: "Ali U., Mehmood S.", journal: "Energy Reports", year: "2024", type: "Journal", citations: 12 },
  { title: "Gender Disparities in Rural Education Access", authors: "Bibi Z., Ashraf S.", journal: "Journal of Education Policy", year: "2024", type: "Journal", citations: 9 },
  { title: "CRISPR-Cas9 Applications in Pakistani Agriculture", authors: "Khalid A., Hussain A.", journal: "Frontiers in Plant Science", year: "2023", type: "Journal", citations: 31 },
  { title: "Federated Learning in Healthcare: A Comprehensive Survey", authors: "Khan A., Javed K.", journal: "Journal of AI Research", year: "2023", type: "Journal", citations: 45 },
  { title: "Constitutional Developments in Pakistan: 2010-2023", authors: "Mehmood T.", journal: "Asian Journal of Law & Society", year: "2023", type: "Journal", citations: 8 },
  { title: "Nanomaterials for Water Purification: A Review", authors: "Ahmad R., Tariq A.", journal: "Environmental Nanotechnology", year: "2023", type: "Review", citations: 27 },
  { title: "Impact of Microfinance on Women Entrepreneurs", authors: "Shah I., Bibi Z.", journal: "Development Policy Review", year: "2023", type: "Journal", citations: 14 },
  { title: "IoT-based Smart Campus Architecture", authors: "Iqbal F., Javed K.", journal: "IEEE IoT Journal", year: "2022", type: "Conference", citations: 19 },
  { title: "Machine Learning for Urdu Sentiment Analysis", authors: "Malik S., Khan A.", journal: "ACL Workshop Proceedings", year: "2022", type: "Conference", citations: 35 },
  { title: "Solar Cell Efficiency Enhancement via Perovskites", authors: "Ali U., Parveen N.", journal: "Solar Energy Materials", year: "2022", type: "Journal", citations: 22 },
];

const Publications = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const years = ["All", "2024", "2023", "2022"];
  const filtered = pubs.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.authors.toLowerCase().includes(search.toLowerCase()) || p.journal.toLowerCase().includes(search.toLowerCase());
    const matchYear = filter === "All" || p.year === filter;
    return matchSearch && matchYear;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="relative pt-28 pb-16 overflow-hidden">
        <div className="absolute inset-0"><img src={programsHero} alt="" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" /></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">For Researchers</span>
            <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Publications</h1>
            <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">Browse research publications by UoG faculty and researchers.</p>
          </motion.div>
        </div>
      </section>
      <section className="bg-muted border-b border-border">
        <div className="container mx-auto px-4 md:px-6 py-5">
          <div className="max-w-3xl mx-auto flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input type="text" placeholder="Search by title, author, or journal..." value={search} onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-border bg-card text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-orange/30 transition-all" />
            </div>
            <div className="flex gap-2">
              {years.map(y => (
                <button key={y} onClick={() => setFilter(y)} className={`px-4 py-2.5 rounded-xl text-xs font-bold font-body uppercase tracking-wider transition-colors ${filter === y ? "bg-orange text-primary-foreground" : "bg-card border border-border text-muted-foreground hover:text-foreground"}`}>{y}</button>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="container mx-auto px-4 md:px-6 py-16">
        <div className="max-w-4xl mx-auto space-y-4">
          {filtered.map((p, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
              className="bg-card rounded-2xl border border-border px-6 py-5 hover:shadow-sm transition-shadow">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-sm font-display font-bold text-foreground mb-1">{p.title}</h3>
                  <p className="text-xs text-muted-foreground font-body mb-2">{p.authors}</p>
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-xs font-semibold text-orange font-body">{p.journal}</span>
                    <span className="text-[10px] text-muted-foreground font-body">· {p.year}</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-muted text-muted-foreground px-2 py-0.5 rounded-full">{p.type}</span>
                    <span className="text-[10px] text-muted-foreground font-body">{p.citations} citations</span>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-1" />
              </div>
            </motion.div>
          ))}
          {filtered.length === 0 && <div className="text-center py-12"><BookOpen className="w-10 h-10 text-muted-foreground mx-auto mb-3" /><p className="text-sm text-muted-foreground font-body">No publications found</p></div>}
        </div>
      </section>
      <Footer hideVC />
    </div>
  );
};

export default Publications;
