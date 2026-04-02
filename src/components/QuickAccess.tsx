import { motion } from "framer-motion";
import { BookOpen, GraduationCap, Newspaper, Lightbulb, Trees } from "lucide-react";
import { Link } from "react-router-dom";

const items = [
  { icon: BookOpen, label: "Admissions", desc: "Apply for 2024", bg: "bg-orange-50", iconColor: "text-orange-dark", borderColor: "border-orange-200", href: "/admissions" },
  { icon: GraduationCap, label: "Programs", desc: "120+ courses", bg: "bg-blue-50", iconColor: "text-navy", borderColor: "border-blue-200", href: "/programs" },
  { icon: Newspaper, label: "News & Events", desc: "Stay updated", bg: "bg-emerald-50", iconColor: "text-emerald-600", borderColor: "border-emerald-200", href: "/news-events" },
  { icon: Lightbulb, label: "Research", desc: "Innovation hub", bg: "bg-violet-50", iconColor: "text-violet-600", borderColor: "border-violet-200", href: "/research" },
  { icon: Trees, label: "Campus Life", desc: "Explore UOG", bg: "bg-sky-50", iconColor: "text-sky-600", borderColor: "border-sky-200", href: "/campus-life" },
];

const QuickAccess = () => {
  return (
    <section className="py-16 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="text-xs font-bold text-orange uppercase tracking-[0.2em] font-body">Quick Access</span>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mt-2">
            What are you looking for?
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5">
          {items.map((item, i) => (
            <motion.div key={item.label}>
              <Link
                to={item.href}
                className={`group flex flex-col items-center gap-3 p-6 rounded-2xl ${item.bg} border ${item.borderColor} hover:shadow-lg transition-shadow duration-300 cursor-pointer`}
              >
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  whileHover={{ y: -6 }}
                  className="flex flex-col items-center gap-3"
                >
                  <div className="w-14 h-14 rounded-2xl bg-card flex items-center justify-center shadow-sm">
                    <item.icon className={`w-7 h-7 ${item.iconColor} group-hover:scale-110 transition-transform duration-300`} />
                  </div>
                  <div className="text-center">
                    <span className="text-sm font-bold text-foreground font-display block">{item.label}</span>
                    <span className="text-[11px] text-muted-foreground font-body">{item.desc}</span>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickAccess;
