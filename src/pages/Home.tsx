import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { HandHeart, Truck, Users, Apple, TrendingUp, Utensils, ArrowRight, Sparkles, Globe, LeafyGreen } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-food-sharing.jpg";

/* ── Animated Counter Hook ── */
const useCounter = (end: number, duration = 2000) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref as React.RefObject<Element>, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end, duration]);

  return { count, ref };
};

const stats = [
  { label: "Meals Shared", value: 12450, suffix: "+", icon: Utensils },
  { label: "Active Donors", value: 2300, suffix: "+", icon: HandHeart },
  { label: "NGOs Connected", value: 85, suffix: "+", icon: Users },
];

const steps = [
  { icon: Apple, title: "Donate", desc: "List your surplus food with details and pickup time.", color: "bg-gradient-hero" },
  { icon: Users, title: "Connect", desc: "We match your donation with nearby NGOs or individuals.", color: "bg-gradient-orange" },
  { icon: Truck, title: "Deliver", desc: "Food gets picked up and delivered to those who need it.", color: "bg-gradient-hero" },
];

const impactStats = [
  { value: "1.3B", label: "Tons of food wasted globally each year", icon: Globe },
  { value: "828M", label: "People go hungry worldwide", icon: Sparkles },
  { value: "40%", label: "Of food produced is never eaten", icon: LeafyGreen },
];

const fade = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.5 } }),
};

const StatCounter = ({ stat }: { stat: typeof stats[0] }) => {
  const { count, ref } = useCounter(stat.value);
  return (
    <motion.div
      ref={ref}
      custom={0}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fade}
      className="flex items-center gap-4 rounded-xl bg-card p-6 shadow-card"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gradient-hero">
        <stat.icon className="h-6 w-6 text-primary-foreground" />
      </div>
      <div>
        <p className="text-2xl font-bold tabular-nums">{count.toLocaleString()}{stat.suffix}</p>
        <p className="text-sm text-muted-foreground">{stat.label}</p>
      </div>
    </motion.div>
  );
};

const Home = () => (
  <div>
    {/* Hero */}
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImage} alt="People sharing food" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-foreground/60" />
      </div>
      <div className="container relative z-10 py-24 md:py-36 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-extrabold text-primary-foreground leading-tight mb-4"
        >
          Don't Waste Food,{" "}
          <span className="text-secondary">Share It.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-8"
        >
          Every year, millions of tons of food go to waste while millions go hungry.
          FeedForward bridges that gap by connecting food donors with people in need.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button asChild size="lg" className="bg-gradient-hero text-lg px-8">
            <Link to="/donate">Donate Food <ArrowRight className="ml-1 h-5 w-5" /></Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-lg px-8">
            <Link to="/request">Request Food</Link>
          </Button>
        </motion.div>
      </div>
    </section>

    {/* Live Donation Counter */}
    <section className="py-12 bg-accent">
      <div className="container">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm font-semibold text-primary uppercase tracking-wider mb-6"
        >
          🔴 Live Impact Counter
        </motion.p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {stats.map((s) => <StatCounter key={s.label} stat={s} />)}
        </div>
      </div>
    </section>

    {/* How it works */}
    <section className="py-20">
      <div className="container text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-2"
        >
          How It Works
        </motion.h2>
        <p className="text-muted-foreground mb-12 max-w-lg mx-auto">Three simple steps to make a difference</p>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fade}
              className="relative rounded-2xl bg-card border p-8 shadow-card hover:shadow-card-hover transition-shadow group"
            >
              <div className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full ${step.color} group-hover:scale-110 transition-transform duration-300`}>
                <step.icon className="h-8 w-8 text-primary-foreground" />
              </div>
              <span className="absolute top-4 left-4 text-xs font-bold text-muted-foreground/40">0{i + 1}</span>
              <h3 className="text-xl font-bold mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm">{step.desc}</p>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 text-muted-foreground/30 text-3xl">→</div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Impact Statistics */}
    <section className="py-16 bg-accent">
      <div className="container text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold mb-2"
        >
          Why It Matters
        </motion.h2>
        <p className="text-muted-foreground mb-10 max-w-md mx-auto">The food waste crisis is real — but together we can change it.</p>
        <div className="grid sm:grid-cols-3 gap-6">
          {impactStats.map((s, i) => (
            <motion.div
              key={s.label}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fade}
              className="rounded-2xl border bg-card p-8 shadow-card"
            >
              <s.icon className="mx-auto h-8 w-8 text-primary mb-3" />
              <p className="text-4xl font-extrabold text-secondary mb-1">{s.value}</p>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-16 bg-gradient-hero">
      <div className="container text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <TrendingUp className="mx-auto h-10 w-10 text-primary-foreground/80 mb-4" />
          <h2 className="text-3xl font-bold text-primary-foreground mb-3">Join the Movement</h2>
          <p className="text-primary-foreground/80 max-w-lg mx-auto mb-8">
            Be part of a community that's turning surplus into sustenance. Every meal shared counts.
          </p>
          <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg px-8">
            <Link to="/donate">Start Donating Today <ArrowRight className="ml-1 h-5 w-5" /></Link>
          </Button>
        </motion.div>
      </div>
    </section>
  </div>
);

export default Home;
