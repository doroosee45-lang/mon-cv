import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  ArrowUp,
  Heart,
  Code,
  Wifi,
  Wrench,
  Briefcase,
  GraduationCap,
  Shield
} from 'lucide-react';

const styles = {
  colors: {
    navy: {
      950: '#172554',
      900: '#1e3a8a',
    },
    electric: { 400: '#60a5fa', 500: '#3b82f6' },
    gold: '#e2a733',
    white: '#ffffff',
    gray: { 400: '#94a3b8', 500: '#64748b' },
  },
};

// Animations variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } }
};

const fadeInRight = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4, delay: 0.2 } }
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Liens de navigation
  const navLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'Compétences', path: '/competences' },
    { name: 'Expériences', path: '/experiences' },
    { name: 'Formations', path: '/formations' },
    { name: 'Projets', path: '/projects' },
    { name: 'À propos', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  // Compétences clés
  const keySkills = [
    { name: 'MERN Stack', icon: <Code size={14} />, color: styles.colors.electric[500] },
    { name: 'Réseaux & Télécoms', icon: <Wifi size={14} />, color: styles.colors.electric[400] },
    { name: 'Maintenance IT', icon: <Wrench size={14} />, color: styles.colors.gold },
    { name: 'Gestion de projet', icon: <Briefcase size={14} />, color: styles.colors.electric[500] },
    { name: 'Formation', icon: <GraduationCap size={14} />, color: styles.colors.electric[400] },
    { name: 'Sécurité CCTV', icon: <Shield size={14} />, color: styles.colors.gold },
  ];

  // Coordonnées
  const contactInfo = [
    { icon: <Mail size={16} />, label: 'Email', value: 'oseedoro@gmail.com', link: 'mailto:oseedoro@gmail.com' },
    { icon: <Phone size={16} />, label: 'Téléphone', value: '+216 55 116 324', link: 'tel:+21655116324' },
    { icon: <MapPin size={16} />, label: 'Localisation', value: 'Tunis & Kinshasa', link: null },
  ];

  // Réseaux sociaux
  const socialLinks = [
    { icon: "💼", label: 'LinkedIn', url: 'https://linkedin.com/in/meya-dorodoro' },
    { icon: "🐙", label: 'GitHub', url: 'https://github.com/meyadorodoro' },
    { icon: "🐦", label: 'Twitter', url: 'https://twitter.com/meyadorodoro' },
    { icon: "🌐", label: 'Portfolio', url: 'https://meyadorodoro.com' },
  ];

  return (
    <motion.footer 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      variants={fadeInUp}
      className="relative bg-[#0f172a] border-t border-[#3b82f6]/20 pt-12 pb-6 mt-auto"
    >
      {/* Orbes décoratifs animés */}
      <motion.div 
        className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-[#3b82f6]/10 rounded-full filter blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-0 right-0 w-40 h-40 bg-[#e2a733]/5 rounded-full filter blur-3xl"
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
      />

      <div className="container mx-auto px-4">
        {/* Grille principale */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-4 gap-8"
          variants={staggerContainer}
        >
          
          {/* Colonne 1 - Branding */}
          <motion.div variants={fadeInLeft}>
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <Link to="/" className="inline-block mb-4 group">
                <h2 className="text-xl font-bold font-syne">
                  <span className="text-white transition-colors duration-300 group-hover:text-[#60a5fa]">Meya</span>
                  <span className="text-[#e2a733] transition-colors duration-300 group-hover:text-[#f59e0b]">Dorodoro</span>
                </h2>
              </Link>
            </motion.div>
            <motion.p 
              className="text-gray-400 text-sm leading-relaxed mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Ingénieur Full Stack MERN & IT · Réseaux · Cybersécurité · Formateur.
              Passionné par la transformation digitale en Afrique.
            </motion.p>
            <motion.div 
              className="flex gap-3"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              {socialLinks.map((social, idx) => (
                <motion.a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#e2a733] hover:border-[#e2a733] transition-all duration-300"
                  aria-label={social.label}
                  variants={scaleIn}
                  whileHover={{ y: -3, scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="text-base">{social.icon}</span>
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Colonne 2 - Navigation rapide */}
          <motion.div variants={fadeInUp}>
            <motion.h3 
              className="text-white font-semibold text-sm mb-4 flex items-center gap-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <span className="w-6 h-0.5 bg-gradient-to-r from-[#e2a733] to-[#3b82f6] rounded-full" />
              Navigation
            </motion.h3>
            <ul className="space-y-2">
              {navLinks.map((link, idx) => (
                <motion.li 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + idx * 0.05 }}
                >
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-[#e2a733] text-sm transition-all duration-300 flex items-center gap-2 group"
                  >
                    <motion.span 
                      className="w-1 h-1 bg-[#3b82f6] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      whileHover={{ scale: 1.5 }}
                    />
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Colonne 3 - Compétences clés */}
          <motion.div variants={fadeInUp}>
            <motion.h3 
              className="text-white font-semibold text-sm mb-4 flex items-center gap-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <span className="w-6 h-0.5 bg-gradient-to-r from-[#e2a733] to-[#3b82f6] rounded-full" />
              Compétences clés
            </motion.h3>
            <motion.div 
              className="flex flex-wrap gap-2"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              {keySkills.map((skill, idx) => (
                <motion.span
                  key={idx}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium cursor-default"
                  style={{
                    background: `${skill.color}15`,
                    color: skill.color,
                    border: `1px solid ${skill.color}25`,
                  }}
                  variants={scaleIn}
                  whileHover={{ scale: 1.05, y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.span
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.4 }}
                  >
                    {skill.icon}
                  </motion.span>
                  {skill.name}
                </motion.span>
              ))}
            </motion.div>
            
            {/* Badge de disponibilité */}
            <motion.div 
              className="mt-4 p-3 rounded-lg bg-[#3b82f6]/5 border border-[#3b82f6]/20"
              whileHover={{ borderColor: '#e2a733', scale: 1.02 }}
              transition={{ duration: 0.3 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <div className="flex items-center gap-2">
                <motion.div 
                  className="w-2 h-2 bg-emerald-400 rounded-full"
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                />
                <span className="text-xs text-gray-400">Disponible pour</span>
              </div>
              <p className="text-white text-sm font-medium mt-1">Freelance · CDI · Remote</p>
            </motion.div>
          </motion.div>

          {/* Colonne 4 - Contact */}
          <motion.div variants={fadeInRight}>
            <motion.h3 
              className="text-white font-semibold text-sm mb-4 flex items-center gap-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              <span className="w-6 h-0.5 bg-gradient-to-r from-[#e2a733] to-[#3b82f6] rounded-full" />
              Me contacter
            </motion.h3>
            <ul className="space-y-3 mb-4">
              {contactInfo.map((info, idx) => (
                <motion.li 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + idx * 0.1 }}
                >
                  {info.link ? (
                    <motion.a
                      href={info.link}
                      className="flex items-center gap-3 text-gray-400 hover:text-[#e2a733] text-sm transition-colors group"
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <motion.span 
                        className="text-[#3b82f6] group-hover:text-[#e2a733] transition-colors"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                      >
                        {info.icon}
                      </motion.span>
                      <span>{info.value}</span>
                    </motion.a>
                  ) : (
                    <div className="flex items-center gap-3 text-gray-400 text-sm">
                      <span className="text-[#3b82f6]">{info.icon}</span>
                      <span>{info.value}</span>
                    </div>
                  )}
                </motion.li>
              ))}
            </ul>
            
            <motion.div 
              className="mt-4 pt-3 border-t border-white/5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <motion.p 
                className="text-gray-500 text-xs"
                whileHover={{ x: 3 }}
                transition={{ duration: 0.2 }}
              >
                📍 Tunis, Tunisie<br />
                📍 Kinshasa, RDC
              </motion.p>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Séparateur animé */}
        <motion.div 
          className="border-t border-white/10 my-6"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        />

        {/* Copyright et crédits */}
        <motion.div 
          className="flex flex-col md:flex-row justify-between items-center gap-4 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <motion.p 
            className="text-gray-500 text-xs"
            whileHover={{ scale: 1.02 }}
          >
            © {currentYear} Meya Dorodoro — Ingénieur Full Stack & IT. Tous droits réservés.
          </motion.p>
          
          <div className="flex items-center gap-2">
            <span className="text-gray-600 text-xs">Fait avec</span>
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ repeat: Infinity, duration: 1.5, repeatDelay: 2 }}
              whileHover={{ scale: 1.5, rotate: 15 }}
            >
              <Heart size={12} className="text-red-400 fill-red-400" />
            </motion.div>
            <span className="text-gray-600 text-xs">pour la transformation digitale</span>
          </div>
          
          {/* Bouton retour en haut */}
          <motion.button
            onClick={scrollToTop}
            className="flex items-center gap-1 px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-gray-400 text-xs hover:text-[#e2a733] hover:border-[#e2a733] transition-all duration-300"
            whileHover={{ y: -4, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <motion.span
              animate={{ y: [0, -3, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, repeatDelay: 3 }}
            >
              <ArrowUp size={14} />
            </motion.span>
            Haut de page
          </motion.button>
        </motion.div>
      </div>
    </motion.footer>
  );
}