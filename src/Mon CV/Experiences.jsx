import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import {
  Briefcase,
  GraduationCap,
  Users,
  MapPin,
  Code,
  Wifi,
  Wrench,
  FileText,
  Shield,
  TrendingUp,
  CheckCircle,
  Star,
  Calendar,
  Award,
  Globe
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

  /* Cartes d'expérience */
  .exp-card {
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
  .exp-card::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, ${styles.colors.gold}, ${styles.colors.electric[400]}, transparent);
    opacity: 0;
    transition: opacity 0.3s;
  }
  .exp-card:hover {
    border-color: rgba(59,130,246,0.5);
    transform: translateY(-6px);
    background: rgba(255,255,255,0.05);
  }
  .exp-card:hover::before { opacity: 1; }
  
  .exp-card-active {
    border-color: ${styles.colors.gold};
    background: linear-gradient(135deg, rgba(226,167,51,0.05), rgba(59,130,246,0.05));
  }
  
  .exp-icon {
    width: 48px;
    height: 48px;
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 1rem;
  }
  
  .exp-date {
    font-size: 0.65rem;
    color: ${styles.colors.electric[400]};
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    margin-bottom: 0.75rem;
    display: inline-block;
    padding: 0.2rem 0.6rem;
    background: rgba(59,130,246,0.1);
    border-radius: 99px;
    width: fit-content;
  }
  
  .exp-title {
    font-family: 'Syne', sans-serif;
    font-size: 1rem;
    font-weight: 700;
    color: #ffffff;
    margin-bottom: 0.3rem;
    line-height: 1.3;
  }
  
  .exp-company {
    font-size: 0.8rem;
    color: ${styles.colors.gold};
    font-weight: 500;
    margin-bottom: 0.5rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    flex-wrap: wrap;
  }
  
  .exp-desc {
    font-size: 0.8rem;
    color: ${styles.colors.gray[400]};
    line-height: 1.6;
    margin-bottom: 1rem;
    flex: 1;
  }
  
  .exp-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin-top: 0.5rem;
  }
  
  .exp-tag {
    font-size: 0.6rem;
    padding: 0.2rem 0.6rem;
    background: rgba(226,167,51,0.1);
    border: 1px solid rgba(226,167,51,0.2);
    border-radius: 99px;
    color: ${styles.colors.gold};
  }
  
  .exp-badge {
    position: absolute;
    top: 1rem;
    right: 1rem;
    padding: 0.2rem 0.6rem;
    background: rgba(74,222,128,0.1);
    border: 1px solid rgba(74,222,128,0.3);
    border-radius: 99px;
    font-size: 0.6rem;
    color: #4ade80;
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

export default function ExperiencesPage() {
  // Données des expériences
  const experiences = [
    {
      title: "Chef de projet digital & UI/UX",
      company: "OMEDEV Services",
      date: "2024 – Aujourd'hui",
      active: true,
      location: "Tunis / Kinshasa",
      description: "Conception et architecture complète d'un site web de 30+ pages (front-office, espace client, back-office admin) pour une entreprise de services numériques et énergétiques.",
      tags: ["UI/UX", "React", "Node.js", "MongoDB", "Architecture & realisation"],
      icon: "🚀"
    },
    {
      title: "Supervision numérique – Projet écologique",
      company: "UK-CENA (Kinshasa)",
      date: "2023",
      active: false,
      location: "Kinshasa, RDC",
      description: "Supervision numérique de la réalisation d'un projet de travaux de construction écologique sur le site de N'sele.",
      tags: ["Gestion de projet", "Coordination", "Suivi"],
      icon: "🌿"
    },
    {
      title: "Secrétaire général / IT Manager",
      company: "CEMAV",
      date: "2021 – 2023",
      active: false,
      location: "RDC",
      description: "Gestion administrative, coordination IT, maintenance du parc informatique, supervision des activités.",
      tags: ["Management", "IT", "Administration"],
      icon: "📋"
    },
    {
      title: "Agent sous-traitant Télécom",
      company: "Vodacom & TMB Kikwit",
      date: "2019 – 2021",
      active: false,
      location: "Kikwit, RDC",
      description: "Support technique, gestion de bases de données clients, résolution d'incidents réseaux.",
      tags: ["Support technique", "Base de données", "Réseaux"],
      icon: "📡"
    },
    {
      title: "Formateur bureautique & Opérateur",
      company: "GLODANET / D-MEY / LAKER / EXODE",
      date: "2018 – 2020",
      active: false,
      location: "Kikwit, RDC",
      description: "Formation bureautique, maintenance matériel, assistance utilisateurs.",
      tags: ["Formation", "Bureautique", "Maintenance"],
      icon: "🎓"
    },
    {
      title: "Gérant de la bureautique",
      company: "La Grâce",
      date: "2018 – 2020",
      active: false,
      location: "Kikwit, RDC",
      description: "Gestion d'un centre de bureautique, services d'impression, formation des clients.",
      tags: ["Gestion", "Bureautique", "Clientèle"],
      icon: "🏪"
    },
    {
      title: "Développeur web – Plateforme vente/location",
      company: "Entreprise de transport",
      date: "2024",
      active: false,
      location: "Tunis / RDC",
      description: "Création d'un site complet (20+ pages) pour vente/location de véhicules avec garage intégré (1000+ voitures).",
      tags: ["MERN", "Dashboard", "API", "E-commerce"],
      icon: "🚗"
    },
    {
      title: "Développeur full-stack MERN – Guide Touristique",
      company: "Projet personnel / Formation",
      date: "2024",
      active: false,
      location: "Tunis / RDC",
      description: "Application web de guide touristique pour la RDC (destinations, hébergements, avis, back-office).",
      tags: ["React", "Node.js", "MongoDB", "Full-stack"],
      icon: "🗺️"
    },
    {
      title: "Concepteur & Analyste fonctionnel",
      company: "Système de Gestion Universitaire",
      date: "2024",
      active: false,
      location: "Tunis",
      description: "Conception et analyse fonctionnelle d'un système de gestion universitaire complet.",
      tags: ["Analyse", "Conception", "UML", "BDD"],
      icon: "🏛️"
    }
  ];

  // Statistiques
  const stats = [
    { number: "7+", label: "Expériences" },
    { number: "2", label: "Entreprises" },
    { number: "2", label: "Pays" },
    { number: "85%", label: "Satisfaction" }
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
              <div className="section-tag" style={{ justifyContent: 'center' }}>Mon parcours</div>
              <h1 className="section-title">Expériences<br />professionnelles</h1>
              <div className="divider" />
              <p className="section-sub" style={{ margin: '0 auto' }}>
                Un parcours riche et varié, alliant compétences techniques, managériales et pédagogiques,
                de la RDC à la Tunisie.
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

      {/* CARTES EXPÉRIENCES - 3 PAR LIGNE */}
      <section>
        <div className="container">
          <SectionHeader 
            badge="Parcours"
            title="Mes expériences"
            subtitle="Une évolution continue au service de l'excellence"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className={`exp-card ${exp.active ? 'exp-card-active' : ''}`}
              >
                {exp.active && <div className="exp-badge">● En poste</div>}
                
                <div className="exp-icon" style={{ background: `${iconColors[idx % iconColors.length]}20` }}>
                  <span style={{ fontSize: '1.5rem' }}>{exp.icon}</span>
                </div>
                
                <div className="exp-date">{exp.date}</div>
                <h3 className="exp-title">{exp.title}</h3>
                <div className="exp-company">
                  <Briefcase size={14} />
                  {exp.company}
                  {exp.location && (
                    <span style={{ color: styles.colors.gray[500], fontSize: '0.7rem' }}>
                      <MapPin size={12} style={{ display: 'inline', marginRight: '0.2rem' }} />
                      {exp.location}
                    </span>
                  )}
                </div>
                <p className="exp-desc">{exp.description}</p>
                {exp.tags && (
                  <div className="exp-tags">
                    {exp.tags.map((tag, tagIdx) => (
                      <span key={tagIdx} className="exp-tag">{tag}</span>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPÉTENCES CLÉS ACQUISES */}
      <section className="section-alt">
        <div className="container">
          <SectionHeader 
            badge="Savoir-faire"
            title="Compétences clés acquises"
            subtitle="Les compétences développées au fil de mon parcours"
          />
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              { icon: <Code size={20} />, label: "Développement Full Stack", color: styles.colors.electric[500] },
              { icon: <Wifi size={20} />, label: "Réseaux & Télécoms", color: styles.colors.electric[400] },
              { icon: <Wrench size={20} />, label: "Maintenance IT", color: styles.colors.gold },
              { icon: <FileText size={20} />, label: "Bureautique avancée", color: styles.colors.electric[400] },
              { icon: <Shield size={20} />, label: "Sécurité & Vidéosurveillance", color: styles.colors.electric[500] },
              { icon: <Briefcase size={20} />, label: "Gestion de projet", color: styles.colors.gold },
              { icon: <GraduationCap size={20} />, label: "Formation & Pédagogie", color: styles.colors.electric[400] },
              { icon: <Users size={20} />, label: "Management & Coordination", color: styles.colors.electric[500] },
            ].map((skill, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="flex items-center gap-3 p-3 rounded-lg"
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: `1px solid ${skill.color}20`,
                }}
                whileHover={{ scale: 1.02, borderColor: skill.color }}
              >
                <div style={{ color: skill.color }}>{skill.icon}</div>
                <span style={{ fontSize: '0.8rem', fontWeight: 500 }}>{skill.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}