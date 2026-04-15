import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const reviews = [
  {
    name: "Γιώργος Π.",
    text: "Εξαιρετική επαγγελματίας και πάνω από όλα υπέροχος άνθρωπος. Με βοήθησε σε μια πολύ δύσκολη υπόθεση με απόλυτη επιτυχία.",
    rating: 5
  },
  {
    name: "Μαρία Κ.",
    text: "Η κα Σταυροπούλου είναι επιμελής, σοβαρή και πάντα διαθέσιμη να λύσει κάθε απορία. Την συστήνω ανεπιφύλακτα.",
    rating: 5
  },
  {
    name: "Νίκος Σ.",
    text: "Άψογη συνεργασία. Μεγάλη εμπειρία και γνώση του αντικειμένου. Σε βλέπει σαν άνθρωπο και όχι σαν μια ακόμα υπόθεση.",
    rating: 5
  },
  {
    name: "Ελένη Α.",
    text: "Πολύ καλή δικηγόρος με ήθος και εντιμότητα. Οι τιμές της είναι πολύ λογικές για την ποιότητα των υπηρεσιών που προσφέρει.",
    rating: 5
  }
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-cream/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold font-bold uppercase tracking-[0.3em] text-xs mb-4 block"
          >
            Τι λένε οι πελάτες μας
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold text-navy mb-6"
          >
            Εμπιστοσύνη & Αξιοπιστία
          </motion.h2>
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-5 h-5 fill-gold text-gold" />
              ))}
            </div>
            <span className="text-navy font-bold">4.8/5</span>
            <span className="text-navy/40 text-sm">(50+ κριτικές Google)</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-none shadow-sm hover:shadow-md transition-shadow bg-white relative overflow-hidden">
                <Quote className="absolute -top-4 -right-4 w-24 h-24 text-navy/5 -rotate-12" />
                <CardContent className="pt-8">
                  <div className="flex mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                    ))}
                  </div>
                  <p className="text-navy/80 italic mb-6 leading-relaxed relative z-10">
                    "{review.text}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-navy/5 rounded-full flex items-center justify-center text-navy font-bold text-sm">
                      {review.name[0]}
                    </div>
                    <span className="font-bold text-navy">{review.name}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
