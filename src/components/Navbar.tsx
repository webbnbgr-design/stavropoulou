import { motion } from "motion/react";
import { Scale, Shield, Users, Phone } from "lucide-react";
import { ReactNode } from "react";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-navy/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <Scale className="w-8 h-8 text-gold" />
            <div className="flex flex-col">
              <span className="text-xl font-serif font-bold tracking-tight text-navy leading-none">
                Αθανασία Σταυροπούλου
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-gold font-semibold">
                Δικηγορικό Γραφείο • Λάρισα
              </span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <NavLink href="#home">Αρχική</NavLink>
            <NavLink href="#services">Υπηρεσίες</NavLink>
            <NavLink href="#about">Γιατί Εμάς</NavLink>
            <NavLink href="#reviews">Κριτικές</NavLink>
            <NavLink href="#contact">Επικοινωνία</NavLink>
          </div>

          <div className="flex items-center gap-4">
            <a 
              href="tel:2410534913" 
              className="flex items-center gap-2 px-4 py-2 bg-navy text-cream rounded-full font-medium hover:bg-navy-light transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden sm:inline">2410 534913</span>
            </a>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}

function NavLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a 
      href={href} 
      className="text-sm font-medium text-navy/70 hover:text-gold transition-colors relative group"
    >
      {children}
      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold transition-all group-hover:w-full" />
    </a>
  );
}
