import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-navy/5 skew-x-12 transform translate-x-20" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-gold/5 -skew-x-12 transform -translate-x-20" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-1.5 bg-gold/10 text-gold text-xs font-bold uppercase tracking-widest rounded-full mb-6"
            >
              Εμπειρία από το 1997
            </motion.span>
            
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-navy leading-[1.1] mb-6">
              Νομική εκπροσώπηση με <span className="text-gold italic">επίκεντρο</span> τον άνθρωπο.
            </h1>
            
            <p className="text-lg text-navy/70 max-w-lg mb-10 leading-relaxed">
              Στο πλευρό σας για πάνω από 25 χρόνια, προσφέροντας εξειδικευμένες νομικές συμβουλές 
              με ενσυναίσθηση, επαγγελματισμό και απόλυτη συνέπεια.
            </p>

            <div className="flex flex-wrap gap-4">
              <a 
                href="#contact" 
                className="px-8 py-4 bg-navy text-cream rounded-full font-semibold flex items-center gap-2 hover:bg-navy-light transition-all shadow-lg hover:shadow-navy/20"
              >
                Προγραμματίστε Ραντεβού
                <ArrowRight className="w-4 h-4" />
              </a>
              <a 
                href="#services" 
                className="px-8 py-4 border-2 border-navy text-navy rounded-full font-semibold hover:bg-navy hover:text-cream transition-all"
              >
                Οι Υπηρεσίες μας
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1000" 
                alt="Legal Office" 
                className="w-full h-[600px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-navy/20 mix-blend-multiply" />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-gold/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-navy/10 rounded-full blur-3xl" />
            
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/2 -left-12 glass-card p-6 rounded-xl shadow-2xl z-20"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center text-white font-bold text-xl">
                  27
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-navy/60 font-bold">Έτη</p>
                  <p className="text-sm font-bold text-navy">Εμπειρίας</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
