import { motion } from "motion/react";
import { Gavel, Users, Building2, Landmark, ShieldCheck, Scale } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    title: "Αστικό Δίκαιο",
    description: "Οικογενειακές διαφορές, κληρονομικά, εμπράγματο δίκαιο και συμβάσεις. Προστασία των δικαιωμάτων σας σε κάθε προσωπική υπόθεση.",
    icon: Users,
    color: "bg-blue-50 text-blue-600"
  },
  {
    title: "Ποινικό Δίκαιο",
    description: "Υπεράσπιση και εκπροσώπηση σε όλα τα στάδια της ποινικής διαδικασίας. Έμφαση στη δίκαιη μεταχείριση και την προστασία της ελευθερίας.",
    icon: Gavel,
    color: "bg-red-50 text-red-600"
  },
  {
    title: "Διοικητικό Δίκαιο",
    description: "Διαφορές με το Δημόσιο, φορολογικά ζητήματα και προσφυγές. Διασφάλιση της νομιμότητας στις σχέσεις σας με το κράτος.",
    icon: Landmark,
    color: "bg-amber-50 text-amber-600"
  },
  {
    title: "Εμπορικό Δίκαιο",
    description: "Σύσταση εταιρειών, εμπορικές συμβάσεις και πτωχευτικό δίκαιο. Νομική υποστήριξη για την ασφαλή ανάπτυξη της επιχείρησής σας.",
    icon: Building2,
    color: "bg-emerald-50 text-emerald-600"
  },
  {
    title: "Εργατικό Δίκαιο",
    description: "Εργασιακές συμβάσεις, αποζημιώσεις και εργατικά ατυχήματα. Διεκδίκηση των δικαιωμάτων σας στον χώρο εργασίας.",
    icon: ShieldCheck,
    color: "bg-purple-50 text-purple-600"
  },
  {
    title: "Διαμεσολάβηση",
    description: "Εξωδικαστική επίλυση διαφορών με στόχο το αμοιβαίο όφελος και τη μείωση του κόστους και του χρόνου.",
    icon: Scale,
    color: "bg-slate-50 text-slate-600"
  }
];

export default function LawAreas() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold font-bold uppercase tracking-[0.3em] text-xs mb-4 block"
          >
            Εξειδίκευση & Γνώση
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold text-navy mb-6"
          >
            Τομείς Δικαίου
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-navy/60 max-w-2xl mx-auto"
          >
            Προσφέρουμε ολοκληρωμένες νομικές υπηρεσίες καλύπτοντας ένα ευρύ φάσμα 
            νομικών αναγκών, πάντα με γνώμονα το συμφέρον του πελάτη.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full border-none shadow-sm hover:shadow-xl transition-all duration-300 group cursor-default bg-cream/30">
                <CardHeader>
                  <div className={`w-14 h-14 rounded-2xl ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="w-7 h-7" />
                  </div>
                  <CardTitle className="text-xl font-serif text-navy group-hover:text-gold transition-colors">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-navy/70 leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
