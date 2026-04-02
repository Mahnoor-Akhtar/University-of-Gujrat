import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Facebook, Twitter, Linkedin, Youtube, Instagram, ArrowUpRight, Send, Quote } from "lucide-react";
import vcPortrait from "@/assets/vc-portrait.jpg";
import uogLogo from "@/assets/uog-logo.svg";

const footerLinks = {
  academics: ["Undergraduate Programs", "Graduate Programs", "PhD Programs", "Online Learning", "Scholarships"],
  campus: ["Student Life", "Library", "Sports Complex", "Hostels", "Transport"],
  resources: ["Alumni Network", "Career Services", "IT Support", "Downloads", "Tenders"],
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const Footer = ({ hideVC = false }: { hideVC?: boolean }) => {
  return (
    <footer id="contact" className="relative overflow-hidden">
      {/* CTA Banner */}
      {!hideVC && (
      <div className="relative">
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute inset-0" style={{ background: "var(--gradient-navy-radial)" }} />
        
        <div className="relative container mx-auto px-4 md:px-6 py-20 md:py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            {/* Text Content */}
            <div>
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-orange/15 border border-orange/25 rounded-full px-5 py-2 mb-6">
                <Quote className="w-4 h-4 text-orange-light" />
                <span className="text-xs font-body font-semibold text-orange-light uppercase tracking-wider">Vice Chancellor's Message</span>
              </motion.div>
              <motion.h3 variants={fadeUp} className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-6 leading-tight">
                Shaping Minds, <span className="text-orange">Building Futures</span>
              </motion.h3>
              <motion.p variants={fadeUp} className="text-primary-foreground/85 font-body text-base leading-relaxed mb-4">
                "The University of Gujrat is committed to nurturing talent, fostering innovation, and creating an environment where every student can achieve their fullest potential. Our mission is to produce graduates who are not only academically excellent but also socially responsible citizens."
              </motion.p>
              <motion.div variants={fadeUp}>
                <p className="text-orange font-display font-bold text-lg">Prof. Dr. Mushahid Anwar</p>
                <p className="text-primary-foreground/70 font-body text-sm">Vice Chancellor, University of Gujrat</p>
              </motion.div>
              <motion.a
                variants={fadeUp}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                href="#"
                className="mt-6 inline-flex items-center gap-2 border border-primary-foreground/20 text-primary-foreground font-semibold px-8 py-3 rounded-full text-sm uppercase tracking-wider hover:bg-primary-foreground/5 transition-colors"
              >
                Read Full Message
                <ArrowUpRight className="w-4 h-4" />
              </motion.a>
            </div>

            {/* VC Portrait */}
            <motion.div
              variants={fadeUp}
              className="flex justify-center md:justify-end"
            >
              <div className="relative">
                <div className="absolute -inset-3 rounded-3xl bg-orange/20 blur-2xl" />
                <img
                  src={vcPortrait}
                  alt="Prof. Dr. Mushahid Anwar - Vice Chancellor, University of Gujrat"
                  className="relative w-72 md:w-96 h-auto rounded-2xl object-cover border border-orange/20 shadow-lg"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
      )}

      {/* Newsletter strip */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-orange"
      >
        <div className="container mx-auto px-4 md:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body font-semibold text-primary-foreground text-sm">
            Subscribe to our newsletter for updates
          </p>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-primary-foreground/20 border border-primary-foreground/30 rounded-full px-5 py-2.5 text-sm font-body text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary-foreground/30 w-full sm:w-64 transition-all duration-300"
            />
            <motion.button
              whileHover={{ scale: 1.1, rotate: 12 }}
              whileTap={{ scale: 0.9 }}
              className="bg-navy text-primary-foreground rounded-full p-2.5 hover:bg-navy-light transition-colors flex-shrink-0"
            >
              <Send className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Main footer */}
      <div className="bg-navy-dark relative">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: "linear-gradient(hsl(var(--primary-foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary-foreground)) 1px, transparent 1px)",
          backgroundSize: "60px 60px"
        }} />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="relative container mx-auto px-4 md:px-6 py-16"
        >
          {/* Logo row - full width */}
          <motion.div variants={fadeUp} className="mb-10">
            <div className="flex items-center gap-4 mb-4">
              <img src={uogLogo} alt="University of Gujrat" className="w-44 h-28 object-contain" />
              <div className="leading-tight">
                <span className="text-2xl font-display font-extrabold text-orange block">University</span>
                <span className="text-2xl font-display font-extrabold text-primary-foreground block">of Gujrat</span>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/70 leading-relaxed font-body max-w-md">
              A World Class University committed to excellence in teaching, research, innovation, and public service since 2004.
            </p>
          </motion.div>

          {/* Links grid - below the logo */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6 items-start">
            {/* Contact info */}
            <motion.div variants={fadeUp}>
              <h4 className="text-[11px] font-bold text-orange uppercase tracking-[0.2em] mb-5 font-body">Contact</h4>
              <ul className="space-y-3 text-sm font-body text-primary-foreground/80 mb-6">
                {[
                  { icon: MapPin, text: "Jalalpur Jattan Road, Gujrat, Punjab", mt: true },
                  { icon: Phone, text: "+92-53-3643112" },
                  { icon: Mail, text: "info@uog.edu.pk" },
                ].map((item) => (
                  <li key={item.text} className="flex items-start gap-3 group hover:text-orange-light transition-colors duration-300 cursor-default">
                    <item.icon className={`w-4 h-4 ${item.mt ? "mt-0.5" : ""} text-orange/70 group-hover:text-orange flex-shrink-0 transition-colors duration-300`} />
                    {item.text}
                  </li>
                ))}
              </ul>
              <div className="flex gap-2">
                {[
                  { Icon: Facebook, label: "Facebook" },
                  { Icon: Twitter, label: "Twitter" },
                  { Icon: Instagram, label: "Instagram" },
                  { Icon: Linkedin, label: "LinkedIn" },
                  { Icon: Youtube, label: "YouTube" },
                ].map(({ Icon, label }, i) => (
                  <motion.a
                    key={label}
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.06, type: "spring", stiffness: 200 }}
                    whileHover={{ scale: 1.15, y: -3 }}
                    href="#"
                    aria-label={label}
                    className="w-9 h-9 rounded-xl bg-primary-foreground/10 border border-primary-foreground/20 flex items-center justify-center text-primary-foreground/80 hover:bg-orange hover:text-primary-foreground hover:border-orange transition-all duration-300"
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {[
              { title: "Academics", links: footerLinks.academics },
              { title: "Campus", links: footerLinks.campus },
              { title: "Resources", links: footerLinks.resources },
            ].map((col) => (
              <motion.div key={col.title} variants={fadeUp}>
                <h4 className="text-[11px] font-bold text-orange uppercase tracking-[0.2em] mb-5 font-body">{col.title}</h4>
                <ul className="space-y-2.5 text-[13px] font-body">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-primary-foreground/80 hover:text-orange-light hover:translate-x-1 transition-all duration-200 flex items-center gap-1 group">
                        {l}
                        <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-0.5 group-hover:opacity-60 group-hover:translate-y-0 transition-all duration-200" />
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}

            <motion.div variants={fadeUp}>
              <h4 className="text-[11px] font-bold text-orange uppercase tracking-[0.2em] mb-5 font-body">Quick Info</h4>
              <div className="space-y-4">
                {[
                  { label: "Office Hours", value: "Mon – Fri: 8AM – 4PM" },
                  { label: "Admissions", value: "Open for Fall 2026" },
                  { label: "HEC Ranking", value: "Category W4" },
                ].map((info, i) => (
                  <motion.div
                    key={info.label}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    whileHover={{ x: 3 }}
                    className="bg-primary-foreground/10 rounded-xl p-3 border border-primary-foreground/15 hover:border-orange/25 transition-colors duration-300"
                  >
                    <p className="text-[10px] text-orange uppercase tracking-wider font-body font-semibold mb-1">{info.label}</p>
                    <p className="text-xs text-primary-foreground/75 font-body">{info.value}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-t border-primary-foreground/20 relative"
        >
          <div className="container mx-auto px-4 md:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-[11px] font-body text-primary-foreground/65">
              © 2026 University of Gujrat. All rights reserved.
            </p>
            <div className="flex gap-5 text-[11px] font-body text-primary-foreground/65">
              {["Privacy Policy", "Terms of Use", "Sitemap"].map((link) => (
                <a key={link} href="#" className="hover:text-orange transition-colors duration-300">{link}</a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
