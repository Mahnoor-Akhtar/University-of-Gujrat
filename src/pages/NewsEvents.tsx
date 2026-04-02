import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, MapPin, Clock, ArrowRight, Newspaper, Users, Award, Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import newsEventsHero from "@/assets/news-events-hero.jpg";
import convocation from "@/assets/convocation.jpg";
import campusSports from "@/assets/campus-sports.jpg";
import techLab from "@/assets/tech-lab.jpg";
import newsAdmissions from "@/assets/news-admissions.jpg";
import newsGraduation from "@/assets/news-graduation.jpg";
import newsResearch from "@/assets/news-research.jpg";

const featuredNews = {
  title: "UOG Ranks Among Top 10 Universities in Punjab",
  desc: "The Higher Education Commission has ranked University of Gujrat among the top 10 public sector universities in Punjab for research output and academic excellence.",
  date: "March 5, 2024",
  category: "Achievement",
  image: convocation,
};

const news = [
  { title: "Fall 2024 Admissions Now Open", desc: "Applications are being accepted for undergraduate and graduate programs across all faculties.", date: "Feb 28, 2024", category: "Admissions", image: newsAdmissions },
  { title: "New AI Research Lab Inaugurated", desc: "State-of-the-art artificial intelligence laboratory opened at the Faculty of Engineering.", date: "Feb 20, 2024", category: "Research", image: newsResearch },
  { title: "Annual Convocation 2024 Announced", desc: "The 12th convocation ceremony will be held on April 15, 2024 at the main auditorium.", date: "Feb 15, 2024", category: "Events", image: newsGraduation },
  { title: "Inter-University Sports Gala Success", desc: "UOG students win 12 gold medals at the HEC Inter-University Sports Championship.", date: "Feb 10, 2024", category: "Sports", image: campusSports },
  { title: "Faculty Exchange Program with UK Universities", desc: "MoU signed with three UK universities for faculty exchange and joint research programs.", date: "Feb 5, 2024", category: "International", image: techLab },
  { title: "IEEE Workshop on Machine Learning", desc: "Three-day workshop on machine learning applications conducted by international experts.", date: "Jan 28, 2024", category: "Workshop", image: newsResearch },
];

const upcomingEvents = [
  { title: "Spring Cultural Festival", date: "March 15-17, 2024", location: "Main Auditorium", time: "10:00 AM – 8:00 PM", type: "Cultural" },
  { title: "Career Fair 2024", date: "March 22, 2024", location: "Sports Complex", time: "9:00 AM – 5:00 PM", type: "Career" },
  { title: "Research Symposium", date: "April 1-2, 2024", location: "Conference Hall", time: "9:00 AM – 6:00 PM", type: "Academic" },
  { title: "Annual Convocation", date: "April 15, 2024", location: "Main Auditorium", time: "10:00 AM", type: "Ceremony" },
  { title: "Blood Donation Camp", date: "April 20, 2024", location: "Health Center", time: "9:00 AM – 3:00 PM", type: "Social" },
  { title: "Inter-Department Cricket Tournament", date: "May 1-10, 2024", location: "Cricket Ground", time: "2:00 PM", type: "Sports" },
];

const NewsEvents = () => (
  <div className="min-h-screen bg-background">
    <Navbar />

    {/* Hero */}
    <section className="relative pt-28 pb-20 overflow-hidden">
      <div className="absolute inset-0">
        <img src={newsEventsHero} alt="News and events" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy-dark/80 backdrop-blur-sm" />
      </div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-orange-light mb-4 font-body">Stay Updated</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">News & Events</h1>
          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-body">Latest happenings, achievements, and upcoming events at the University of Gujrat.</p>
        </motion.div>
      </div>
    </section>

    {/* Featured Story */}
    <section className="container mx-auto px-4 md:px-6 -mt-10 relative z-20 mb-16">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="rounded-2xl border border-border bg-card overflow-hidden shadow-lg grid grid-cols-1 md:grid-cols-2">
        <img src={featuredNews.image} alt={featuredNews.title} className="w-full h-64 md:h-full object-cover" />
        <div className="p-8 flex flex-col justify-center">
          <span className="text-[10px] font-bold uppercase tracking-wider text-orange bg-orange/10 px-3 py-1 rounded-full w-fit mb-4">{featuredNews.category}</span>
          <h2 className="text-xl md:text-2xl font-display font-bold text-foreground mb-3">{featuredNews.title}</h2>
          <p className="text-sm text-muted-foreground font-body mb-4">{featuredNews.desc}</p>
          <p className="text-xs text-muted-foreground">{featuredNews.date}</p>
        </div>
      </motion.div>
    </section>

    {/* Latest News */}
    <section className="container mx-auto px-4 md:px-6 pb-20">
      <div className="text-center mb-12">
        <span className="text-xs font-bold text-orange uppercase tracking-[0.2em] font-body">Latest</span>
        <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mt-2">Recent News</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {news.map((n, i) => (
          <motion.div key={n.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
            className="rounded-2xl border border-border bg-card overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer">
            <div className="relative h-48 overflow-hidden">
              <img src={n.image} alt={n.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider text-primary-foreground bg-orange/90 px-3 py-1 rounded-full">{n.category}</span>
            </div>
            <div className="p-5">
              <h3 className="text-base font-display font-bold text-foreground mb-2 group-hover:text-orange transition-colors">{n.title}</h3>
              <p className="text-sm text-muted-foreground font-body mb-3 line-clamp-2">{n.desc}</p>
              <p className="text-xs text-muted-foreground">{n.date}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>

    {/* Upcoming Events */}
    <section className="bg-muted/30 py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-orange uppercase tracking-[0.2em] font-body">What's Coming Up</span>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mt-2">Upcoming Events</h2>
        </div>
        <div className="max-w-4xl mx-auto space-y-4">
          {upcomingEvents.map((e, i) => (
            <motion.div key={e.title} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
              className="flex flex-col md:flex-row items-start md:items-center gap-4 rounded-xl border border-border bg-card p-5 hover:shadow-md transition-shadow">
              <span className="text-[10px] font-bold uppercase tracking-wider text-orange bg-orange/10 px-3 py-1 rounded-full">{e.type}</span>
              <div className="flex-1">
                <h3 className="text-sm font-display font-bold text-foreground">{e.title}</h3>
                <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {e.date}</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {e.location}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {e.time}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <Footer hideVC />
  </div>
);

export default NewsEvents;
