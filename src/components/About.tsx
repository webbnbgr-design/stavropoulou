import { motion } from "motion/react";
import { CheckCircle2, Award, HeartHandshake, Clock } from "lucide-react";

const features = [
  {
    title: "27 Έτη Εμπειρίας",
    description: "Από το 1997, έχουμε χειριστεί εκατοντάδες υποθέσεις με επιτυχία στη Λάρισα και σε όλη την Ελλάδα.",
    icon: Award
  },
  {
    title: "Ανθρωποκεντρική Προσέγγιση",
    description: "Δεν βλέπουμε μόνο την υπόθεση, αλλά τον άνθρωπο. Προσφέρουμε στήριξη και κατανόηση σε κάθε βήμα.",
    icon: HeartHandshake
  },
  {
    title: "Προσωπική Ενασχόληση",
    description: "Κάθε υπόθεση εξετάζεται προσωπικά από την κα Σταυροπούλου, διασφαλίζοντας την υψηλότερη ποιότητα υπηρεσιών.",
    icon: CheckCircle2
  },
  {
    title: "Άμεση Ανταπόκριση",
    description: "Κατανοούμε την κρισιμότητα των νομικών ζητημάτων και φροντίζουμε για την ταχύτερη δυνατή διεκπεραίωση.",
    icon: Clock
  }
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-navy text-cream overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-[100px] -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-[100px] -ml-48 -mb-48" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs mb-4 block">
              Η Φιλοσοφία μας
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 leading-tight">
              Γιατί να επιλέξετε το <br />
              <span className="text-gold italic">δικό μας</span> γραφείο;
            </h2>
            <p className="text-cream/70 text-lg mb-12 leading-relaxed">
              Η εμπιστοσύνη χτίζεται με πράξεις. Από την ίδρυση του γραφείου μας το 1997, 
              επενδύουμε στη δημιουργία μακροχρόνιων σχέσεων με τους πελάτες μας, 
              βασισμένες στην ειλικρίνεια και την αποτελεσματικότητα.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col gap-3"
                >
                  <div className="w-12 h-12 bg-gold/20 rounded-lg flex items-center justify-center text-gold">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-serif font-bold">{feature.title}</h3>
                  <p className="text-cream/60 text-sm leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden border-2 border-gold/30 p-4">
              <div className="w-full h-full rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                <img 
                  src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=1000" 
                  alt="Legal Documents" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            
            <div className="absolute -bottom-8 -right-8 bg-gold p-8 rounded-2xl shadow-2xl hidden md:block">
              <p className="text-navy text-4xl font-serif font-bold mb-1">25+</p>
              <p className="text-navy/80 text-xs uppercase tracking-widest font-bold">Χρόνια Επιτυχίας</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
