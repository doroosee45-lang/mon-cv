import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import {
  Code,
  Wifi,
  Wrench,
  FileText,
  Shield,
  Briefcase,
  GraduationCap,
  Server,
  Globe,
  Database,
  Lock,
  Users,
  TrendingUp,
  CheckCircle,
  Star,
  Award,
  Zap,
  Cloud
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
    min-height: 50vh;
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

  /* Cartes */
  .card {
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(59,130,246,0.2);
    border-radius: 1.25rem;
    padding: 1.75rem;
    transition: all 0.4s cubic-bezier(0.25, 0.1, 0.25, 1);
    position: relative;
    overflow: hidden;
    cursor: pointer;
  }
  .card::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, ${styles.colors.gold}, transparent);
    opacity: 0;
    transition: opacity 0.3s;
  }
  .card::after {
    content: '';
    position: absolute; bottom: 0; left: 0; right: 0;
    height: 0;
    background: linear-gradient(180deg, transparent, rgba(226,167,51,0.05));
    transition: height 0.4s ease;
  }
  .card:hover {
    border-color: rgba(59,130,246,0.5);
    transform: translateY(-6px);
    background: rgba(255,255,255,0.05);
  }
  .card:hover::before { opacity: 1; }
  .card:hover::after { height: 100%; }
  .card h3 {
    font-family: 'Syne', sans-serif;
    font-size: 1.1rem;
    font-weight: 700;
    color: #ffffff;
    margin-bottom: 0.4rem;
  }
  .card p {
    font-size: 0.85rem;
    color: ${styles.colors.gray[400]};
    line-height: 1.6;
  }

  .divider {
    width: 60px;
    height: 4px;
    background: linear-gradient(90deg, transparent, ${styles.colors.gold}, ${styles.colors.electric[500]}, transparent);
    border-radius: 99px;
    margin: 1rem auto 1.5rem;
  }

  @keyframes float { 0%,100%{transform:translateY(0px)} 50%{transform:translateY(-20px)} }
  .animate-float { animation: float 6s ease-in-out infinite; }
  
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

  .progress-bar {
    background: rgba(255,255,255,0.08);
    border-radius: 99px;
    height: 6px;
    overflow: hidden;
  }
  .progress-fill {
    height: 100%;
    border-radius: 99px;
    transition: width 1.2s cubic-bezier(0.25, 0.1, 0.25, 1);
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

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, delay: 0.2 } }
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

const SkillProgress = ({ name, level, description, color, delay }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <div ref={ref}>
      <div className="flex justify-between items-center mb-1">
        <span className="text-white font-medium text-sm">{name}</span>
        <motion.span
          initial={{ opacity: 0, x: 10 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: delay + 0.3 }}
          className="text-xs"
          style={{ color }}
        >
          {level}%
        </motion.span>
      </div>
      <div className="progress-bar">
        <motion.div
          className="progress-fill"
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 0.8, delay: delay }}
          style={{ background: `linear-gradient(90deg, ${color}, ${styles.colors.gold})` }}
        />
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: delay + 0.4 }}
        className="text-gray-500 text-xs mt-1"
      >
        {description}
      </motion.p>
    </div>
  );
};

export default function CompetencesPage() {
  // Catégories de compétences
  const skillCategories = [
    {
      title: 'Développement',
      icon: <Code size={28} />,
      color: styles.colors.electric[500],
      skills: [
        { name: 'HTML / CSS', level: 79, description: 'Création de sites responsive et modernes' },
        { name: 'JavaScript', level: 76, description: 'ES6+, manipulation du DOM, asynchrone' },
        { name: 'React', level: 75, description: 'Composants, hooks, state management' },
        { name: 'Node.js / Express', level: 78, description: 'API REST, middleware, authentification' },
        { name: 'MongoDB', level: 82, description: 'Modélisation, agrégation, optimisation' },
        { name: 'C / C++', level: 60, description: 'Algorithmique, programmation système' },
      ]
    },
    {
      title: 'Réseaux & Télécoms',
      icon: <Wifi size={28} />,
      color: styles.colors.electric[400],
      skills: [
        { name: 'Conception réseau', level: 70, description: 'Architecture LAN/WAN, topologies' },
        { name: 'Configuration', level: 74, description: 'Routeurs, switchs, pare-feu' },
        { name: 'Fibre optique', level: 40, description: 'Installation, soudure, test' },
        { name: 'VPN & Sécurité', level: 66, description: 'Site-to-site, SSL, IPsec' },
        { name: 'VoIP', level: 52, description: 'Communication unifiée, PBX' },
        { name: 'Machines virtuelles', level: 79, description: 'Hyperviseurs, conteneurs, cloud' },
      ]
    },
    {
      title: 'Maintenance & Support',
      icon: <Wrench size={28} />,
      color: styles.colors.gold,
      skills: [
        { name: 'Hardware', level: 65, description: 'Diagnostic, réparation, upgrade' },
        { name: 'Software', level: 78, description: 'Installation, configuration, mise à jour' },
        { name: 'Antivirus', level: 65, description: 'Protection, détection, suppression' },
        { name: 'Helpdesk', level: 60, description: 'Support utilisateur, ticketing' },
        { name: 'Sauvegarde', level: 62, description: 'Stratégie, restauration, cloud' },
      ]
    },
    {
      title: 'Bureautique',
      icon: <FileText size={28} />,
      color: styles.colors.electric[400],
      skills: [
        { name: 'Microsoft Word', level: 75, description: 'Rédaction, mise en forme, modèles' },
        { name: 'Microsoft Excel', level: 72, description: 'Formules, tableaux croisés, VBA' },
        { name: 'Microsoft Access', level: 75, description: 'Bases de données, formulaires, requêtes' },
        { name: 'PowerPoint', level: 68, description: 'Présentations professionnelles' },
      ]
    },
    {
      title: 'Sécurité & Vidéosurveillance',
      icon: <Shield size={28} />,
      color: styles.colors.electric[500],
      skills: [
        { name: 'Hikvision', level: 65, description: 'Installation et configuration' },
        { name: 'CCTV', level: 52, description: 'Caméras IP, NVR, enregistrement' },
        { name: "Contrôle d'accès", level: 68, description: 'Badge, biométrie, gestion' },
        { name: 'Sécurité périmètre', level: 70, description: 'Alarmes, détection intrusion' },
      ]
    },
    {
      title: 'Gestion de projet',
      icon: <Briefcase size={28} />,
      color: styles.colors.gold,
      skills: [
        { name: 'Planification', level: 65, description: 'Roadmap, jalons, livrables' },
        { name: 'Suivi & reporting', level: 82, description: 'Tableaux de bord, KPIs' },
        { name: 'Coordination', level: 78, description: 'Équipes, parties prenantes' },
        { name: 'Méthodologies', level: 80, description: 'Agile, Scrum, cycle en V' },
      ]
    },
    {
      title: 'Pédagogie & Formation',
      icon: <GraduationCap size={28} />,
      color: styles.colors.electric[400],
      skills: [
        { name: 'Formation technique', level: 70, description: 'Bureautique, IT, développement' },
        { name: 'Transfert de compétences', level: 78, description: 'Accompagnement, tutorat' },
        { name: 'Création de contenu', level: 75, description: 'Supports, exercices, quiz' },
        { name: 'Évaluation', level: 72, description: 'Tests, certification' },
      ]
    },
  ];

  const technicalStack = [
    { name: 'MongoDB', icon: '🍃', color: '#4ade80' },
    { name: 'Express', icon: '⚡', color: '#38bdf8' },
    { name: 'React', icon: '⚛️', color: '#60a5fa' },
    { name: 'Node.js', icon: '🟢', color: '#4ade80' },
    { name: 'Tailwind CSS', icon: '🎨', color: '#38bdf8' },
    { name: 'Git', icon: '📝', color: '#f97316' },
  ];

  const softSkills = [
    { title: 'Pédagogie', desc: 'Capacité à transmettre et former', icon: <GraduationCap size={24} />, color: styles.colors.gold },
    { title: 'Communication', desc: "Écoute active et clarté d'expression", icon: <Users size={24} />, color: styles.colors.electric[400] },
    { title: 'Autonomie', desc: 'Gestion indépendante des projets', icon: <TrendingUp size={24} />, color: styles.colors.electric[500] },
    { title: 'Rigueur', desc: 'Méthodologie et précision', icon: <CheckCircle size={24} />, color: styles.colors.gold },
    { title: 'Adaptabilité', desc: 'Flexibilité face aux nouvelles technologies', icon: <Globe size={24} />, color: styles.colors.electric[400] },
    { title: "Travail d'équipe", desc: 'Collaboration et partage', icon: <Users size={24} />, color: styles.colors.electric[500] },
    { title: 'Leadership', desc: "Animation et coordination d'équipe", icon: <Star size={24} />, color: styles.colors.gold },
    { title: 'Résolution de problèmes', desc: 'Analyse et recherche de solutions', icon: <Database size={24} />, color: styles.colors.electric[400] },
  ];

  const certifications = [
    { name: 'Hikvision Certified', issuer: 'Hikvision', year: '2024', icon: '📹' },
    { name: 'MERN Full Stack', issuer: 'Tré Alfa Formation', year: '2026', icon: '⚡' },
    { name: 'Incubation Entrepreneuriale', issuer: 'CON VALORES (Espagne)', year: '2026', icon: '🚀' },
    { name: 'Gestion de projet', issuer: 'UK-CENA', year: '2024', icon: '📊' },
    { name: 'Entrepreneuriat', issuer: 'Cemav RDC', year: '2023', icon: '🌐' },
    { name: 'Microsoft Office Specialist', issuer: 'Certification', year: '2022', icon: '📝' },
  ];

  return (
    <>
      <style>{globalStyles}</style>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-grid" />
        <div className="orb" style={{ width: 400, height: 400, background: 'rgba(37,99,235,0.08)', top: '10%', right: '5%' }} />
        <div className="orb" style={{ width: 300, height: 300, background: 'rgba(29,78,216,0.07)', bottom: '15%', left: '3%', animationDelay: '3s' }} />
        <div className="orb" style={{ width: 200, height: 200, background: 'rgba(226,167,51,0.06)', top: '30%', left: '20%', animationDelay: '5s' }} />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <div className="section-tag" style={{ justifyContent: 'center' }}>Mon expertise</div>
              <h1 className="section-title">Compétences &<br />Savoir-faire</h1>
              <div className="divider" />
              <p className="section-sub" style={{ margin: '0 auto' }}>
                Un large éventail de compétences techniques et pédagogiques acquises à travers des formations académiques, des certifications et une expérience terrain riche.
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

      {/* STACK TECHNIQUE PRINCIPALE */}
      <section className="section-alt">
        <div className="container">
          <div className="text-center mb-10">
            <div className="section-tag" style={{ justifyContent: 'center' }}>Full Stack</div>
            <h2 className="section-title">Ma stack technique</h2>
            <p className="section-sub" style={{ margin: '0 auto' }}>Les technologies que je maîtrise au quotidien</p>
          </div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={staggerContainer}
            className="flex flex-wrap justify-center gap-4"
          >
            {technicalStack.map((tech, idx) => (
              <motion.div
                key={idx}
                variants={scaleIn}
                whileHover={{ scale: 1.05, y: -3 }}
                className="flex items-center gap-2 px-5 py-3 rounded-full cursor-pointer transition-all duration-300"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: `1px solid ${tech.color}30`,
                }}
              >
                <span style={{ fontSize: '1.2rem' }}>{tech.icon}</span>
                <span style={{ fontWeight: 600, color: tech.color }}>{tech.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CATÉGORIES DE COMPÉTENCES */}
      <section>
        <div className="container">
          <SectionHeader
            badge="Expertises détaillées"
            title="Compétences par domaine"
            subtitle="Chaque compétence est accompagnée de son niveau de maîtrise"
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {skillCategories.map((category, catIdx) => (
              <motion.div
                key={catIdx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                variants={catIdx % 2 === 0 ? fadeInLeft : fadeInRight}
                transition={{ delay: catIdx * 0.1 }}
                className="card"
              >
                <div className="flex items-center gap-3 mb-4 pb-3 border-b border-white/10">
                  <motion.div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ background: `${category.color}20`, color: category.color }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    {category.icon}
                  </motion.div>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: 0, color: category.color }}>{category.title}</h3>
                </div>
                <div className="space-y-4">
                  {category.skills.map((skill, skillIdx) => (
                    <SkillProgress
                      key={skillIdx}
                      name={skill.name}
                      level={skill.level}
                      description={skill.description}
                      color={category.color}
                      delay={skillIdx * 0.08}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPÉTENCES TRANSVERSALES */}
      <section className="section-alt">
        <div className="container">
          <SectionHeader
            badge="Savoir-être"
            title="Compétences transversales"
            subtitle="Au-delà de la technique, des qualités humaines essentielles"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {softSkills.map((skill, idx) => (
              <motion.div
                key={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                variants={fadeUp}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -6 }}
                className="card text-center p-5 cursor-pointer"
              >
                <motion.div
                  className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center"
                  style={{ background: `${skill.color}20`, color: skill.color }}
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.4 }}
                >
                  {skill.icon}
                </motion.div>
                <h3 style={{ fontSize: '0.95rem', marginBottom: '0.25rem' }}>{skill.title}</h3>
                <p style={{ fontSize: '0.75rem', color: styles.colors.gray[400] }}>{skill.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section>
        <div className="container">
          <SectionHeader
            badge="Reconnaissances"
            title="Certifications & Formations"
            subtitle="Des formations certifiantes pour valider mon expertise"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {certifications.map((cert, idx) => (
              <motion.div
                key={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                variants={fadeUp}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ y: -4, x: 4 }}
                className="card p-4 flex items-center gap-3 cursor-pointer"
              >
                <motion.div
                  className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl"
                  style={{ background: `${styles.colors.gold}15`, border: `1px solid ${styles.colors.gold}30` }}
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  {cert.icon}
                </motion.div>
                <div>
                  <h4 style={{ fontSize: '0.9rem', marginBottom: '0.15rem' }}>{cert.name}</h4>
                  <p style={{ fontSize: '0.7rem', color: styles.colors.gray[400] }}>{cert.issuer} • {cert.year}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}