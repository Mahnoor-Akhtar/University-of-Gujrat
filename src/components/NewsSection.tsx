import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, ExternalLink, Bell, ArrowRight, Sparkles, ChevronDown } from "lucide-react";
import newsGrad from "@/assets/news-graduation.jpg";
import newsAdm from "@/assets/news-admissions.jpg";
import newsRes from "@/assets/news-research.jpg";

const news = [
  { img: newsGrad, title: "UOG Graduation Ceremony 2024", date: "Apr 16, 2024", tag: "Event" },
  { img: newsAdm, title: "Spring Semester Admissions Open", date: "Mar 10, 2024", tag: "Admissions" },
  { img: newsRes, title: "Research Conference on Innovation", date: "Feb 24, 2024", tag: "Research" },
];

const quickLinks = ["Student Portal", "Faculty Portal", "Library Resources", "Examination"];
const announcements = [
  "Apply Now for Fall 2024 Admissions",
  "Convocation 2024 – Important Details",
  "New Scholarship Programs Available",
];

const NewsSection = () => {
  const [quickLinksOpen, setQuickLinksOpen] = useState(true);
  const [announcementsOpen, setAnnouncementsOpen] = useState(true);

  return (
    <section id="news" className="py-20 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <span className="text-xs font-bold text-orange uppercase tracking-[0.2em] font-body">Stay Informed</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2">
                Latest <span className="text-orange-dark">News</span> & Events
              </h2>
            </motion.div>

            <div className="grid sm:grid-cols-3 gap-5">
              {news.map((item, i) => (
                <motion.a
                  key={item.title}
                  href="#"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group rounded-2xl overflow-hidden bg-card border border-border hover:shadow-lg transition-all duration-400"
                >
                  <div className="relative overflow-hidden h-48">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider bg-orange text-primary-foreground px-3 py-1 rounded-full">
                      {item.tag}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-bold text-foreground group-hover:text-orange-dark transition-colors font-display leading-snug mb-2">
                      {item.title}
                    </h3>
                    <p className="flex items-center gap-1.5 text-[11px] text-muted-foreground font-body">
                      <Calendar className="w-3 h-3" /> {item.date}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            {/* Quick Links - Collapsible */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden border border-border shadow-sm"
            >
              <button
                onClick={() => setQuickLinksOpen(!quickLinksOpen)}
                className="w-full bg-navy px-6 py-4 flex items-center justify-between cursor-pointer hover:bg-navy-light transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-orange-light" />
                  <h3 className="text-sm font-bold text-primary-foreground font-display tracking-wide">
                    Quick Links
                  </h3>
                </div>
                <ChevronDown className={`w-4 h-4 text-primary-foreground/60 transition-transform duration-300 ${quickLinksOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence initial={false}>
                {quickLinksOpen && (
                  <motion.div
                    key="quick-links-content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    style={{ overflow: "hidden" }}
                  >
                    <div className="bg-card divide-y divide-border">
                      {quickLinks.map((link) => (
                        <a
                          key={link}
                          href="#"
                          className="flex items-center justify-between px-6 py-3.5 text-sm font-medium text-foreground hover:bg-muted/50 transition-colors group font-body"
                        >
                          {link}
                          <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-orange group-hover:translate-x-1 transition-all" />
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Announcements - Collapsible */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="rounded-2xl overflow-hidden border border-border shadow-sm"
            >
              <button
                onClick={() => setAnnouncementsOpen(!announcementsOpen)}
                className="w-full bg-orange px-6 py-4 flex items-center justify-between cursor-pointer hover:bg-orange-dark transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-primary-foreground" />
                  <h3 className="text-sm font-bold text-primary-foreground font-display tracking-wide">
                    Announcements
                  </h3>
                </div>
                <ChevronDown className={`w-4 h-4 text-primary-foreground/60 transition-transform duration-300 ${announcementsOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence initial={false}>
                {announcementsOpen && (
                  <motion.div
                    key="announcements-content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    style={{ overflow: "hidden" }}
                  >
                    <div className="bg-card divide-y divide-border">
                      {announcements.map((a) => (
                        <a
                          key={a}
                          href="#"
                          className="flex items-start gap-3 px-6 py-3.5 text-sm text-foreground hover:bg-orange-50 transition-colors group font-body"
                        >
                          <ExternalLink className="w-4 h-4 mt-0.5 text-orange flex-shrink-0" />
                          <span className="group-hover:text-orange-dark transition-colors text-[13px]">{a}</span>
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
