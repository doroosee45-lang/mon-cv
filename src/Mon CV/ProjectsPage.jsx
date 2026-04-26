import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import {
  Code,
  Globe,
  FolderGit2,
  Briefcase,
  GraduationCap,
  Users,
  Star,
  Calendar,
  MapPin,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Rocket,
  Trophy,
  Award,
  Zap,
  Cloud,
  Database,
  Server,
  Shield,
  Smartphone,
  Monitor,
  Cpu,
  Link,
  Package,
  Truck,
  Map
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

  /* Cartes projet */
  .project-card {
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(59,130,246,0.2);
    border-radius: 1.25rem;
    padding: 1.75rem;
    transition: all 0.35s cubic-bezier(0.25, 0.1, 0.25, 1);
    position: relative;
    overflow: hidden;
    height: 100%;
    display: flex;
    flex-direction: column;
  }
  .project-card::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, ${styles.colors.gold}, ${styles.colors.electric[400]}, transparent);
    opacity: 0;
    transition: opacity 0.3s;
  }
  .project-card:hover {
    border-color: rgba(59,130,246,0.5);
    transform: translateY(-6px);
    background: rgba(255,255,255,0.05);
  }
  .project-card:hover::before { opacity: 1; }
  
  .project-icon {
    width: 56px;
    height: 56px;
    border-radius: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 1.25rem;
  }
  
  .project-title {
    font-family: 'Syne', sans-serif;
    font-size: 1.15rem;
    font-weight: 700;
    color: #ffffff;
    margin-bottom: 0.5rem;
    line-height: 1.3;
  }
  
  .project-role {
    font-size: 0.75rem;
    color: ${styles.colors.gold};
    font-weight: 600;
    margin-bottom: 0.75rem;
    display: inline-block;
    padding: 0.2rem 0.6rem;
    background: rgba(226,167,51,0.1);
    border-radius: 99px;
    width: fit-content;
  }
  
  .project-desc {
    font-size: 0.85rem;
    color: ${styles.colors.gray[400]};
    line-height: 1.6;
    margin-bottom: 1rem;
    flex: 1;
  }
  
  .project-tech {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-bottom: 1.25rem;
  }
  
  .tech-tag {
    font-size: 0.65rem;
    padding: 0.25rem 0.7rem;
    background: rgba(59,130,246,0.1);
    border: 1px solid rgba(59,130,246,0.2);
    border-radius: 99px;
    color: ${styles.colors.electric[400]};
    font-weight: 500;
  }
  
  .project-links {
    display: flex;
    gap: 1rem;
    margin-top: 0.5rem;
  }
  
  .project-link {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.75rem;
    color: ${styles.colors.gray[400]};
    transition: all 0.3s ease;
    text-decoration: none;
  }
  .project-link:hover {
    color: ${styles.colors.gold};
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

export default function ProjectsPage() {
  // Données des projets avec liens
  // Données des projets avec liens
  const projects = [
    // ========== PROJETS WEB EXISTANTS ==========
    {
      title: "Système de Gestion Universitaire",
      role: "Concepteur & Analyste fonctionnel persionnellement développé",
      date: "2026",
      description: "Travail de fin d'étude – Conception et analyse fonctionnelle d'un système complet de gestion universitaire (étudiants, notes, emplois du temps, absences, rôles utilisateurs).",
      technologies: ["MERN", "Tailwind CSS", "JWT", "MongoDB"],
      icon: "🎓",
      type: "academic",
      color: styles.colors.electric[500],
      link: "https://grand-pegasus-444548.netlify.app/login",
      demoLink: "https://grand-pegasus-444548.netlify.app/login"
    },
    {
      title: "Application Guide Touristique RDC",
      role: "Développeur Full-Stack MERN",
      date: "2026",
      description: "Travail de fin de formation – Application web complète de guide touristique pour la RDC avec destinations, itinéraires, hébergements, avis voyageurs et back-office.",
      technologies: ["React", "Node.js", "MongoDB", "Express", "Tailwind"],
      icon: "🗺️",
      type: "formation",
      color: styles.colors.electric[400],
      link: "https://guide-touristique-rdc.com",
      demoLink: "https://demo-guide-touristique.com"
    },
    {
      title: "Plateforme vente & location véhicules",
      role: "devéloppeur Full-Stack MERN developé seul",
      date: "2026",
      description: "Création d'un site professionnel complet (20+ pages) pour une entreprise de vente/location de véhicules avec garage intégré – Catalogue de 1000+ voitures, réservations, back-office.",
      technologies: ["MERN", "Dashboard", "API REST", "Stripe"],
      icon: "🚗",
      type: "professional",
      color: styles.colors.gold,
      link: "https://doroosee45-lang.github.io/1000voitures/",
      demoLink: "https://demo-vehicules.com"
    },
    {
      title: "Site Corporate OMDEVE Services",
      role: "UI/UX & Full-Stack Developer developé seul",
      date: "2026",
      description: "Architecture complète d'un site web de 30+ pages (front-office, espace client, back-office admin) pour une entreprise de services numériques et énergétiques.",
      technologies: ["React", "UI/UX", "Node.js", "MongoDB", "Tailwind"],
      icon: "💼",
      type: "professional",
      color: styles.colors.electric[500],
      link: "https://69e2c946149edc5a354e7dea--spiffy-crostata-3cea16.netlify.app/",
      demoLink: "https://demo-omedev.com"
    },
    {
      title: "Supervision numérique – Projet écologique",
      role: "Chef de projet digital",
      date: "2026",
      description: "Supervision numérique de la réalisation d'un projet de travaux de construction écologique sur le site de N'sele à Kinshasa.",
      technologies: ["Gestion de projet", "Coordination", "Suivi"],
      icon: "🌿",
      type: "professional",
      color: styles.colors.electric[400],
      link: "https://projet-ecologique-nsele.com",
      demoLink: null
    },
    {
      title: "Site vitrine pour cybercafé",
      role: "Développeur Web",
      date: "2022",
      description: "Création d'un site vitrine pour un cybercafé avec présentation des services, tarifs et formulaire de contact.",
      technologies: ["HTML", "CSS", "JavaScript", "PHP"],
      icon: "💻",
      type: "personal",
      color: styles.colors.gold,
      link: "https://cybercafe-exemple.com",
      demoLink: null
    },
    {
      title: "Application complet de bureau d'étude d'un architecte",
      role: "Chef de projet digital développé seul",
      date: "2025-2026",
      description: "Une application complète de bureau d'étude pour un architecte développé pour ABula Kitoko Didier pour la gestion de ses projets.",
      technologies: ["HTML", "CSS", "REACT", "NODEJS", "MONGODB", "EXPRESS"],
      icon: "🏛️",
      type: "personal",
      color: styles.colors.gold,
      link: "https://chic-mandazi-9ae240.netlify.app/",
      demoLink: "https://chic-mandazi-9ae240.netlify.app/",
    },
    {
      title: "Plateforme logistique – Agence d'expédition de colis",
      role: "Développeur Full-Stack & Logistic Manager",
      date: "2025-2026",
      description: "Conception et développement d'une plateforme complète de gestion logistique pour une agence d'expédition de colis. Suivi des colis en temps réel, calcul des tarifs, génération d'étiquettes, gestion des tournées et tableau de bord administrateur.",
      technologies: ["React", "Node.js", "MongoDB", "Express", "Socket.io", "Leaflet", "JWT"],
      icon: "📦",
      type: "professional",
      color: styles.colors.electric[500],
      link: "https://doroosee45-lang.github.io/colis/",
      demoLink: "https://demo-logistique.com"
    },

    // ========== NOUVEAUX PROJETS RÉSEAUX INFORMATIQUE ==========
    {
      title: "Infrastructure réseau sécurisée pour une PME",
      role: "Membre d'equipe",
      date: "2022-2023",
      description: "Conception et déploiement d'une infrastructure réseau complète pour une PME de 10 employés. Mise en place VLAN, pare-feu, VPN site-to-site, serveur DHCP/DNS, et politique de sécurité zero-trust.",
      technologies: ["Cisco Packet Tracer", "VLAN", "VPN", "Firewall", "DHCP", "DNS", "Zero-trust"],
      icon: "🌐",
      type: "network",
      color: styles.colors.electric[500],
      link: "#",
      demoLink: "#"
    },
    {
      title: "Virtualisation d'un datacenter avec Proxmox",
      role: "Membre d'equipe",
      date: "2022-2023",
      description: "Migration d'un datacenter physique vers une infrastructure virtualisée avec Proxmox VE. Configuration de 5 serveurs physiques en cluster, gestion des VM, sauvegardes automatisées et haute disponibilité.",
      technologies: ["Proxmox VE", "KVM", "LXC", "Ceph", "ZFS", "HA Cluster"],
      icon: "🏢",
      type: "network",
      color: styles.colors.electric[400],
      link: "#",
      demoLink: "#"
    },
    {
      title: "Déploiement d'un serveur de messagerie sécurisé",
      role: "Membre d'equipe",
      date: "2024",
      description: "Mise en place d'une solution de messagerie complète avec Postfix, Dovecot, Roundcube, et configuration complète du chiffrement TLS, SPF, DKIM, DMARC. Intégration avec un annuaire LDAP.",
      technologies: ["Postfix", "Dovecot", "Roundcube", "LDAP", "TLS/SSL", "DKIM", "DMARC"],
      icon: "📧",
      type: "network",
      color: styles.colors.gold,
      link: "#",
      demoLink: "#"
    },
    {
      title: "Supervision réseau avec Zabbix & Grafana",
      role: "Membre d'equipe",
      date: "2024",
      description: "Déploiement d'une solution complète de supervision réseau pour surveiller 200+ équipements. Configuration des alertes en temps réel, tableau de bord Grafana personnalisé, et monitoring des performances.",
      technologies: ["Zabbix", "Grafana", "SNMP", "NetFlow", "Prometheus", "AlertManager"],
      icon: "📊",
      type: "network",
      color: styles.colors.electric[500],
      link: "#",
      demoLink: "#"
    },

    // ========== FORMATIONS DONNÉES AUX ÉTUDIANTS ==========
    {
      title: "Formation complète sur le bureautique (Microsoft Office)",
      role: "Formateur certifié",
      date: "2022-2023",
      description: "Formation complète sur l'utilisation de Microsoft Office (Word, Excel, PowerPoint) pour améliorer la productivité et la qualité du travail.",
      technologies: ["Microsoft Word", "Microsoft Excel", "Microsoft PowerPoint"],
      icon: "🎯",
      type: "training",
      color: styles.colors.gold,
      students: 25,
      duration: "30h",
      link: "#",
      demoLink: "#"
    },


     {
      title: "Agents sous-traitants techniciens de cablages  Canal Box Kinshasa",
      role: "Agents sous-traitants techniciens de cablages  Canal Box Kinshasa",
      date: "2022-2023",
      description: "Agents sous-traitants techniciens de cablages  Canal Box Kinshasa",
      technologies: ["Cablage", "Installation", "Maintenance"],
      icon: "🎯",
      type: "training",
      color: styles.colors.gold,
      students: 25,
      duration: "30h",
      link: "#",
      demoLink: "#"
    },


 
  ];

  // Statistiques
  const stats = [
    { number: "7+", label: "Projets réalisés" },
    { number: "5", label: "Technologies maîtrisées" },
    { number: "100%", label: "Satisfaction client" },
    { number: "4", label: "Types de projets" }
  ];

  // Filtres
  const [activeFilter, setActiveFilter] = useState("all");
  const filters = [
    { id: "all", label: "Tous" },
    { id: "professional", label: "Professionnels" },
    { id: "academic", label: "Académiques" },
    { id: "personal", label: "Personnels" }
  ];

  const filteredProjects = activeFilter === "all"
    ? projects
    : projects.filter(p => p.type === activeFilter);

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
              <div className="section-tag" style={{ justifyContent: 'center' }}>Mes réalisations</div>
              <h1 className="section-title">Projets<br />majeurs</h1>
              <div className="divider" />
              <p className="section-sub" style={{ margin: '0 auto' }}>
                Découvrez mes projets les plus significatifs, allant du développement web à la gestion de projet,
                en passant par des solutions innovantes pour divers secteurs.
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

      {/* FILTRES */}
      <section>
        <div className="container">
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {filters.map((filter) => (
              <motion.button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeFilter === filter.id
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                  : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/10'
                  }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {filter.label}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* GRILLE DES PROJETS - 3 PAR LIGNE */}
      <section>
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="project-card"
              >
                <div className="project-icon" style={{ background: `${project.color}20`, color: project.color }}>
                  <span style={{ fontSize: '1.8rem' }}>{project.icon}</span>
                </div>

                <div className="project-role">{project.role}</div>
                <h3 className="project-title">{project.title}</h3>

                <div className="flex items-center gap-2 text-gray-500 text-xs mb-2">
                  <Calendar size={12} />
                  <span>{project.date}</span>
                </div>

                <p className="project-desc">{project.description}</p>

                <div className="project-tech">
                  {project.technologies.map((tech, techIdx) => (
                    <span key={techIdx} className="tech-tag">{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      <ExternalLink size={14} /> Voir le projet
                    </a>
                  )}
                  {project.demoLink && (
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      <Link size={14} /> Démo
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGIES MAÎTRISÉES */}
      <section className="section-alt">
        <div className="container">
          <SectionHeader
            badge="Stack technique"
            title="Technologies maîtrisées"
            subtitle="Les outils et technologies que j'utilise au quotidien"
          />

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { icon: "⚛️", label: "React", color: styles.colors.electric[500] },
              { icon: "🟢", label: "Node.js", color: styles.colors.electric[400] },
              { icon: "🍃", label: "MongoDB", color: styles.colors.gold },
              { icon: "⚡", label: "Express", color: styles.colors.electric[500] },
              { icon: "🎨", label: "Tailwind", color: styles.colors.electric[400] },
              { icon: "📝", label: "JavaScript", color: styles.colors.gold },
              { icon: "🌐", label: "HTML/CSS", color: styles.colors.electric[500] },
              { icon: "🐘", label: "PHP", color: styles.colors.electric[400] },
              { icon: "🗄️", label: "MySQL", color: styles.colors.gold },
              { icon: "🐍", label: "Python", color: styles.colors.electric[500] },
              { icon: "📱", label: "Responsive", color: styles.colors.electric[400] },
              { icon: "🔧", label: "Git", color: styles.colors.gold },
            ].map((tech, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="flex flex-col items-center gap-2 p-4 rounded-lg text-center"
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: `1px solid ${tech.color}20`,
                }}
                whileHover={{ scale: 1.05, borderColor: tech.color }}
              >
                <span style={{ fontSize: '1.8rem' }}>{tech.icon}</span>
                <span style={{ fontSize: '0.7rem', fontWeight: 500, color: tech.color }}>{tech.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJET EN VEDETTE */}
      <section>
        <div className="container">
          <div className="relative overflow-hidden rounded-2xl p-8"
            style={{
              background: 'linear-gradient(135deg, rgba(37,99,235,0.1), rgba(226,167,51,0.05))',
              border: '1px solid rgba(59,130,246,0.3)',
            }}
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex-1 text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-blue-600 to-blue-700 text-white text-xs font-semibold mb-4">
                  <Trophy size={14} /> Projet vedette
                </div>
                <h2 className="text-2xl font-bold font-syne mb-2">Plateforme logistique – Expédition de colis</h2>
                <p className="text-gray-400 mb-4">
                  Plateforme complète de gestion logistique avec suivi en temps réel, calcul des tarifs, génération d'étiquettes et tableau de bord administrateur.
                </p>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  {["React", "Node.js", "MongoDB", "Socket.io", "Leaflet"].map((tag, idx) => (
                    <span key={idx} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-blue-400">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="w-32 h-32 rounded-full flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #3b82f6, #e2a733)',
                  boxShadow: '0 0 40px rgba(59,130,246,0.3)'
                }}
              >
                <span style={{ fontSize: '3rem' }}>📦</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* APPEL À L'ACTION */}
      <section className="section-alt">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold font-syne mb-3">Vous avez un projet en tête ?</h2>
            <p className="text-gray-400 mb-6 max-w-xl mx-auto">
              Je suis disponible pour discuter de vos idées et vous accompagner dans leur réalisation.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold hover:shadow-lg transition-all hover:scale-105"
            >
              Me contacter <ChevronRight size={18} />
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}