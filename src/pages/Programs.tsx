import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, GraduationCap, BookOpen, Users, Award, Globe, FlaskConical, Laptop, ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import programsHero from "@/assets/programs-hero.jpg";

interface Department {
  name: string;
}

interface Faculty {
  name: string;
  departments: Department[];
}

const faculties: Faculty[] = [
  {
    name: "Faculty of Architecture, Design and Fine Arts",
    departments: [
      { name: "Department of Architecture" },
      { name: "Department of Design" },
      { name: "Department of Fine Arts" },
    ],
  },
  {
    name: "Faculty of Arts",
    departments: [
      { name: "Centre for Languages and Translation Studies" },
      { name: "Centre for Media and Communication Studies" },
      { name: "Department of English" },
      { name: "Department of Islamic Studies" },
      { name: "Department of Physical Education and Sports Sciences" },
      { name: "School of Law" },
    ],
  },
  {
    name: "Faculty of Computing and Information Technology",
    departments: [
      { name: "Department of Computer Science" },
      { name: "Department of Information Technology" },
      { name: "Department of Software Engineering" },
    ],
  },
  {
    name: "Faculty of Engineering & Technology",
    departments: [
      { name: "Department of Chemical Engineering" },
      { name: "Department of Electrical Engineering" },
      { name: "Department of Mechanical Engineering" },
    ],
  },
  {
    name: "Faculty of Management & Administrative Sciences",
    departments: [
      { name: "Department of Commerce" },
      { name: "Department of Management Sciences" },
      { name: "Institute of Hotel and Restaurant Management" },
    ],
  },
  {
    name: "Faculty of Science",
    departments: [
      { name: "Department of Biochemistry & Biotechnology" },
      { name: "Department of Botany" },
      { name: "Department of Chemistry" },
      { name: "Department of Environmental Sciences" },
      { name: "Department of Geography" },
      { name: "Department of Mathematics" },
      { name: "Department of Physics" },
      { name: "Department of Statistics" },
      { name: "Department of Zoology" },
    ],
  },
  {
    name: "Faculty of Social Sciences",
    departments: [
      { name: "Department of Economics" },
      { name: "Department of Education" },
      { name: "Department of History & Pak Studies" },
      { name: "Department of Political Science & International Relations" },
      { name: "Department of Psychology" },
      { name: "Department of Sociology" },
    ],
  },
];

const Programs = () => {
  const [expandedFaculty, setExpandedFaculty] = useState<string | null>(null);

  const toggleFaculty = (name: string) => {
    setExpandedFaculty(expandedFaculty === name ? null : name);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Banner */}
      <section className="relative pt-28 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <img src={programsHero} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-navy-dark/80 backdrop-blur-sm" />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">
              Academic Programs
            </span>
            <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">
              Faculties & Departments
            </h1>
            <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">
              University of Gujrat offers a wide range of academic programs across 7 faculties and 30+ departments.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="bg-muted border-b border-border">
        <div className="container mx-auto px-4 md:px-6 py-6">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <GraduationCap className="w-6 h-6 text-orange mx-auto mb-1" />
              <p className="text-2xl font-display font-bold text-foreground">7</p>
              <p className="text-xs text-muted-foreground font-body">Faculties</p>
            </div>
            <div>
              <BookOpen className="w-6 h-6 text-orange mx-auto mb-1" />
              <p className="text-2xl font-display font-bold text-foreground">30+</p>
              <p className="text-xs text-muted-foreground font-body">Departments</p>
            </div>
            <div>
              <Users className="w-6 h-6 text-orange mx-auto mb-1" />
              <p className="text-2xl font-display font-bold text-foreground">100+</p>
              <p className="text-xs text-muted-foreground font-body">Programs</p>
            </div>
          </div>
        </div>
      </section>

      {/* Faculties List */}
      <section className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="max-w-4xl mx-auto space-y-4">
          {faculties.map((faculty, fi) => (
            <motion.div
              key={faculty.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: fi * 0.06, duration: 0.4 }}
              className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <button
                onClick={() => toggleFaculty(faculty.name)}
                className="w-full flex items-center justify-between px-6 py-5 text-left group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-orange/10 flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-5 h-5 text-orange" />
                  </div>
                  <div>
                    <h2 className="text-base md:text-lg font-display font-bold text-foreground group-hover:text-navy transition-colors">
                      {faculty.name}
                    </h2>
                    <p className="text-xs text-muted-foreground font-body mt-0.5">
                      {faculty.departments.length} Department{faculty.departments.length !== 1 ? "s" : ""}
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-muted-foreground transition-transform duration-300 ${
                    expandedFaculty === faculty.name ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {expandedFaculty === faculty.name && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 border-t border-border/50">
                      <div className="grid gap-2 pt-4">
                        {faculty.departments.map((dept, di) => (
                          <motion.div
                            key={dept.name}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: di * 0.04 }}
                            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors group cursor-pointer"
                          >
                            <div className="w-2 h-2 rounded-full bg-orange/60 group-hover:bg-orange transition-colors flex-shrink-0" />
                            <div className="flex-1">
                              <p className="text-sm font-semibold text-foreground font-body">{dept.name}</p>
                            </div>
                            <div className="flex gap-3">
                              <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider font-body hover:text-orange transition-colors">
                                Introduction
                              </span>
                              <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider font-body hover:text-orange transition-colors">
                                Programs
                              </span>
                              <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider font-body hover:text-orange transition-colors">
                                Faculty
                              </span>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose UoG */}
      <section className="bg-muted/50 border-y border-border">
        <div className="container mx-auto px-4 md:px-6 py-16 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange mb-3 font-body">
              Why Choose Us
            </span>
            <h2 className="text-2xl md:text-4xl font-display font-bold text-foreground">
              Excellence in <span className="text-orange">Education</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { icon: Award, title: "HEC Recognized", desc: "All programs are fully recognized by the Higher Education Commission of Pakistan." },
              { icon: Globe, title: "International Collaborations", desc: "Partnerships with universities across Europe, Asia, and North America." },
              { icon: FlaskConical, title: "Research Focused", desc: "State-of-the-art labs and research centers for cutting-edge innovation." },
              { icon: Laptop, title: "Modern Infrastructure", desc: "Smart classrooms, digital libraries, and high-speed campus-wide internet." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-2xl border border-border p-6 text-center hover:shadow-lg hover:border-orange/30 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-orange/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-orange/20 transition-colors">
                  <item.icon className="w-6 h-6 text-orange" />
                </div>
                <h3 className="text-sm font-display font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-xs text-muted-foreground font-body leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section className="container mx-auto px-4 md:px-6 py-16 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange mb-3 font-body">
            How To Apply
          </span>
          <h2 className="text-2xl md:text-4xl font-display font-bold text-foreground">
            Admission <span className="text-orange">Process</span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {[
            { step: "01", title: "Check Eligibility", desc: "Review the eligibility criteria for your desired program and faculty." },
            { step: "02", title: "Submit Application", desc: "Fill out the online application form and upload required documents." },
            { step: "03", title: "Entry Test", desc: "Appear for the university entry test (UoG-GAT) at your designated center." },
            { step: "04", title: "Merit List", desc: "Check the merit list and confirm your admission by paying the fee." },
          ].map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-5 mb-6 last:mb-0"
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-orange text-primary-foreground flex items-center justify-center font-display font-bold text-sm">
                  {item.step}
                </div>
                {i < 3 && <div className="w-0.5 h-8 bg-orange/20 mx-auto mt-2" />}
              </div>
              <div className="pt-2.5">
                <h3 className="text-base font-display font-bold text-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground font-body">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-dark to-navy-light" />
        <div className="relative container mx-auto px-4 md:px-6 py-16 md:py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl md:text-4xl font-display font-bold text-primary-foreground mb-4">
              Ready to Start Your <span className="text-orange">Journey?</span>
            </h2>
            <p className="text-primary-foreground/70 font-body text-base max-w-xl mx-auto mb-8">
              Join thousands of students who have built their careers at the University of Gujrat. Apply now for the upcoming semester.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#"
                className="inline-flex items-center gap-2 bg-orange hover:bg-orange-dark text-primary-foreground font-bold px-8 py-3.5 rounded-full text-sm uppercase tracking-wider shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Apply Now <ArrowRight className="w-4 h-4" />
              </a>
              <div className="flex items-center gap-6 text-primary-foreground/60 font-body text-sm">
                <span className="inline-flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" /> +92-53-3643112</span>
                <span className="inline-flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> Jalalpur Jattan Road, Gujrat</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer hideVC />
    </div>
  );
};

export default Programs;
