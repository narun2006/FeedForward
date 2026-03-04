import { motion } from "framer-motion";
import { Building2, Phone, MapPin, Globe } from "lucide-react";

const ngos = [
  {
    name: "Feeding India",
    desc: "A nationwide network that rescues surplus food and distributes it to those in need.",
    location: "Pan India",
    phone: "+91 11 4567 8900",
    website: "feedingindia.org",
  },
  {
    name: "Robin Hood Army",
    desc: "Volunteer-based organization that redistributes surplus food to the less fortunate.",
    location: "Multiple Cities",
    phone: "+91 98765 11111",
    website: "robinhoodarmy.com",
  },
  {
    name: "Akshaya Patra",
    desc: "Runs the world's largest NGO-operated mid-day meal program serving millions of children.",
    location: "Bengaluru, India",
    phone: "+91 80 3014 3400",
    website: "akshayapatra.org",
  },
  {
    name: "No Food Waste",
    desc: "Youth-driven initiative to collect and redistribute excess food from events and restaurants.",
    location: "Chennai, India",
    phone: "+91 44 2345 6789",
    website: "nofoodwaste.org",
  },
  {
    name: "Annakshetra Foundation",
    desc: "Connecting restaurants and caterers with shelters and orphanages for daily food donations.",
    location: "Mumbai, India",
    phone: "+91 22 8765 4321",
    website: "annakshetra.org",
  },
  {
    name: "Roti Bank",
    desc: "Collects leftover rotis and food from households to feed the urban homeless population.",
    location: "Delhi, India",
    phone: "+91 11 9876 5432",
    website: "rotibank.org",
  },
];

const fade = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.4 } }),
};

const NGOsPage = () => (
  <div className="container py-16">
    <div className="text-center mb-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-2">NGOs & Volunteers</h1>
      <p className="text-muted-foreground max-w-lg mx-auto">
        Our partner organizations working tirelessly to fight hunger and reduce food waste.
      </p>
    </div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {ngos.map((ngo, i) => (
        <motion.div
          key={ngo.name}
          custom={i}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fade}
          className="rounded-2xl border bg-card p-6 shadow-card hover:shadow-card-hover transition-shadow"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent mb-4">
            <Building2 className="h-6 w-6 text-primary" />
          </div>
          <h3 className="text-lg font-bold mb-1">{ngo.name}</h3>
          <p className="text-sm text-muted-foreground mb-4">{ngo.desc}</p>
          <div className="space-y-1.5 text-sm text-muted-foreground">
            <span className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5" />{ngo.location}</span>
            <span className="flex items-center gap-2"><Phone className="h-3.5 w-3.5" />{ngo.phone}</span>
            <span className="flex items-center gap-2"><Globe className="h-3.5 w-3.5" />{ngo.website}</span>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

export default NGOsPage;
