import { useState } from "react";
import { motion } from "framer-motion";
import { Users, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const RequestPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    toast({ title: "Request Submitted!", description: "We'll match you with a nearby food donor soon." });
  };

  if (submitted) {
    return (
      <div className="container py-24 text-center">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <CheckCircle className="mx-auto h-20 w-20 text-primary mb-6" />
          <h2 className="text-3xl font-bold mb-3">Request Received!</h2>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            We've received your food request. A donor near you will be notified shortly.
          </p>
          <Button onClick={() => setSubmitted(false)}>Submit Another Request</Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container py-16 max-w-2xl">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-orange">
            <Users className="h-5 w-5 text-secondary-foreground" />
          </div>
          <h1 className="text-3xl font-bold">Request Food</h1>
        </div>
        <p className="text-muted-foreground mb-8">If you or your organization needs food, fill in the form below.</p>

        <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border bg-card p-8 shadow-card">
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label htmlFor="name">Name / Organization</Label>
              <Input id="name" placeholder="Your name or NGO" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input id="location" placeholder="City, Area" required />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label htmlFor="people">Number of People</Label>
              <Input id="people" type="number" min="1" placeholder="e.g. 50" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact">Contact Number</Label>
              <Input id="contact" type="tel" placeholder="+91 98765 43210" required />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="foodNeeded">Food Needed (describe)</Label>
            <Textarea id="foodNeeded" placeholder="e.g. Cooked meals for 50 people, rice and dal..." required />
          </div>
          <Button type="submit" size="lg" className="w-full bg-gradient-orange text-lg">
            Submit Request
          </Button>
        </form>
      </motion.div>
    </div>
  );
};

export default RequestPage;
