import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import {
  GraduationCap,
  Award,
  Code,
  Wifi,
  Wrench,
  FileText,
  Shield,
  Calendar,
  MapPin,
  Users,
  TrendingUp,
  CheckCircle,
  Star,
  Globe,
  Database,
  Server,
  Lock,
  Zap,
  Monitor,
  Camera,
  BookOpen,
  Laptop,
  Trophy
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

  /* Cartes de formation */
  .formation-card {
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(59,130,246,0.2);
    border-radius: 1.25rem;
    padding: 1.5rem;
    transition: all 0.35s cubic-bezier(0.25, 0.1, 0.25, 1);
    position: relative;
    overflow: hidden;
    height: 100%;
    display: flex;
    flex-direction: column;
  }
  .formation-card::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, ${styles.colors.gold}, ${styles.colors.electric[400]}, transparent);
    opacity: 0;
    transition: opacity 0.3s;
  }
  .formation-card:hover {
    border-color: rgba(59,130,246,0.5);
    transform: translateY(-6px);
    background: rgba(255,255,255,0.05);
  }
  .formation-card:hover::before { opacity: 1; }
  
  .formation-icon {
    width: 52px;
    height: 52px;
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 1rem;
  }
  
  .formation-title {
    font-family: 'Syne', sans-serif;
    font-size: 1rem;
    font-weight: 700;
    color: #ffffff;
    margin-bottom: 0.3rem;
    line-height: 1.3;
  }
  
  .formation-institution {
    font-size: 0.8rem;
    color: ${styles.colors.gold};
    font-weight: 500;
    margin-bottom: 0.3rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    flex-wrap: wrap;
  }
  
  .formation-date {
    font-size: 0.7rem;
    color: ${styles.colors.electric[400]};
    font-weight: 500;
    margin-bottom: 0.75rem;
    display: flex;
    align-items: center;
    gap: 0.3rem;
  }
  
  .formation-desc {
    font-size: 0.8rem;
    color: ${styles.colors.gray[400]};
    line-height: 1.6;
    margin-bottom: 0;
    flex: 1;
  }
  
  .formation-badge {
    position: absolute;
    top: 1rem;
    right: 1rem;
    padding: 0.2rem 0.6rem;
    background: rgba(226,167,51,0.15);
    border: 1px solid rgba(226,167,51,0.3);
    border-radius: 99px;
    font-size: 0.6rem;
    color: ${styles.colors.gold};
    font-weight: 600;
  }

  /* Cartes stats */
  .stat-card {
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(59,130,246,0.2);
    border-radius: 1rem;
    padding: 1.5rem;
    text-align: center;
    transition: all 0.3s ease;
  }
  .stat-card:hover {
    border-color: ${styles.colors.gold};
    transform: translateY(-5px);
    background: rgba(255,255,255,0.04);
  }
  .stat-number {
    font-family: 'Syne', sans-serif;
    font-size: 2rem;
    font-weight: 800;
    color: ${styles.colors.gold};
    line-height: 1;
  }
  .stat-label {
    font-size: 0.75rem;
    color: ${styles.colors.gray[400]};
    text-transform: uppercase;
    letter-spacing: 0.08em;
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
  }
`;

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0.1, 0.25, 1] } }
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

export default function FormationsPage() {
  // Données des formations académiques
  const academicFormations = [
    {
      title: "Spécialisation en Gestion informatique",
      institution: "ISAT Tunis",
      date: "2024 – 2025 (en cours)",
      location: "Tunis, Tunisie",
      description: "Formation spécialisée en gestion des systèmes d'information et gouvernance IT.",
      icon: "🎓",
      type: "academic"
    },
    {
      title: "Licence en Télécommunication",
      institution: "ISC Kikwit",
      date: "2022 – 2024",
      location: "Kikwit, RDC",
      description: "Formation complète en télécommunications, réseaux et systèmes de communication.",
      icon: "📡",
      type: "academic"
    },
    {
      title: "Graduat en Technique de Maintenance et Réseaux",
      institution: "ISC Kikwit",
      date: "2019 – 2022",
      location: "Kikwit, RDC",
      description: "Formation technique en maintenance informatique et administration réseaux.",
      icon: "🔧",
      type: "academic"
    },
    {
      title: "Baccalauréat en Commerciale Informatique",
      institution: "ITC Ndungi / Kikwit",
      date: "2012 – 2018",
      location: "Kikwit, RDC",
      description: "Formation secondaire en informatique commerciale et bureautique.",
      icon: "💻",
      type: "academic"
    }
  ];

  // Données des formations professionnelles et certifications
  const professionalFormations = [
    {
      title: "Développement web (MERN)",
      institution: "Tré Alfa Formation Tunis / Mbe Nova",
      date: "2024",
      location: "Tunis, Tunisie",
      description: "Formation complète au développement full-stack avec MongoDB, Express, React, Node.js.",
      icon: "⚡",
      type: "certification"
    },
    {
      title: "Incubation entrepreneuriale",
      institution: "ICV 27e, CON VALORES INCUBADORA (Espagne)",
      date: "2023",
      location: "En ligne",
      description: "Formation en ligne sur l'entrepreneuriat, l'innovation et le développement de startups.",
      icon: "🚀",
      type: "certification"
    },
    {
      title: "Recyclage et management de projet",
      institution: "UK-CENA",
      date: "2023",
      location: "Kinshasa, RDC",
      description: "Formation en gestion de projet, méthodologies et suivi d'activités.",
      icon: "📊",
      type: "certification"
    },
    {
      title: "Vidéosurveillance Hikvision",
      institution: "Formation pratique terrain",
      date: "2023",
      location: "Terrain",
      description: "Installation et configuration de caméras Hikvision, systèmes CCTV et NVR.",
      icon: "📹",
      type: "certification"
    },
    {
      title: "Gestion de bases de données",
      institution: "ISAT Tunis / ISC Kikwit",
      date: "2023 – 2024",
      location: "Tunis / Kikwit",
      description: "Formation en modélisation, administration et optimisation de bases de données (SQL, MongoDB).",
      icon: "🗄️",
      type: "certification"
    },
    {
      title: "Programmation VB Basic",
      institution: "Université",
      date: "2021 – 2022",
      location: "Kikwit, RDC",
      description: "Initiation à la programmation avec Visual Basic et algorithmique.",
      icon: "💻",
      type: "certification"
    }
  ];

  // Données des compétences pratiques
  const practicalSkills = [
    {
      title: "Systèmes d'exploitation",
      subtitle: "Windows / Linux",
      institution: "Université et pratique terrain",
      description: "Administration Windows Server, Linux (Ubuntu, Debian), ligne de commande, scripts.",
      icon: "🖥️"
    },
    {
      title: "Microsoft Office",
      subtitle: "Word · Excel · Access",
      institution: "Formation personnelle",
      description: "Maîtrise avancée de Word, Excel (formules, TCD, VBA) et Access (bases de données).",
      icon: "📊"
    },
    {
     title: "Réseaux informatiques",
      subtitle: "Conception · Administration",
      institution: "Université et pratique terrain",
      description: "Architecture LAN/WAN, routage, switching, fibre optique, dépannage réseau.",
      icon: "🌐"
    },
    {
      title: "Maintenance des matériels informatiques",
      subtitle: "Hardware · Software",
      institution: "Université et pratique terrain",
      description: "Diagnostic, réparation, upgrade, installation de logiciels, antivirus.",
      icon: "🔧"
    }
  ];

  // Statistiques
  const stats = [
    { number: "8+", label: "Formations" },
    { number: "6", label: "Certifications" },
    { number: "4", label: "Domaines" },
    { number: "100%", label: "Compétences" }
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
              <div className="section-tag" style={{ justifyContent: 'center' }}>Mon parcours académique</div>
              <h1 className="section-title">Formations &<br />Certifications</h1>
              <div className="divider" />
              <p className="section-sub" style={{ margin: '0 auto' }}>
                Un parcours de formation continue alliant cursus universitaire,
                certifications professionnelles et développement de compétences pratiques.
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

      {/* STATISTIQUES */}
      <section className="section-alt">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="stat-card"
              >
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FORMATIONS ACADÉMIQUES */}
      <section>
        <div className="container">
          <SectionHeader 
            badge="Cursus universitaire"
            title="Formations académiques"
            subtitle="Un parcours universitaire solide en télécommunications et informatique"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {academicFormations.map((formation, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="formation-card"
              >
                <div className="formation-badge">{idx === 0 ? "En cours" : "Diplômé"}</div>
                
                <div className="formation-icon" style={{ background: `${iconColors[idx % iconColors.length]}20` }}>
                  <span style={{ fontSize: '1.8rem' }}>{formation.icon}</span>
                </div>
                
                <h3 className="formation-title">{formation.title}</h3>
                <div className="formation-institution">
                  <GraduationCap size={14} />
                  {formation.institution}
                </div>
                <div className="formation-date">
                  <Calendar size={12} />
                  {formation.date}
                  <MapPin size={12} style={{ marginLeft: '0.5rem' }} />
                  {formation.location}
                </div>
                <p className="formation-desc">{formation.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS & FORMATIONS PROFESSIONNELLES */}
      <section className="section-alt">
        <div className="container">
          <SectionHeader 
            badge="Certifications"
            title="Formations professionnelles"
            subtitle="Des certifications pour valider mon expertise technique"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {professionalFormations.map((formation, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="formation-card"
              >
                <div className="formation-badge">Certifié</div>
                
                <div className="formation-icon" style={{ background: `${iconColors[idx % iconColors.length]}20` }}>
                  <span style={{ fontSize: '1.6rem' }}>{formation.icon}</span>
                </div>
                
                <h3 className="formation-title">{formation.title}</h3>
                <div className="formation-institution">
                  <Award size={14} />
                  {formation.institution}
                </div>
                <div className="formation-date">
                  <Calendar size={12} />
                  {formation.date}
                  <MapPin size={12} style={{ marginLeft: '0.5rem' }} />
                  {formation.location}
                </div>
                <p className="formation-desc">{formation.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPÉTENCES PRATIQUES */}
      <section>
        <div className="container">
          <SectionHeader 
            badge="Savoir-faire terrain"
            title="Compétences pratiques"
            subtitle="Des compétences acquises sur le terrain et en autodidacte"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {practicalSkills.map((skill, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="formation-card"
              >
                <div className="formation-icon" style={{ background: `${iconColors[idx % iconColors.length]}20` }}>
                  <span style={{ fontSize: '1.6rem' }}>{skill.icon}</span>
                </div>
                
                <h3 className="formation-title">{skill.title}</h3>
                <div className="formation-institution">
                  <Laptop size={14} />
                  {skill.subtitle}
                </div>
                <div className="formation-date">
                  <Users size={12} />
                  {skill.institution}
                </div>
                <p className="formation-desc">{skill.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* RÉSUMÉ DES COMPÉTENCES */}
      <section className="section-alt">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: <Code size={18} />, label: "MERN Stack", color: styles.colors.electric[500] },
              { icon: <Wifi size={18} />, label: "Réseaux", color: styles.colors.electric[400] },
              { icon: <Wrench size={18} />, label: "Maintenance", color: styles.colors.gold },
              { icon: <FileText size={18} />, label: "Bureautique", color: styles.colors.electric[400] },
              { icon: <Shield size={18} />, label: "Sécurité CCTV", color: styles.colors.electric[500] },
              { icon: <Database size={18} />, label: "Bases de données", color: styles.colors.gold },
              { icon: <Monitor size={18} />, label: "Windows/Linux", color: styles.colors.electric[400] },
              { icon: <TrendingUp size={18} />, label: "Gestion de projet", color: styles.colors.electric[500] },
            ].map((skill, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="flex items-center gap-2 p-3 rounded-lg justify-center"
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: `1px solid ${skill.color}20`,
                }}
                whileHover={{ scale: 1.02, borderColor: skill.color }}
              >
                <div style={{ color: skill.color }}>{skill.icon}</div>
                <span style={{ fontSize: '0.75rem', fontWeight: 500 }}>{skill.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}