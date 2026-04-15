import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock, Scale, Facebook, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-navy text-cream pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Scale className="w-8 h-8 text-gold" />
              <span className="text-xl font-serif font-bold tracking-tight">
                Αθανασία Σταυροπούλου
              </span>
            </div>
            <p className="text-cream/60 text-sm leading-relaxed mb-8">
              Νομικές υπηρεσίες υψηλού επιπέδου με επίκεντρο τον άνθρωπο. 
              Συνεπής και αποτελεσματική εκπροσώπηση από το 1997.
            </p>
            <div className="flex gap-4">
              <SocialIcon icon={Facebook} />
              <SocialIcon icon={Linkedin} />
              <SocialIcon icon={Instagram} />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-serif font-bold mb-6 text-gold">Επικοινωνία</h3>
            <ul className="space-y-4">
              <ContactItem 
                icon={MapPin} 
                text="Βενιζέλου 28, Λάρισα, 41222" 
                href="https://maps.google.com/?q=Βενιζέλου+28,+Λάρισα"
              />
              <ContactItem 
                icon={Phone} 
                text="2410 534913" 
                href="tel:2410534913"
              />
              <ContactItem 
                icon={Mail} 
                text="stavropoulouathan@yahoo.gr" 
                href="mailto:stavropoulouathan@yahoo.gr"
              />
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-serif font-bold mb-6 text-gold">Ωράριο Λειτουργίας</h3>
            <ul className="space-y-3 text-sm text-cream/70">
              <li className="flex justify-between">
                <span>Δευτέρα - Παρασκευή:</span>
                <span className="text-cream font-medium">09:00 - 21:00</span>
              </li>
              <li className="flex justify-between">
                <span>Σάββατο:</span>
                <span className="text-cream font-medium">Κατόπιν Ραντεβού</span>
              </li>
              <li className="flex justify-between">
                <span>Κυριακή:</span>
                <span className="text-cream font-medium">Κλειστά</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-serif font-bold mb-6 text-gold">Γρήγοροι Σύνδεσμοι</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#home" className="hover:text-gold transition-colors">Αρχική</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">Υπηρεσίες</a></li>
              <li><a href="#about" className="hover:text-gold transition-colors">Γιατί Εμάς</a></li>
              <li><a href="#reviews" className="hover:text-gold transition-colors">Κριτικές</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:row justify-between items-center gap-4 text-xs text-cream/40">
          <p>© {new Date().getFullYear()} Αθανασία Σταυροπούλου. Με επιφύλαξη παντός δικαιώματος.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold transition-colors">Πολιτική Απορρήτου</a>
            <a href="#" className="hover:text-gold transition-colors">Όροι Χρήσης</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function ContactItem({ icon: Icon, text, href }: { icon: any; text: string; href: string }) {
  return (
    <li className="flex items-start gap-3 group">
      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-navy transition-all">
        <Icon className="w-4 h-4" />
      </div>
      <a href={href} target="_blank" rel="noopener noreferrer" className="text-sm text-cream/70 hover:text-gold transition-colors pt-1">
        {text}
      </a>
    </li>
  );
}

function SocialIcon({ icon: Icon }: { icon: any }) {
  return (
    <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-cream/60 hover:border-gold hover:text-gold transition-all">
      <Icon className="w-5 h-5" />
    </a>
  );
}
