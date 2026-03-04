import { motion } from "framer-motion";
import { BarChart3, Lightbulb, Heart, AlertTriangle, Leaf, Recycle } from "lucide-react";

const stats = [
  { value: "1.3B", label: "Tons of food wasted globally each year", icon: AlertTriangle },
  { value: "828M", label: "People go hungry worldwide", icon: Heart },
  { value: "8-10%", label: "Global greenhouse gas from food waste", icon: Leaf },
  { value: "₹92,000 Cr", label: "Worth of food wasted in India annually", icon: BarChart3 },
];

const tips = [
  "Plan your meals and make a shopping list before buying groceries.",
  "Store food properly — use airtight containers and refrigerate perishables.",
  "Practice FIFO (First In, First Out) to use older items first.",
  "Donate surplus food to local NGOs or community fridges.",
  "Compost food scraps instead of throwing them in the trash.",
  "Share leftover food with neighbors, colleagues, or through apps like FeedForward.",
];

const fade = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.4 } }),
};

const AwarenessPage = () => (
  <div>
    {/* Header */}
    <section className="bg-gradient-hero py-16">
      <div className="container text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-3">Food Waste Awareness</h1>
        <p className="text-primary-foreground/80 max-w-lg mx-auto">
          Understanding the problem is the first step toward solving it.
        </p>
      </div>
    </section>

    {/* Stats */}
    <section className="py-16">
      <div className="container">
        <h2 className="text-2xl font-bold text-center mb-10">The Numbers That Matter</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fade}
              className="text-center rounded-2xl border bg-card p-6 shadow-card"
            >
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-accent">
                <s.icon className="h-7 w-7 text-primary" />
              </div>
              <p className="text-3xl font-extrabold text-secondary">{s.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Tips */}
    <section className="py-16 bg-accent">
      <div className="container max-w-3xl">
        <div className="flex items-center justify-center gap-2 mb-8">
          <Lightbulb className="h-6 w-6 text-secondary" />
          <h2 className="text-2xl font-bold">Tips to Reduce Food Waste</h2>
        </div>
        <div className="space-y-4">
          {tips.map((tip, i) => (
            <motion.div
              key={i}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fade}
              className="flex items-start gap-4 rounded-xl bg-card p-5 shadow-card"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-orange text-sm font-bold text-secondary-foreground">
                {i + 1}
              </div>
              <p className="text-sm leading-relaxed">{tip}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Social Impact */}
    <section className="py-16">
      <div className="container text-center max-w-2xl">
        <Recycle className="mx-auto h-12 w-12 text-primary mb-4 animate-pulse-slow" />
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Your Impact Matters</h2>
        <p className="text-muted-foreground leading-relaxed">
          Every meal you share prevents food from rotting in landfills, reduces greenhouse gas emissions,
          and puts a smile on someone's face. Even a single act of sharing can create a ripple effect
          of kindness in your community. Together, we can build a world where no food goes to waste
          and no one goes to bed hungry.
        </p>
      </div>
    </section>
  </div>
);

export default AwarenessPage;
