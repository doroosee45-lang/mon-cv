import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import {
  User,
  Target,
  Heart,
  Lightbulb,
  Code,
  Wifi,
  Wrench,
  FileText,
  Shield,
  Briefcase,
  GraduationCap,
  Users,
  TrendingUp,
  CheckCircle,
  Star,
  Mail,
  Phone,
  MapPin,
  Globe,
  Calendar,
  Award,
  Zap,
  Clock,
  Rocket
} from 'lucide-react';

/* =====================================================
   DESIGN SYSTEM – exactement comme la page OMDEVE
   ===================================================== */
const styles = {
  colors: {
    navy: {
      50: '#eff6ff', 100: '#dbeafe', 200: '#bfdbfe', 300: '#93c5fd',
      400: '#60a5fa', 500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8',
      800: '#1e40af', 900: '#1e3a8a', 950: '#172554',
    },
    electric: { 400: '#60a5fa', 500: '#3b82f6', 600: '#2563eb' },
    gold: '#e2a733',
    white: '#ffffff',
    gray: { 300: '#cbd5e1', 400: '#94a3b8', 500: '#64748b' },
  },
  gradients: {
    primary: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    accent: 'linear-gradient(135deg, #e2a733 0%, #f59e0b 100%)',
  },
};

const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    font-family: 'DM Sans', sans-serif;
    background: ${styles.colors.navy[950]};
    color: #e2e8f0;
    overflow-x: hidden;
  }
  .container { max-width: 1280px; margin: 0 auto; padding: 0 2rem; }

  /* Hero */
  .hero {
    min-height: 40vh;
    display: flex;
    align-items: center;
    position: relative;
    overflow: hidden;
  }
  .hero-bg {
    position: absolute; inset: 0;
    background: radial-gradient(ellipse 80% 60% at 60% 40%, rgba(59,130,246,0.08) 0%, transparent 60%),
                radial-gradient(ellipse 60% 80% at 10% 80%, rgba(226,167,51,0.06) 0%, transparent 55%),
                linear-gradient(135deg, ${styles.colors.navy[950]} 0%, #0f172a 50%, #0a0f1c 100%);
  }
  .hero-grid {
    position: absolute; inset: 0;
    background-image: linear-gradient(rgba(59,130,246,0.05) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(59,130,246,0.05) 1px, transparent 1px);
    background-size: 80px 80px;
    mask-image: radial-gradient(ellipse at center, black 30%, transparent 80%);
  }

  /* Sections communes */
  section { padding: 5rem 0; position: relative; }
  .section-alt {
    background: linear-gradient(180deg, transparent 0%, rgba(59,130,246,0.03) 50%, transparent 100%);
  }
  .section-tag {
    display: inline-flex; align-items: center; gap: 0.5rem;
    font-size: 0.7rem; font-weight: 600; letter-spacing: 0.15em;
    text-transform: uppercase;
    color: ${styles.colors.gold};
    margin-bottom: 0.75rem;
  }
  .section-tag::before { content: ''; width: 28px; height: 1px; background: ${styles.colors.gold}; }
  .section-tag::after  { content: ''; width: 8px; height: 8px; border-radius: 50%; background: ${styles.colors.gold}; opacity: 0.5; }
  .section-title {
    font-family: 'Syne', sans-serif;
    font-size: clamp(1.8rem, 3.5vw, 2.6rem);
    font-weight: 800;
    letter-spacing: -0.02em;
    background: linear-gradient(135deg, #fff, ${styles.colors.electric[400]}, ${styles.colors.gold});
    -webkit-background-clip: text; background-clip: text;
    color: transparent;
    line-height: 1.2;
    margin-bottom: 1rem;
  }
  .section-sub {
    font-size: 0.95rem;
    color: ${styles.colors.gray[400]};
    max-width: 52ch;
    line-height: 1.7;
  }

  /* Divider */
  .divider {
    width: 60px;
    height: 4px;
    background: linear-gradient(90deg, transparent, ${styles.colors.gold}, ${styles.colors.electric[500]}, transparent);
    border-radius: 99px;
    margin: 1rem auto 1.5rem;
  }

  /* Cartes */
  .about-card {
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(59,130,246,0.2);
    border-radius: 1.25rem;
    padding: 1.75rem;
    transition: all 0.35s cubic-bezier(0.25, 0.1, 0.25, 1);
    position: relative;
    overflow: hidden;
    height: 100%;
  }
  .about-card::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, ${styles.colors.gold}, ${styles.colors.electric[400]}, transparent);
    opacity: 0;
    transition: opacity 0.3s;
  }
  .about-card:hover {
    border-color: rgba(59,130,246,0.5);
    transform: translateY(-6px);
    background: rgba(255,255,255,0.05);
  }
  .about-card:hover::before { opacity: 1; }
  
  /* Photo frame */
  .photo-frame {
    position: relative;
    width: 100%;
    aspect-ratio: 1/1;
    border-radius: 1.25rem;
    overflow: hidden;
  }
  .photo-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .photo-frame::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 1.25rem;
    border: 1px solid rgba(226,167,51,0.3);
    pointer-events: none;
  }
  
  .value-card {
    text-align: center;
    padding: 1.5rem;
  }
  .value-icon {
    width: 60px;
    height: 60px;
    border-radius: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1rem;
  }
  .value-title {
    font-family: 'Syne', sans-serif;
    font-size: 1rem;
    font-weight: 700;
    color: #ffffff;
    margin-bottom: 0.5rem;
  }
  .value-desc {
    font-size: 0.8rem;
    color: ${styles.colors.gray[400]};
    line-height: 1.6;
  }

  /* Stats */
  .stat-circle {
    text-align: center;
    padding: 1.5rem;
  }
  .stat-number {
    font-family: 'Syne', sans-serif;
    font-size: 2.2rem;
    font-weight: 800;
    color: ${styles.colors.gold};
    line-height: 1;
  }
  .stat-label {
    font-size: 0.7rem;
    color: ${styles.colors.gray[400]};
    text-transform: uppercase;
    letter-spacing: 0.08em;
    margin-top: 0.3rem;
  }

  /* Contact items */
  .contact-info {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1rem 1.2rem;
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(59,130,246,0.2);
    border-radius: 1rem;
    transition: all 0.3s ease;
  }
  .contact-info:hover {
    border-color: ${styles.colors.gold};
    transform: translateX(5px);
    background: rgba(255,255,255,0.04);
  }
  .contact-icon {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .contact-label {
    font-size: 0.7rem;
    color: ${styles.colors.gray[400]};
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }
  .contact-value {
    font-size: 0.9rem;
    color: #ffffff;
    font-weight: 500;
  }

  .orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    pointer-events: none;
    animation: orbFloat 8s ease-in-out infinite;
  }
  @keyframes orbFloat {
    0%,100%{transform:translate(0,0)}
    33%{transform:translate(30px,-20px)}
    66%{transform:translate(-20px,15px)}
  }

  @media (max-width: 768px) {
    .container { padding: 0 1.5rem; }
    .profile-row { flex-direction: column !important; }
  }
`;

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0.1, 0.25, 1] } }
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } }
};

const fadeInRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
};

const SectionHeader = ({ badge, title, subtitle }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: '-50px' }}
    variants={staggerContainer}
    style={{ textAlign: 'center', marginBottom: '3rem' }}
  >
    {badge && (
      <motion.div variants={fadeUp}>
        <div className="section-tag" style={{ justifyContent: 'center' }}>{badge}</div>
      </motion.div>
    )}
    <motion.h2 variants={fadeUp} className="section-title">{title}</motion.h2>
    <motion.div variants={fadeUp} className="divider" />
    {subtitle && (
      <motion.p variants={fadeUp} className="section-sub" style={{ margin: '0 auto' }}>{subtitle}</motion.p>
    )}
  </motion.div>
);

export default function AboutPage() {
  // Valeurs et qualités
  const values = [
    {
      icon: <Target size={28} />,
      title: "Excellence technique",
      description: "Recherche constante de la qualité et des meilleures solutions",
      color: styles.colors.electric[500]
    },
    {
      icon: <Heart size={28} />,
      title: "Passion",
      description: "Amour des nouvelles technologies et de l'innovation",
      color: styles.colors.gold
    },
    {
      icon: <Users size={28} />,
      title: "Pédagogie",
      description: "Capacité à transmettre et former avec bienveillance",
      color: styles.colors.electric[400]
    },
    {
      icon: <Lightbulb size={28} />,
      title: "Innovation",
      description: "Veille technologique et solutions créatives",
      color: styles.colors.electric[500]
    },
    {
      icon: <CheckCircle size={28} />,
      title: "Rigueur",
      description: "Méthodologie et précision dans l'exécution",
      color: styles.colors.gold
    },
    {
      icon: <TrendingUp size={28} />,
      title: "Adaptabilité",
      description: "Flexibilité face aux nouveaux défis",
      color: styles.colors.electric[400]
    }
  ];

  // Statistiques clés
  const stats = [
    { number: "7+", label: "Années d'expérience" },
    { number: "6+", label: "Projets réalisés" },
    { number: "6+", label: "Clients satisfaits" },
    { number: "8", label: "Certifications" }
  ];

  // Compétences principales
  const mainSkills = [
    { icon: <Code size={20} />, label: "Développement MERN", color: styles.colors.electric[500] },
    { icon: <Wifi size={20} />, label: "Réseaux Informatique & Télécoms", color: styles.colors.electric[400] },
    { icon: <Wrench size={20} />, label: "Maintenance Informatiques", color: styles.colors.gold },
    { icon: <Shield size={20} />, label: "Sécurité Informatique", color: styles.colors.electric[500] },
    { icon: <FileText size={20} />, label: "Bureautique avancée", color: styles.colors.electric[400] },
    { icon: <Briefcase size={20} />, label: "Gestion de projet & management", color: styles.colors.gold }
  ];

  // Couleurs pour les icônes
  const iconColors = [styles.colors.electric[500], styles.colors.electric[400], styles.colors.gold];

  return (
    <>
      <style>{globalStyles}</style>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-grid" />
        <div className="orb" style={{ width: 400, height: 400, background: 'rgba(37,99,235,0.08)', top: '10%', right: '5%' }} />
        <div className="orb" style={{ width: 300, height: 300, background: 'rgba(29,78,216,0.07)', bottom: '15%', left: '3%', animationDelay: '3s' }} />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <div className="section-tag" style={{ justifyContent: 'center' }}>Qui suis-je ?</div>
              <h1 className="section-title">À propos<br />de moi</h1>
              <div className="divider" />
              <p className="section-sub" style={{ margin: '0 auto' }}>
                Technicien polyvalent et passionné, alliant formation technique solide et expérience terrain riche.
              </p>
            </motion.div>
          </div>
        </div>

        <div style={{ position: 'absolute', bottom: -1, left: 0, right: 0 }}>
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" style={{ width: '100%', height: 50, display: 'block' }}>
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill={styles.colors.navy[950]} />
          </svg>
        </div>
      </section>

      {/* PRÉSENTATION DÉTAILLÉE - Mon profil (photo à gauche, texte à droite) */}
      <section>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Photo à gauche */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={fadeInLeft}
              className="photo-frame"
            >
              <img 
                src="https://meyaosee.github.io/meya/me6.jpg" 
                alt="Meya Dorodoro"
              />
            </motion.div>

            {/* Texte à droite */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={fadeInRight}
            >
              <div className="about-card">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${styles.colors.gold}20`, color: styles.colors.gold }}>
                    <User size={22} />
                  </div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: styles.colors.gold }}>Mon profil</h3>
                </div>
                <p className="text-gray-300 leading-relaxed mb-4">
                  Je suis un technicien polyvalent et passionné, alliant une solide formation en maintenance informatique, réseaux et télécommunications (Licencié en Télécommunication, ISC Kikwit) à une expérience terrain riche et variée.
                </p>
                <p className="text-gray-300 leading-relaxed mb-4">
                  Actuellement en spécialisation en Gestion informatique à l'ISAT/Tunis, je maîtrise aussi bien l'administration des systèmes Windows, la bureautique avancée (Word, Excel, Access) que le développement web et mobile (HTML, CSS, JavaScript, MERN full stack).
                </p>
                <p className="text-gray-300 leading-relaxed">
                  Mes compétences couvrent également la vidéosurveillance (installation de caméras Hikvision), la gestion de bases de données, la programmation (VB Basic, C, C++), ainsi que le management de projet et le recyclage.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PRÉSENTATION DÉTAILLÉE - Expérience terrain (texte à gauche, photo à droite) */}
      <section className="section-alt">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Texte à gauche */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={fadeInLeft}
            >
              <div className="about-card">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${styles.colors.electric[400]}20`, color: styles.colors.electric[400] }}>
                    <Briefcase size={22} />
                  </div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: styles.colors.electric[400] }}>Expérience terrain</h3>
                </div>
                <p className="text-gray-300 leading-relaxed mb-4">
                  Sur le terrain, j'ai été opérateur de saisie, formateur en cybercafé, agent de sous-traitance pour Vodacom et TMB, gérant de bureau, et secrétaire général au CEMAV.
                </p>
                <p className="text-gray-300 leading-relaxed mb-4">
                  Cette double compétence technique et organisationnelle, associée à un sens aigu de la pédagogie et de la communication, me permet de m'adapter rapidement à tout environnement exigeant.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  Rigoureux, autonome et disponible, je souhaite mettre mes compétences au service de projets innovants, allant du support technique à la gestion de parc informatique, en passant par la sécurité et le développement.
                </p>
              </div>
            </motion.div>

            {/* Photo à droite */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={fadeInRight}
              className="photo-frame"
            >
              <img 
                src="https://meyaosee.github.io/meya/osdr.jpg" 
                alt="Expérience terrain"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATISTIQUES CLÉS */}
      <section>
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="stat-circle"
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(59,130,246,0.2)',
                  borderRadius: '1rem',
                }}
              >
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MES VALEURS */}
      <section className="section-alt">
        <div className="container">
          <SectionHeader 
            badge="Ce qui me guide"
            title="Mes valeurs"
            subtitle="Des principes qui animent mon travail au quotidien"
          />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="about-card value-card"
              >
                <div className="value-icon" style={{ background: `${value.color}20`, color: value.color }}>
                  {value.icon}
                </div>
                <h3 className="value-title">{value.title}</h3>
                <p className="value-desc">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPÉTENCES PRINCIPALES */}
      <section>
        <div className="container">
          <SectionHeader 
            badge="Savoir-faire"
            title="Compétences clés"
            subtitle="Les domaines d'expertise que je maîtrise"
          />
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {mainSkills.map((skill, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="flex flex-col items-center gap-2 p-4 rounded-lg text-center"
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: `1px solid ${skill.color}20`,
                }}
                whileHover={{ scale: 1.02, borderColor: skill.color }}
              >
                <div style={{ color: skill.color }}>{skill.icon}</div>
                <span style={{ fontSize: '0.7rem', fontWeight: 500, textAlign: 'center' }}>{skill.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* COORDONNÉES */}
      <section className="section-alt">
        <div className="container">
          <SectionHeader 
            badge="Me contacter"
            title="Entrons en contact"
            subtitle="N'hésitez pas à me joindre pour vos projets"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              { icon: "📧", label: "Email", value: "oseedoro@gmail.com", href: "mailto:oseedoro@gmail.com" },
              { icon: "📱", label: "Téléphone", value: "+216 55 550359", href: "tel:+21655550359" },
              { icon: "📍", label: "Localisation", value: "Tunis & Kinshasa", href: "#" },
            ].map((contact, idx) => (
              <motion.a
                key={idx}
                href={contact.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="contact-info"
                style={{ textDecoration: 'none', cursor: 'pointer' }}
              >
                <div className="contact-icon" style={{ background: `${iconColors[idx % iconColors.length]}20`, fontSize: '1.3rem' }}>
                  {contact.icon}
                </div>
                <div>
                  <div className="contact-label">{contact.label}</div>
                  <div className="contact-value">{contact.value}</div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* PARCOURS EN BREF */}
      <section>
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="about-card"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${styles.colors.gold}20`, color: styles.colors.gold }}>
                  <GraduationCap size={20} />
                </div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: styles.colors.gold }}>Formation continue</h3>
              </div>
              <p className="text-gray-400 text-sm">
                En constante évolution, je me forme régulièrement aux nouvelles technologies (MERN, cybersécurité, cloud) pour rester à la pointe de l'innovation.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="about-card"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${styles.colors.electric[400]}20`, color: styles.colors.electric[400] }}>
                  <Rocket size={20} />
                </div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: styles.colors.electric[400] }}>Projets innovants</h3>
              </div>
              <p className="text-gray-400 text-sm">
                Passionné par les défis techniques, je m'investis dans des projets innovants alliant performance, sécurité et expérience utilisateur.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}