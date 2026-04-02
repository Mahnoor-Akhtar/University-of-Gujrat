import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-card relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-orange/5 blur-[120px]" />

      <div className="container mx-auto px-4 md:px-6 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-xs font-bold text-orange uppercase tracking-[0.2em] font-body">
              Established 2004
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-black text-foreground mt-3 mb-6 leading-[1.05]">
              Where Knowledge{" "}
              <span className="text-orange">Transforms</span> Lives
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8 font-body text-base md:text-lg">
              The University of Gujrat stands as a beacon of academic excellence in Pakistan.
              With world-class faculty, cutting-edge research facilities, and a vibrant campus culture,
              we empower students to become the leaders of tomorrow.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#"
                className="inline-flex items-center gap-2 bg-orange hover:bg-orange-dark text-primary-foreground font-bold px-7 py-3.5 rounded-full text-sm uppercase tracking-wider transition-all duration-300"
                style={{ boxShadow: "0 4px 20px hsl(var(--orange) / 0.3)" }}
              >
                Learn More
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 border-2 border-navy text-navy font-semibold px-7 py-3.5 rounded-full text-sm uppercase tracking-wider hover:bg-navy hover:text-primary-foreground transition-all"
              >
                Our History
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { value: "A+", label: "HEC Ranking", sub: "Top Category", bg: "bg-navy", text: "text-primary-foreground", valColor: "text-orange-light" },
              { value: "95%", label: "Employment Rate", sub: "Within 1 Year", bg: "bg-orange-50", text: "text-foreground", valColor: "text-orange-dark" },
              { value: "200+", label: "Partnerships", sub: "Global Network", bg: "bg-sky-50", text: "text-foreground", valColor: "text-sky-700" },
              { value: "20+", label: "Years of Impact", sub: "Since 2004", bg: "bg-navy", text: "text-primary-foreground", valColor: "text-orange-light" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className={`${stat.bg} rounded-3xl p-6 text-center hover:scale-[1.02] transition-transform duration-300`}
              >
                <p className={`text-3xl md:text-4xl font-display font-black ${stat.valColor} mb-1`}>{stat.value}</p>
                <p className={`text-sm font-display font-bold ${stat.text}`}>{stat.label}</p>
                <p className={`text-[10px] ${stat.text} opacity-50 font-body mt-0.5`}>{stat.sub}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
