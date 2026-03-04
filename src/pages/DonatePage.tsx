import { useState } from "react";
import { motion } from "framer-motion";
import { HandHeart, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const DonatePage = () => {
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    toast({ title: "Donation Submitted!", description: "Thank you for sharing food. We'll connect you with someone in need." });
  };

  if (submitted) {
    return (
      <div className="container py-24 text-center">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <CheckCircle className="mx-auto h-20 w-20 text-primary mb-6" />
          <h2 className="text-3xl font-bold mb-3">Thank You for Your Donation!</h2>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Your food donation has been registered. Our team will connect you with a nearby NGO or individual shortly.
          </p>
          <Button onClick={() => setSubmitted(false)}>Donate Again</Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container py-16 max-w-2xl">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-hero">
            <HandHeart className="h-5 w-5 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold">Donate Food</h1>
        </div>
        <p className="text-muted-foreground mb-8">Fill in the details below to list your surplus food for donation.</p>

        <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border bg-card p-8 shadow-card">
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label htmlFor="name">Your Name</Label>
              <Input id="name" placeholder="John Doe" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input id="location" placeholder="City, Area" required />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label htmlFor="foodType">Food Type</Label>
              <Select required>
                <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="cooked">Cooked Food</SelectItem>
                  <SelectItem value="raw">Raw / Groceries</SelectItem>
                  <SelectItem value="packaged">Packaged Food</SelectItem>
                  <SelectItem value="fruits">Fruits & Vegetables</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity (servings)</Label>
              <Input id="quantity" type="number" min="1" placeholder="e.g. 20" required />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label htmlFor="pickup">Pickup Time</Label>
              <Input id="pickup" type="time" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact">Contact Number</Label>
              <Input id="contact" type="tel" placeholder="+91 98765 43210" required />
            </div>
          </div>
          <Button type="submit" size="lg" className="w-full bg-gradient-hero text-lg">
            Submit Donation
          </Button>
        </form>
      </motion.div>
    </div>
  );
};

export default DonatePage;
