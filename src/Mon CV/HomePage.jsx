

import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

/* =====================================================
   DESIGN SYSTEM – exactement comme la page OMDEVE
   ===================================================== */
const styles = {
  colors: {
    navy: {
      50: '#eff6ff', 100: '#fedbfc', 200: '#bfdbfe', 300: '#93c5fd',
      400: '#60a5fa', 500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8',
      800: '#1e40af', 900: '#1e3a8a', 950: '#172c54',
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
  shadows: {
    md: '0 4px 6px rgba(0, 0, 0, 0.08)',
    glow: '0 0 20px rgba(59, 130, 246, 0.35)',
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

  /* ===== HERO ===== */
  .hero {
    min-height: 100vh;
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
    background-image: linear-gradient(rgba(187, 59, 246, 0.05) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(59,130,246,0.05) 1px, transparent 1px);
    background-size: 80px 80px;
    mask-image: radial-gradient(ellipse at center, black 30%, transparent 80%);
  }

  /* Photo frame */
  .photo-frame {
    position: relative;
    width: 340px;
    height: 420px;
    flex-shrink: 0;
  }
  .photo-frame::before {
    content: '';
    position: absolute;
    inset: -2px;
    border-radius: 24px;
    z-index: 0;
    animation: borderSpin 6s linear infinite;
    background: linear-gradient(0deg, ${styles.colors.gold} 0%, transparent 40%, ${styles.colors.electric[500]} 60%, transparent 80%, ${styles.colors.gold} 100%);
  }
  @keyframes borderSpin {
    0%   { background: linear-gradient(0deg,   ${styles.colors.gold} 0%, transparent 40%, ${styles.colors.electric[500]} 60%, transparent 80%, ${styles.colors.gold} 100%); }
    25%  { background: linear-gradient(90deg,  ${styles.colors.gold} 0%, transparent 40%, ${styles.colors.electric[500]} 60%, transparent 80%, ${styles.colors.gold} 100%); }
    50%  { background: linear-gradient(180deg, ${styles.colors.gold} 0%, transparent 40%, ${styles.colors.electric[500]} 60%, transparent 80%, ${styles.colors.gold} 100%); }
    75%  { background: linear-gradient(270deg, ${styles.colors.gold} 0%, transparent 40%, ${styles.colors.electric[500]} 60%, transparent 80%, ${styles.colors.gold} 100%); }
    100% { background: linear-gradient(360deg, ${styles.colors.gold} 0%, transparent 40%, ${styles.colors.electric[500]} 60%, transparent 80%, ${styles.colors.gold} 100%); }
  }
  .photo-inner {
    position: relative; z-index: 1; width: 100%; height: 100%; border-radius: 22px;
    overflow: hidden; background: linear-gradient(135deg, #1e293b, #0f172a);
  }
  .photo-inner img {
    width: 100%; height: 100%; object-fit: cover;
  }
  .photo-corner {
    position: absolute; width: 24px; height: 24px;
    border-color: ${styles.colors.gold};
    border-style: solid;
    z-index: 2;
  }
  .photo-corner.tl { top: -8px; left: -8px; border-width: 2px 0 0 2px; border-radius: 4px 0 0 0; }
  .photo-corner.tr { top: -8px; right: -8px; border-width: 2px 2px 0 0; border-radius: 0 4px 0 0; }
  .photo-corner.bl { bottom: -8px; left: -8px; border-width: 0 0 2px 2px; border-radius: 0 0 0 4px; }
  .photo-corner.br { bottom: -8px; right: -8px; border-width: 0 2px 2px 0; border-radius: 0 0 4px 0; }

  /* Status badge */
  .status-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: rgba(59,130,246,0.1);
    border: 1px solid rgba(59,130,246,0.3);
    color: ${styles.colors.electric[400]};
    font-size: 0.7rem;
    font-weight: 600;
    padding: 0.45rem 1rem;
    border-radius: 99px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    margin-bottom: 1.5rem;
  }
  .status-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: #4ade80;
    animation: pulse 2s infinite;
  }
  @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.6;transform:scale(0.8)} }

  .hero-name {
    font-family: 'Syne', sans-serif;
    font-size: clamp(2.8rem, 5vw, 4.5rem);
    font-weight: 800;
    line-height: 1.1;
    letter-spacing: -0.02em;
    margin-bottom: 0.5rem;
  }
  .hero-name .blue { color: ${styles.colors.electric[500]}; }
  .hero-name .white { color: #ffffff; }
  .hero-title {
    font-size: 1rem;
    color: ${styles.colors.electric[400]};
    font-weight: 500;
    letter-spacing: 0.04em;
    margin-bottom: 1.5rem;
  }
  .hero-desc {
    font-size: 0.95rem;
    color: ${styles.colors.gray[400]};
    line-height: 1.7;
    max-width: 46ch;
    margin-bottom: 2rem;
  }

  /* Statistiques */
  .stat-pills { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 2rem; }
  .stat-pill {
    display: flex; flex-direction: column; align-items: center;
    padding: 0.75rem 1.2rem;
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(59,130,246,0.2);
    border-radius: 14px;
    min-width: 90px;
    transition: all 0.3s;
  }
  .stat-pill:hover {
    border-color: ${styles.colors.gold};
    transform: translateY(-3px);
    background: rgba(226,167,51,0.1);
  }
  .stat-pill .num {
    font-family: 'Syne', sans-serif;
    font-size: 1.5rem;
    font-weight: 700;
    color: ${styles.colors.gold};
  }
  .stat-pill .lbl {
    font-size: 0.65rem;
    color: ${styles.colors.gray[400]};
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  /* Boutons */
  .cta-group { display: flex; gap: 1rem; flex-wrap: wrap; }
  .btn-primary {
    display: inline-flex; align-items: center; gap: 0.6rem;
    background: ${styles.gradients.primary};
    color: white; font-weight: 700; font-size: 0.88rem;
    padding: 0.9rem 2rem; border-radius: 12px;
    font-family: 'Syne', sans-serif;
    transition: all 0.3s;
    text-decoration: none;
  }
  .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 24px rgba(37,99,235,0.4);
  }
  .btn-ghost {
    display: inline-flex; align-items: center; gap: 0.6rem;
    background: transparent; color: white;
    font-weight: 500; font-size: 0.88rem;
    padding: 0.9rem 2rem; border-radius: 12px;
    border: 1px solid rgba(255,255,255,0.2);
    font-family: 'Syne', sans-serif;
    transition: all 0.3s;
    text-decoration: none;
  }
  .btn-ghost:hover {
    border-color: ${styles.colors.gold};
    color: ${styles.colors.gold};
    background: rgba(226,167,51,0.1);
  }

  .skill-tag {
    display: inline-block;
    padding: 0.35rem 0.9rem;
    background: rgba(59,130,246,0.1);
    border: 1px solid rgba(59,130,246,0.2);
    border-radius: 99px;
    font-size: 0.75rem;
    color: ${styles.colors.electric[400]};
    font-weight: 500;
    transition: all 0.2s;
  }
  .skill-tag:hover {
    background: rgba(59,130,246,0.2);
    border-color: ${styles.colors.electric[500]};
  }

  /* Sections communes */
  section { padding: 6rem 0; position: relative; }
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

  /* Cartes génériques */
  .card {
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(59,130,246,0.2);
    border-radius: 1.25rem;
    padding: 1.75rem;
    transition: all 0.35s cubic-bezier(0.25,0.1,0.25,1);
    position: relative;
    overflow: hidden;
  }
  .card::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, ${styles.colors.gold}, transparent);
    opacity: 0;
    transition: opacity 0.3s;
  }
  .card:hover {
    border-color: rgba(59,130,246,0.5);
    transform: translateY(-5px);
    background: rgba(255,255,255,0.05);
  }
  .card:hover::before { opacity: 1; }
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

  /* Timeline */
  .timeline { position: relative; }
  .timeline::before {
    content: '';
    position: absolute;
    left: 22px;
    top: 0; bottom: 0;
    width: 1px;
    background: linear-gradient(180deg, ${styles.colors.gold}, transparent);
  }
  .timeline-item {
    position: relative;
    padding-left: 64px;
    margin-bottom: 2.5rem;
  }
  .timeline-dot {
    position: absolute;
    left: 10px;
    top: 6px;
    width: 26px;
    height: 26px;
    border-radius: 50%;
    border: 2px solid ${styles.colors.gold};
    background: ${styles.colors.navy[900]};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.75rem;
  }
  .timeline-dot.active {
    background: ${styles.colors.gold};
  }
  .timeline-content {
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(59,130,246,0.2);
    border-radius: 1rem;
    padding: 1.5rem;
    transition: all 0.3s;
  }
  .timeline-content:hover {
    border-color: rgba(59,130,246,0.5);
    background: rgba(255,255,255,0.04);
  }
  .timeline-date {
    font-size: 0.72rem;
    color: ${styles.colors.electric[500]};
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    margin-bottom: 0.4rem;
  }
  .timeline-title {
    font-family: 'Syne', sans-serif;
    font-size: 1rem;
    font-weight: 700;
    color: #ffffff;
    margin-bottom: 0.2rem;
  }
  .timeline-company {
    font-size: 0.82rem;
    color: ${styles.colors.gold};
    font-weight: 500;
    margin-bottom: 0.6rem;
  }
  .timeline-desc {
    font-size: 0.83rem;
    color: ${styles.colors.gray[400]};
    line-height: 1.6;
  }

  /* Contact items */
  .contact-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1.2rem 1.5rem;
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(59,130,246,0.2);
    border-radius: 14px;
    transition: all 0.3s;
  }
  .contact-item:hover {
    border-color: ${styles.colors.gold};
    background: rgba(226,167,51,0.08);
  }
  .contact-icon {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    background: rgba(59,130,246,0.12);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    font-size: 1.1rem;
  }

  /* Progress bar */
  .prog-bar {
    background: rgba(255,255,255,0.06);
    border-radius: 99px;
    height: 5px;
    overflow: hidden;
  }
  .prog-fill {
    height: 100%;
    border-radius: 99px;
    background: linear-gradient(90deg, ${styles.colors.electric[500]}, ${styles.colors.gold});
    transition: width 1.2s cubic-bezier(0.25,0.1,0.25,1);
  }

  /* Témoignages */
  .testimonial {
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(59,130,246,0.2);
    border-radius: 1.25rem;
    padding: 2rem;
    transition: all 0.3s;
    position: relative;
  }
  .testimonial::after {
    content: '"';
    position: absolute;
    top: 1rem;
    right: 1.5rem;
    font-size: 5rem;
    color: rgba(226,167,51,0.07);
    font-family: Georgia, serif;
    line-height: 1;
  }
  .testimonial:hover {
    border-color: ${styles.colors.gold};
    transform: translateY(-4px);
  }

  /* Orbes flottants */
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

  .scroll-top {
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    z-index: 99;
    width: 44px;
    height: 44px;
    border-radius: 12px;
    background: linear-gradient(135deg, ${styles.colors.gold}, #c47a1a);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    border: none;
    box-shadow: 0 8px 24px rgba(226,167,51,0.3);
    color: #0a0a0a;
    font-size: 1.1rem;
    font-weight: 700;
    transition: all 0.3s;
  }
  .scroll-top:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 32px rgba(226,167,51,0.5);
  }

  .footer {
    border-top: 1px solid rgba(59,130,246,0.2);
    padding: 2.5rem 0;
    text-align: center;
    color: ${styles.colors.gray[400]};
    font-size: 0.82rem;
  }

  @media (max-width: 900px) {
    .hero-layout { flex-direction: column !important; align-items: center !important; text-align: center !important; }
    .photo-frame { width: 260px !important; height: 320px !important; }
    .stat-pills { justify-content: center; }
    .cta-group { justify-content: center; }
    .hero-desc { margin: 0 auto 2rem; }
    .two-col { grid-template-columns: 1fr !important; gap: 3rem !important; }
    .timeline::before { left: 16px; }
    .timeline-item { padding-left: 50px; }
    .timeline-dot { left: 4px; }
  }
`;

// ========== ANIMATIONS ==========
const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0.1, 0.25, 1] } }
};
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } }
};

const Counter = ({ end, suffix }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const inc = end / 120;
    const timer = setInterval(() => {
      start += inc;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end]);
  return <span ref={ref}>{count}{suffix}</span>;
};

const SkillBar = ({ label, pct }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <div ref={ref} style={{ marginBottom: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
        <span style={{ fontSize: '0.85rem', color: '#e0e8ff', fontWeight: 500 }}>{label}</span>
        <span style={{ fontSize: '0.78rem', color: styles.colors.electric[400] }}>{pct}%</span>
      </div>
      <div className="prog-bar">
        <div className="prog-fill" style={{ width: inView ? `${pct}%` : '0%' }} />
      </div>
    </div>
  );
};

export default function MeyaCV() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 200);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  // Données (inchangées)
  const skills = [
    { icon: '⚡', label: 'Développement Full Stack MERN', desc: 'MongoDB · Express · React · Node.js · REST API · JWT' },
    { icon: '🌐', label: 'Réseaux & Télécommunications', desc: 'LAN/WAN · VPN · Routage · Switching' },
    { icon: '🔧', label: 'Maintenance & Support ', desc: 'Hardware · Software · Antivirus · Diagnostics · Helpdesk' },
    { icon: '📹', label: 'Sécurité & Vidéosurveillance', desc: "Hikvision · CCTV · NVR · Contrôle d'accès · Alarmes" },
    { icon: '📊', label: 'Data & Bases de données', desc: 'MySQL · MongoDB · Xampp · Reporting · Tableaux de bord' },
    { icon: '🎓', label: 'Formation & Pédagogie', desc: 'Bureautique · Transfert de compétences · Accompagnement' },
  ];

  const experiences = [
    { title: "Chef de projet digital & UI/UX", company: 'OMEDEV Services', date: "2024 – Aujourd'hui", active: true, desc: "Conception et architecture complète d'un site web de 30+ pages (front-office, espace client, back-office admin) pour une entreprise de services numériques et énergétiques." },
    { title: 'Supervision numérique – Projet écologique', company: 'UK-CENA (Kinshasa)', date: '2023', active: false, desc: "Supervision numérique de la réalisation d'un projet de travaux de construction écologique sur le site de N'sele." },
    { title: 'Secrétaire général / IT Manager', company: 'CEMAV (RDC)', date: '2021 – 2023', active: false, desc: 'Gestion administrative, coordination IT, maintenance du parc informatique, supervision des activités.' },
    { title: 'Agent sous-traitant Télécom', company: 'Vodacom & TMB Kikwit', date: '2019 – 2021', active: false, desc: "Support technique, gestion de bases de données clients, résolution d'incidents réseaux." },
    { title: 'Formateur bureautique & Opérateur', company: 'GLODANET / D-MEY / LAKER / EXODE', date: '2018 – 2020', active: false, desc: 'Formation bureautique, maintenance matériel, assistance utilisateurs.' },
  ];

  const formations = [
    { deg: 'Spécialisation Gestion Informatique', school: 'ISAT Tunis', year: '2024 – 2026 (en cours)', tag: 'En cours' },
    { deg: 'Développement Web MERN Full Stack', school: 'Tré Alfa Formation /– Tunis', year: '2025-2026', tag: 'Certifié' },
    { deg: 'Incubation Entrepreneuriale', school: 'ICV 27e / CON VALORES – Espagne en ligne', year: '2026', tag: 'Certifié' },
    { deg: 'Licence en Télécommunication', school: 'ISC Kikwit', year: '2022 – 2024', tag: 'Diplômé' },
    { deg: 'Graduat Maintenance & Réseaux', school: 'ISC Kikwit', year: '2019 – 2022', tag: 'Diplômé' },
    { deg: 'Baccalauréat Commerciale Informatique', school: 'ITC Ndungi / Kikwit', year: '2012 – 2018', tag: 'Diplômé' },
  ];


  const projects = [

   { 
    name: "Application d'une agence d'expédition & logistique", 
    tech: ['MERN', 'Tailwind', 'JWT', 'Socket.io'], 
    role: 'Concepteur & Analyste', 
    icon: '📦', 
    desc: "Gestion complète des expéditions, suivi en temps réel des colis, calcul automatique des tarifs, génération de bordereaux d'expédition et tableau de bord logistique.",
    link: 'https://doroosee45-lang.github.io/colis/',
    demo: 'https://doroosee45-lang.github.io/colis/'
  },
    {
      name: 'Plateforme vente & location véhicules',
      tech: ['MERN', 'Dashboard', 'API'],
      role: 'Lead Developer',
      icon: '🚗',
      desc: 'Catalogue 1000+ voitures, réservations en ligne, garage intégré, back-office professionnel.',
      link: 'https://doroosee45-lang.github.io/1000voitures/',
      demo: 'https://doroosee45-lang.github.io/1000voitures/'
    },
    {
      name: 'Site Corporate OMEDEV Services',
      tech: ['React', 'UI/UX', 'Admin'],
      role: 'UI/UX & Full-Stack',
      icon: '💼',
      desc: 'Architecture 30+ pages, espace client personnalisé, gestion de devis et back-office admin avancé.',
      link: 'https://69e2c946149edc5a354e7dea--spiffy-crostata-3cea16.netlify.app/',
      demo: 'https://69e2c946149edc5a354e7dea--spiffy-crostata-3cea16.netlify.app/'
    },
  ];



  const techSkills = [
    { label: 'React / Node.js / Express', pct: 60 },
    { label: 'MongoDB / SQL', pct: 63 },
    { label: 'HTML / CSS / Tailwind / Bootstrap', pct: 80 },
    { label: 'Réseaux  Informatique & Télécoms', pct: 70 },
    { label: 'Maintenance Informatique', pct: 60 },
    { label: 'Vidéosurveillance Hikvision', pct: 58 },
  ];

  const testimonials = [
    { name: 'Mechack Yumbi.', role: 'CEO, General Energy', stars: 5, text: 'Meya a transformé notre infrastructure IT. Professionnalisme, réactivité et expertise technique au rendez-vous.' },
    { name: 'Kitoko Abula Didier.', role: 'Directrice, Energy Solutions', stars: 5, text: 'Le site web développé est à la fois performant, élégant et parfaitement adapté à nos besoins. Un vrai partenaire tech.' },
    { name: 'Congo Sphère.', role: 'CTO, Digital Africa', stars: 5, text: "Son expertise MERN et sa capacité à gérer des projets complexes nous ont sauvé des mois de développement." },
  ];

  // Styles réutilisables
  const iconBox = {
    width: 52, height: 52, borderRadius: 14,
    background: 'rgba(37,99,235,0.12)',
    border: '1px solid rgba(37,99,235,0.2)',
    display: 'flex', alignItems: 'center',
    justifyContent: 'center', fontSize: '1.6rem', marginBottom: '1.25rem',
  };

  const tagStyle = (tag) => ({
    fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.1em',
    textTransform: 'uppercase', marginBottom: '0.3rem', display: 'inline-block',
    padding: '0.15rem 0.6rem', borderRadius: 99,
    color: tag === 'En cours' ? '#4ade80' : tag === 'Certifié' ? styles.colors.electric[400] : styles.colors.electric[500],
    background: tag === 'En cours' ? 'rgba(74,222,128,0.08)' : 'rgba(37,99,235,0.1)',
    border: `1px solid ${tag === 'En cours' ? 'rgba(74,222,128,0.2)' : 'rgba(37,99,235,0.25)'}`,
  });

  return (
    <>
      <style>{globalStyles}</style>

      {/* HERO */}
<section className="hero">
  <div className="hero-bg" />
  <div className="hero-grid" />
  <div className="orb" style={{ 
    width: 400, height: 400, 
    background: `radial-gradient(circle, ${styles.colors.electric[500]}20, transparent)`, 
    top: '10%', right: '5%' 
  }} />
  <div className="orb" style={{ 
    width: 300, height: 300, 
    background: `radial-gradient(circle, ${styles.colors.gold}20, transparent)`, 
    bottom: '15%', left: '3%', animationDelay: '3s' 
  }} />

  <div className="container" style={{ position: 'relative', zIndex: 2 }}>
    <div className="hero-layout" style={{ 
      display: 'flex', 
      alignItems: 'center', 
      gap: '5rem', 
      padding: '4rem 0',
      flexWrap: 'wrap',
      justifyContent: 'center'
    }}>
      
      {/* Photo gauche */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }} 
        animate={{ opacity: 1, x: 0 }} 
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <div className="photo-frame">
          <div className="photo-inner">
            <img src="https://meyaosee.github.io/hosp/os.jpg" alt="Meya Dorodoro" />
          </div>
          <div className="photo-corner tl" />
          <div className="photo-corner tr" />
          <div className="photo-corner bl" />
          <div className="photo-corner br" />
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          style={{
            marginTop: '1.5rem',
            background: `rgba(10,18,40,0.95)`,
            border: `1px solid ${styles.colors.electric[500]}30`,
            borderRadius: '14px',
            padding: '1rem 1.25rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            backdropFilter: 'blur(10px)'
          }}
        >
          <div style={{ 
            width: 36, height: 36, 
            borderRadius: '10px', 
            background: `rgba(59,130,246,0.15)`, 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            fontSize: '1.1rem' 
          }}>
            📍
          </div>
          <div>
            <div style={{ 
              fontSize: '0.72rem', 
              color: styles.colors.gray[400], 
              textTransform: 'uppercase', 
              letterSpacing: '0.08em' 
            }}>
              Disponible à
            </div>
            <div style={{ 
              fontSize: '0.88rem', 
              color: styles.colors.white, 
              fontWeight: 600 
            }}>
              Tunis & Kinshasa
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Infos droite */}
      <motion.div 
        style={{ flex: 1, minWidth: '280px' }} 
        initial={{ opacity: 0, x: 50 }} 
        animate={{ opacity: 1, x: 0 }} 
        transition={{ duration: 0.8, delay: 0.15 }}
      >
        <div className="status-badge">
          <div className="status-dot" />
          Disponible – Ingénieur Full Stack & IT
        </div>
        
        <h1 className="hero-name">
          <span className="white">Meya</span>{" "}
          <span className="blue">Dorodoro</span>
        </h1>
        
        <p className="hero-title">
          ◈ Ingénieur Informatique Appliquée · Full Stack MERN · Réseaux & Télécom
        </p>
        
        <p className="hero-desc">
          Polyvalent et passionné, j'allie développement web (MERN), administration réseaux, 
          maintenance IT et management de projet pour accompagner la transformation digitale 
          de vos organisations.
        </p>

        <div className="stat-pills">
          {[
            { n: 7, s: '+', l: "Ans d'exp." },
            { n: 6, s: '+', l: 'Projets' },
            { n: 7, s: '+', l: 'Clients' },
            { n: 7, s: '', l: 'Certifications' }
          ].map((st, i) => (
            <div key={i} className="stat-pill">
              <span className="num">
                <Counter end={st.n} suffix={st.s} duration={2000} />
              </span>
              <span className="lbl">{st.l}</span>
            </div>
          ))}
        </div>

        <div className="cta-group">
          <a href="mailto:oseedoro@gmail.com" className="btn-primary">
            Me contacter →
          </a>
          <a href="tel:+21655116324" className="btn-ghost">
            +216 5555 0359
          </a>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          style={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: '0.5rem', 
            marginTop: '1.75rem' 
          }}
        >
          {['React', 'Node.js', 'MongoDB', 'Express', 'Tailwind', 'Linux', 'Cisco', 'Bootstrap', 'CSS'].map(t => (
            <span key={t} className="skill-tag">{t}</span>
          ))}
        </motion.div>
      </motion.div>
    </div>
  </div>

  {/* Vague décorative */}
  <div style={{ position: 'absolute', bottom: -1, left: 0, right: 0 }}>
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" style={{ width: '100%', height: 60, display: 'block' }}>
      <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill={styles.colors.navy[950]} />
    </svg>
  </div>
</section>


      {/* À PROPOS + NIVEAU TECHNIQUE */}
      <section>
        <div className="container">
          <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'start' }}>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              <motion.div variants={fadeUp}>
                <div className="section-tag">À Propos</div>
                <h2 className="section-title">Un profil au cœur<br />de l'innovation digitale</h2>
                <p className="section-sub" style={{ marginBottom: '1.5rem' }}>Titulaire d'une Licence en Télécommunication (ISC Kikwit) et en spécialisation en Gestion informatique à l'ISAT/Tunis, je maîtrise l'administration des systèmes Windows, la bureautique avancée et le développement web MERN full stack.</p>
                <p className="section-sub">Mes compétences couvrent la vidéosurveillance Hikvision, la gestion de bases de données, la programmation (VB, C, C++) et le management de projet.</p>
              </motion.div>
            </motion.div>


            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              <motion.div variants={fadeUp}>
                <div className="section-tag">Niveau technique</div>
                <h2 className="section-title">Maîtrise<br />des outils</h2>
              </motion.div>
              <motion.div variants={fadeUp} style={{ marginTop: '1.rem' }}>
                {techSkills.map((s, i) => <SkillBar key={i} label={s.label} pct={s.pct} />)}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>



      {/* COMPÉTENCES CLÉS */}
      <section className="section-alt">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} style={{ marginBottom: '3.5rem', textAlign: 'center' }}>
            <motion.div variants={fadeUp}><div className="section-tag" style={{ justifyContent: 'center' }}>Expertises</div></motion.div>
            <motion.h2 variants={fadeUp} className="section-title">Compétences clés</motion.h2>
            <motion.p variants={fadeUp} className="section-sub" style={{ margin: '0 auto' }}>Un large éventail de compétences techniques et organisationnelles</motion.p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px,1fr))', gap: '1.5rem' }}>
            {skills.map((sk, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="card"
              >
                <div style={iconBox}>{sk.icon}</div>
                <h3>{sk.label}</h3>
                <p>{sk.desc}</p>
                <div style={{ width: 40, height: 2, background: styles.colors.electric[500], borderRadius: 99, marginTop: '0.75rem' }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPÉRIENCES */}
      <section>
        <div className="container">
          <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '5rem', alignItems: 'start' }}>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              <motion.div variants={fadeUp}>
                <div className="section-tag">Parcours</div>
                <h2 className="section-title">Expériences<br />professionnelles</h2>
                <p className="section-sub">Un terrain riche en compétences techniques, managériales et pédagogiques — de la RDC à la Tunisie.</p>
              </motion.div>
              <motion.div variants={fadeUp} style={{ marginTop: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[
                  { n: '7+', l: "Années d'expérience terrain" },
                  { n: '5', l: 'Entreprises différentes' },
                  { n: '3', l: 'Pays (RDC, Tunisie, Espagne)' },
                ].map((b, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: '1rem',
                    padding: '1rem 1.25rem',
                    background: 'rgba(37,99,235,0.06)',
                    border: '1px solid rgba(37,99,235,0.18)', borderRadius: '12px',
                  }}>
                    <span style={{ fontFamily: "'Syne',sans-serif", fontSize: '1.5rem', fontWeight: 700, color: styles.colors.electric[500], minWidth: 48 }}>{b.n}</span>
                    <span style={{ fontSize: '0.85rem', color: '#7a8fa8' }}>{b.l}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            <div className="timeline">
              {experiences.map((exp, i) => (
                <motion.div key={i} className="timeline-item"
                  initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                >
                  <div className={`timeline-dot ${exp.active ? 'active' : ''}`}>
                    <span style={{ color: exp.active ? '#172554' : styles.colors.gold }}>✦</span>
                  </div>
                  <div className="timeline-content">
                    <div className="timeline-date">{exp.date}</div>
                    <div className="timeline-title">{exp.title}</div>
                    <div className="timeline-company">{exp.company}</div>
                    <div className="timeline-desc">{exp.desc}</div>
                    {exp.active && (
                      <span style={{
                        display: 'inline-block', marginTop: '0.75rem',
                        padding: '0.25rem 0.8rem',
                        background: 'rgba(74,222,128,0.1)',
                        border: '1px solid rgba(74,222,128,0.3)',
                        borderRadius: 99, fontSize: '0.7rem', color: '#4ade80', fontWeight: 600,
                      }}>● En poste</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* PROJETS */}
      {/* PROJETS */}
<section className="section-alt">
  <div className="container">
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} style={{ marginBottom: '3.5rem', textAlign: 'center' }}>
      <motion.div variants={fadeUp}><div className="section-tag" style={{ justifyContent: 'center' }}>Réalisations</div></motion.div>
      <motion.h2 variants={fadeUp} className="section-title">Projets majeurs</motion.h2>
      <motion.p variants={fadeUp} className="section-sub" style={{ margin: '0 auto' }}>Des applications web et systèmes complexes livrés avec succès</motion.p>
    </motion.div>

    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px,1fr))', gap: '1.5rem' }}>
      {projects.map((p, i) => (
        <motion.div key={i}
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ delay: i * 0.1 }}
          className="card"
          style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <div style={{ width: 52, height: 52, borderRadius: 14, background: 'rgba(37,99,235,0.12)', border: '1px solid rgba(37,99,235,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem' }}>
              {p.icon}
            </div>
            <span style={{ fontSize: '0.7rem', color: styles.colors.electric[400], background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.25)', borderRadius: 99, padding: '0.3rem 0.7rem', fontWeight: 600 }}>
              {p.role}
            </span>
          </div>
          <h3 style={{ marginBottom: '0.75rem' }}>{p.name}</h3>
          <p style={{ flex: 1, marginBottom: '1rem' }}>{p.desc}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' }}>
            {p.tech.map(t => <span key={t} className="skill-tag">{t}</span>)}
          </div>
          
          {/* Boutons de liens */}
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <motion.a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                flex: 1,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                padding: '0.6rem 1rem',
                background: 'rgba(37,99,235,0.1)',
                border: '1px solid rgba(37,99,235,0.3)',
                borderRadius: '8px',
                color: '#3B82F6',
                fontSize: '0.85rem',
                fontWeight: 500,
                textDecoration: 'none',
                transition: 'all 0.2s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(37,99,235,0.2)';
                e.currentTarget.style.borderColor = 'rgba(37,99,235,0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(37,99,235,0.1)';
                e.currentTarget.style.borderColor = 'rgba(37,99,235,0.3)';
              }}
            >
              <span>📦</span>
              Code source
            </motion.a>
            
            <motion.a
              href={p.demo}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                flex: 1,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                padding: '0.6rem 1rem',
                background: '#3B82F6',
                border: '1px solid #3B82F6',
                borderRadius: '8px',
                color: 'white',
                fontSize: '0.85rem',
                fontWeight: 500,
                textDecoration: 'none',
                transition: 'all 0.2s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#2563EB';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#3B82F6';
              }}
            >
              <span>🔗</span>
              Voir le projet
            </motion.a>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</section>


      {/* FORMATIONS */}
      <section>
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} style={{ marginBottom: '3.5rem', textAlign: 'center' }}>
            <motion.div variants={fadeUp}><div className="section-tag" style={{ justifyContent: 'center' }}>Formation</div></motion.div>
            <motion.h2 variants={fadeUp} className="section-title">Parcours académique</motion.h2>
            <motion.p variants={fadeUp} className="section-sub" style={{ margin: '0 auto' }}>Une base solide en télécoms, maintenance et gestion informatique</motion.p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px,1fr))', gap: '1.25rem' }}>
            {formations.map((f, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="card"
                style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}
              >
                <div style={{ width: 44, height: 44, borderRadius: '12px', background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>🎓</div>
                <div>
                  <div style={tagStyle(f.tag)}>{f.tag}</div>
                  <div style={{ fontFamily: "'Syne',sans-serif", fontSize: '0.95rem', fontWeight: 700, color: '#f0f4ff', marginBottom: '0.25rem' }}>{f.deg}</div>
                  <div style={{ fontSize: '0.82rem', color: styles.colors.electric[500], marginBottom: '0.15rem' }}>{f.school}</div>
                  <div style={{ fontSize: '0.75rem', color: '#7a8fa8' }}>{f.year}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TÉMOIGNAGES */}
      <section className="section-alt">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} style={{ marginBottom: '3.5rem', textAlign: 'center' }}>
            <motion.div variants={fadeUp}><div className="section-tag" style={{ justifyContent: 'center' }}>Recommandations</div></motion.div>
            <motion.h2 variants={fadeUp} className="section-title">Ce que disent mes clients</motion.h2>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px,1fr))', gap: '1.5rem' }}>
            {testimonials.map((t, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.12 }}
                className="testimonial"
              >
                <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1rem' }}>
                  {[...Array(t.stars)].map((_, s) => <span key={s} style={{ color: styles.colors.gold, fontSize: '0.9rem' }}>★</span>)}
                </div>
                <p style={{ fontSize: '0.9rem', color: '#a0b0c0', lineHeight: 1.7, marginBottom: '1.5rem', fontStyle: 'italic' }}>{t.text}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: 42, height: 42, borderRadius: '50%', background: `linear-gradient(135deg, ${styles.colors.electric[600]}, ${styles.colors.electric[400]})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne'", fontWeight: 700, fontSize: '1rem', color: '#fff' }}>
                    {t.name[0]}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#f0f4ff' }}>{t.name}</div>
                    <div style={{ fontSize: '0.75rem', color: '#7a8fa8' }}>{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <AnimatePresence>
        {scrolled && (
          <motion.button className="scroll-top"
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >↑</motion.button>
        )}
      </AnimatePresence>
    </>
  );
}