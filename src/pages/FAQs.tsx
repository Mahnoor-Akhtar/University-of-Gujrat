import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, ChevronDown, Search } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";

const faqCategories = [
  {
    category: "Admission Process",
    faqs: [
      { q: "When do admissions open?", a: "Fall admissions typically open in July and Spring admissions in January. Check the Important Dates page for exact schedules." },
      { q: "Can I apply to multiple programs?", a: "Yes, you can select up to 3 program preferences in your application. Admission will be offered based on merit and seat availability." },
      { q: "Is the entry test mandatory?", a: "Yes, UoG-GAT is mandatory for all undergraduate programs. Graduate programs may accept GAT-General or GRE scores." },
      { q: "How is merit calculated?", a: "Merit is calculated based on a combination of academic marks (Matric + Intermediate) and UoG-GAT entry test score. Weightage varies by program." },
      { q: "Can I change my program after admission?", a: "Program change is possible within the first 2 weeks of classes, subject to seat availability and meeting the merit criteria of the new program." },
    ],
  },
  {
    category: "Fee & Scholarships",
    faqs: [
      { q: "What are the payment methods?", a: "Fees can be paid via bank challan at HBL, Bank Al-Habib, or through JazzCash/Easypaisa. Online banking is also accepted." },
      { q: "Is there a fee installment plan?", a: "Yes, students can apply for a fee installment plan through the Treasurer's Office. Approval is subject to the university's policy." },
      { q: "How do I apply for a scholarship?", a: "Merit scholarships are automatic. For need-based aid, submit an application to the Financial Aid Office with income proof and other documents." },
      { q: "Are hostel fees included in tuition?", a: "No, hostel fees are separate and charged per semester. Details are available on the Fee Structure page." },
    ],
  },
  {
    category: "Academic Matters",
    faqs: [
      { q: "What is the semester system?", a: "UoG follows a semester system with two regular semesters (Fall & Spring) and an optional Summer semester. Each semester is approximately 18 weeks." },
      { q: "What is the minimum attendance requirement?", a: "Students must maintain a minimum of 75% attendance in each course. Below 75% results in being marked 'Short' and not eligible for the final exam." },
      { q: "Can I take extra courses?", a: "Yes, with the approval of your department, you can register for additional courses (up to a maximum credit hour limit per semester)." },
      { q: "What is the grading system?", a: "UoG uses a 4.0 GPA scale. A = 4.0, B+ = 3.5, B = 3.0, C+ = 2.5, C = 2.0, D = 1.0, F = 0.0. Minimum CGPA of 2.0 is required to remain enrolled." },
    ],
  },
  {
    category: "Campus & Student Life",
    faqs: [
      { q: "Is hostel accommodation available?", a: "Yes, separate hostel facilities are available for male and female students. Rooms are allocated on a first-come, first-served basis." },
      { q: "Is there a transport service?", a: "UoG provides bus service covering major routes in Gujrat and surrounding areas. Transport cards can be obtained from the Transport Office." },
      { q: "Are there sports facilities?", a: "Yes, UoG has a sports complex with cricket ground, football field, basketball court, gymnasium, and an indoor games area." },
      { q: "Is Wi-Fi available on campus?", a: "Yes, free Wi-Fi is available across the campus including hostels, libraries, and academic blocks." },
    ],
  },
];

const FAQs = () => {
  const [openIndex, setOpenIndex] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const toggleFaq = (key: string) => setOpenIndex(openIndex === key ? null : key);

  const filteredCategories = faqCategories.map(cat => ({
    ...cat,
    faqs: cat.faqs.filter(f => f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase())),
  })).filter(cat => cat.faqs.length > 0);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="relative pt-28 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <img src={programsHero} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm" />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Help Center</span>
            <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Frequently Asked Questions</h1>
            <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">
              Find answers to common questions about admissions, academics, and campus life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search */}
      <section className="bg-muted border-b border-border">
        <div className="container mx-auto px-4 md:px-6 py-5">
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search questions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-border bg-card text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-orange/30 focus:border-orange/50 transition-all"
            />
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="container mx-auto px-4 md:px-6 py-16">
        <div className="max-w-3xl mx-auto space-y-12">
          {filteredCategories.map((cat) => (
            <div key={cat.category}>
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-lg font-display font-bold text-foreground mb-5 flex items-center gap-2"
              >
                <HelpCircle className="w-5 h-5 text-orange" /> {cat.category}
              </motion.h2>
              <div className="space-y-3">
                {cat.faqs.map((faq, fi) => {
                  const key = `${cat.category}-${fi}`;
                  return (
                    <motion.div
                      key={key}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: fi * 0.04 }}
                      className="rounded-2xl border border-border bg-card overflow-hidden"
                    >
                      <button onClick={() => toggleFaq(key)} className="w-full flex items-center justify-between px-5 py-4 text-left group">
                        <p className="text-sm font-semibold text-foreground font-body pr-4">{faq.q}</p>
                        <ChevronDown className={`w-4 h-4 text-muted-foreground flex-shrink-0 transition-transform duration-300 ${openIndex === key ? "rotate-180" : ""}`} />
                      </button>
                      <AnimatePresence>
                        {openIndex === key && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                            <div className="px-5 pb-4 border-t border-border/50 pt-3">
                              <p className="text-sm text-muted-foreground font-body leading-relaxed">{faq.a}</p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
          {filteredCategories.length === 0 && (
            <div className="text-center py-12">
              <HelpCircle className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm text-muted-foreground font-body">No questions found matching "{search}"</p>
            </div>
          )}
        </div>
      </section>
      <Footer hideVC />
    </div>
  );
};

export default FAQs;
