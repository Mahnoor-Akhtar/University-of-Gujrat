import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import campusHero from "@/assets/campus-login.png";

const HeroSection = () => {
  return (
    <section className="relative h-[85vh] min-h-[600px] flex items-end overflow-hidden">
      <img
        src={campusHero}
        alt="University of Gujrat Campus"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/95 via-navy-dark/60 to-navy-dark/40" />

      <div className="relative container mx-auto px-4 md:px-6 pb-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 bg-orange rounded-full px-4 py-1.5 mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-primary-foreground animate-pulse" />
          <span className="text-xs font-bold text-primary-foreground tracking-wide uppercase font-body">
            Admissions Open for Fall 2024
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-display font-black text-primary-foreground leading-[0.9] mb-4 drop-shadow-lg"
        >
          University
          <br />
          <span className="text-orange">of Gujrat</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-base md:text-lg text-primary-foreground/80 font-body font-light mb-8 max-w-md drop-shadow-md"
        >
          Where <span className="font-semibold text-orange-light">ambition</span> meets{" "}
          <span className="font-semibold">excellence</span>. Shape your future at Pakistan's premier institution.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex flex-wrap gap-4"
        >
          <Link
            to="/programs"
            className="inline-flex items-center gap-2 bg-orange hover:bg-orange-dark text-primary-foreground font-bold px-8 py-3.5 rounded-full text-sm uppercase tracking-wider shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Explore Programs
          </Link>
          <a
            href="https://youtu.be/JSyP38enaqc?si=Z-swMkgfWukN-AIJ"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary-foreground/15 backdrop-blur-sm border border-primary-foreground/30 text-primary-foreground font-semibold px-8 py-3.5 rounded-full text-sm uppercase tracking-wider hover:bg-primary-foreground/25 transition-all duration-300"
          >
            Virtual Tour
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="absolute bottom-0 left-0 right-0"
      >
        <div className="bg-primary-foreground/95 backdrop-blur-sm">
          <div className="container mx-auto px-4 md:px-6 py-5 flex flex-wrap justify-center md:justify-between gap-6 md:gap-0">
            {[
              { value: "30K+", label: "Students" },
              { value: "500+", label: "Faculty" },
              { value: "120+", label: "Programs" },
              { value: "50+", label: "Research Labs" },
            ].map((stat) => (
              <div key={stat.label} className="text-center px-6">
                <p className="text-2xl md:text-3xl font-display font-black text-orange-dark">{stat.value}</p>
                <p className="text-[11px] text-muted-foreground font-body font-medium uppercase tracking-wider mt-0.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-20 left-1/2 -translate-x-1/2"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronDown className="w-5 h-5 text-muted-foreground" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
