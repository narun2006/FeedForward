import { Leaf, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t bg-card">
    <div className="container py-12">
      <div className="grid gap-8 md:grid-cols-3">
        <div>
          <Link to="/" className="flex items-center gap-2 font-bold text-lg mb-3">
            <Leaf className="h-5 w-5 text-primary" />
            <span className="text-gradient-primary">FeedForward</span>
          </Link>
          <p className="text-sm text-muted-foreground leading-relaxed">
            FeedForward connects surplus food with people who need it. Together we can reduce waste and fight hunger.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Quick Links</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <Link to="/donate" className="hover:text-primary transition-colors">Donate Food</Link>
            <Link to="/request" className="hover:text-primary transition-colors">Request Food</Link>
            <Link to="/ngos" className="hover:text-primary transition-colors">NGOs & Volunteers</Link>
            <Link to="/awareness" className="hover:text-primary transition-colors">Awareness</Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Contact Us</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-2"><Mail className="h-4 w-4" /> contact@feedforward.org</span>
            <span className="flex items-center gap-2"><Phone className="h-4 w-4" /> +91 98765 43210</span>
            <span className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Mumbai, India</span>
          </div>
          <div className="flex gap-3 mt-4">
            <a href="#" className="h-9 w-9 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
              <Facebook className="h-4 w-4" />
            </a>
            <a href="#" className="h-9 w-9 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
              <Twitter className="h-4 w-4" />
            </a>
            <a href="#" className="h-9 w-9 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="mt-8 pt-6 border-t text-center text-xs text-muted-foreground">
        © 2026 FeedForward. All rights reserved. Made with ❤️ to reduce food waste.
      </div>
    </div>
  </footer>
);

export default Footer;
