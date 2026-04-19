// import { motion, useInView } from 'framer-motion';
// import { Link } from 'react-router-dom';
// import { useRef, useEffect, useState } from 'react';
// import {
//   ArrowRight,
//   Code,
//   GraduationCap,
//   Users,
//   Clock,
//   Award,
//   Star,
//   Quote,
//   Camera,
//   Wifi,
//   Wrench,
//   Phone,
//   ChevronRight,
//   Sparkles,
//   Rocket,
//   BarChart3,
//   Mail,
//   MapPin,
//   Briefcase,
//   FolderGit2,
//   Globe
// } from 'lucide-react';

// const globalStyles = `
//   @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');
//   * { margin: 0; padding: 0; box-sizing: border-box; }
//   body { font-family: 'DM Sans', sans-serif; background: #0f172a; color: #e2e8f0; overflow-x: hidden; }
//   .container { max-width: 1280px; margin: 0 auto; padding: 0 2rem; }
//   .section-badge {
//     display: inline-flex; align-items: center; gap: 0.5rem; font-size: 0.7rem; font-weight: 600;
//     letter-spacing: 0.15em; text-transform: uppercase; padding: 0.5rem 1.2rem; border-radius: 99px;
//     background: rgba(37, 99, 235, 0.15); color: #60a5fa; border: 1px solid rgba(37, 99, 235, 0.3);
//     font-family: 'Syne', sans-serif;
//   }
//   .section-title {
//     font-size: clamp(2rem, 4vw, 3rem); font-weight: 800; line-height: 1.2; letter-spacing: -0.02em;
//     font-family: 'Syne', sans-serif; background: linear-gradient(135deg, #60a5fa, #2563eb, #818cf8);
//     -webkit-background-clip: text; background-clip: text; color: transparent;
//   }
//   .section-subtitle { font-size: 1.1rem; color: #9ca3af; max-width: 48ch; margin: 0 auto; line-height: 1.6; }
//   .divider { width: 60px; height: 4px; background: linear-gradient(90deg, transparent, #3b82f6, transparent); border-radius: 99px; margin: 1rem auto 1.5rem; }
//   .btn-primary {
//     display: inline-flex; align-items: center; gap: 0.6rem; background: linear-gradient(135deg, #3b82f6, #1d4ed8);
//     color: white; font-size: 0.9rem; font-weight: 600; padding: 0.9rem 2rem; border-radius: 12px;
//     transition: all 0.3s ease; cursor: pointer; border: none; font-family: 'Syne', sans-serif;
//   }
//   .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(37,99,235,0.4); }
//   .btn-outline {
//     display: inline-flex; align-items: center; gap: 0.6rem; background: transparent; color: #d1d5db;
//     font-size: 0.9rem; font-weight: 600; padding: 0.85rem 2rem; border-radius: 12px;
//     border: 1px solid rgba(37,99,235,0.5); transition: all 0.3s ease; cursor: pointer;
//     font-family: 'Syne', sans-serif;
//   }
//   .btn-outline:hover { border-color: #3b82f6; background: rgba(37,99,235,0.1); color: white; }
//   .btn-accent {
//     display: inline-flex; align-items: center; gap: 0.6rem; background: linear-gradient(135deg, #e2a733, #f59e0b);
//     color: white; font-size: 0.9rem; font-weight: 700; padding: 0.9rem 2rem; border-radius: 12px;
//     transition: all 0.3s ease; cursor: pointer; border: none; font-family: 'Syne', sans-serif;
//   }
//   .btn-accent:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(245,158,11,0.4); }
//   .card-hover {
//     transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
//     background: rgba(255,255,255,0.02);
//     border: 1px solid rgba(255,255,255,0.06);
//     border-radius: 1.5rem;
//   }
//   .card-hover:hover {
//     transform: translateY(-6px);
//     box-shadow: 0 20px 60px rgba(37,99,235,0.2);
//     border-color: rgba(37,99,235,0.5);
//   }
//   @keyframes float { 0%,100%{transform:translateY(0px)} 50%{transform:translateY(-20px)} }
//   .animate-float { animation: float 6s ease-in-out infinite; }
// `;

// const fadeUp = {
//   hidden: { opacity: 0, y: 40 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } },
// };
// const staggerContainer = {
//   hidden: { opacity: 0 },
//   visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
// };

// const SectionHeader = ({ badge, title, subtitle }) => (
//   <motion.div variants={staggerContainer} style={{ textAlign: 'center', marginBottom: '3rem' }}>
//     {badge && <motion.div variants={fadeUp}><span className="section-badge">{badge}</span></motion.div>}
//     <motion.h2 variants={fadeUp} className="section-title">{title}</motion.h2>
//     <motion.div variants={fadeUp} className="divider" />
//     {subtitle && <motion.p variants={fadeUp} className="section-subtitle">{subtitle}</motion.p>}
//   </motion.div>
// );

// const Counter = ({ end, suffix, duration = 2.5 }) => {
//   const [count, setCount] = useState(0);
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: true, margin: '-60px' });
//   useEffect(() => {
//     if (!isInView) return;
//     let start = 0;
//     const inc = end / (duration * 60);
//     const timer = setInterval(() => {
//       start += inc;
//       if (start >= end) { setCount(end); clearInterval(timer); }
//       else setCount(Math.floor(start));
//     }, 16);
//     return () => clearInterval(timer);
//   }, [isInView, end, duration]);
//   return <span ref={ref}>{count}{suffix}</span>;
// };

// // DONNÉES
// const aboutText = `Je suis un technicien polyvalent et passionné, alliant une solide formation en maintenance informatique, réseaux et télécommunications (Licencié en Télécommunication, ISC Kikwit) à une expérience terrain riche et variée. Actuellement en spécialisation en Gestion informatique à l'ISAT/Tunis, je maîtrise aussi bien l'administration des systèmes Windows, la bureautique avancée que le développement web et mobile (MERN full stack). Mes compétences couvrent également la vidéosurveillance Hikvision, la gestion de bases de données, la programmation (VB, C, C++), ainsi que le management de projet.`;

// const skills = [
//   { icon: Code, title: 'Développement Full Stack', desc: 'MERN (MongoDB, Express, React, Node.js), HTML/CSS/JS, API REST', color: '#3b82f6' },
//   { icon: Wifi, title: 'Réseaux & Télécoms', desc: 'Conception, animation, gestion de réseaux informatiques, fibre optique', color: '#60a5fa' },
//   { icon: Wrench, title: 'Maintenance & Support', desc: 'Matériels informatiques, logiciels, antivirus, suppression malveillants', color: '#e2a733' },
//   { icon: Camera, title: 'Sécurité & Vidéosurveillance', desc: 'Installation et configuration de caméras Hikvision, systèmes de surveillance', color: '#3b82f6' },
//   { icon: BarChart3, title: 'Data & Analytics', desc: 'Gestion de bases de données, analyse de données, reporting', color: '#60a5fa' },
//   { icon: GraduationCap, title: 'Pédagogie & Formation', desc: 'Formation bureautique, transfert de compétences, accompagnement', color: '#e2a733' },
// ];

// const experiences = [
//   { icon: Briefcase, title: "Chef de projet digital & UI/UX", company: "OMDEVE Services", date: "2024 - aujourd'hui", desc: "Conception et architecture complète d'un site web de 30+ pages (front-office, espace client, back-office admin) pour une entreprise de services numériques et énergétiques.", color: "#3b82f6" },
//   { icon: Briefcase, title: "Supervision numérique - Projet écologique", company: "UK-CENA (Kinshasa)", date: "2023", desc: "Supervision numérique de la réalisation d'un projet de travaux de construction écologique sur le site de N'sele.", color: "#60a5fa" },
//   { icon: Briefcase, title: "Secrétaire général / IT Manager", company: "CEMAV (RDC)", date: "2021-2023", desc: "Gestion administrative, coordination IT, maintenance du parc informatique, supervision des activités.", color: "#e2a733" },
//   { icon: Briefcase, title: "Agent sous-traitant", company: "Vodacom & TMB Kikwit", date: "2019-2021", desc: "Support technique, gestion de bases de données clients, résolution d'incidents.", color: "#3b82f6" },
//   { icon: Briefcase, title: "Formateur en cybercafé & Opérateur", company: "GLODANET, D-MEY, LAKER, EXODE", date: "2018-2020", desc: "Formation bureautique, maintenance, assistance utilisateurs, saisie bureautique.", color: "#60a5fa" },
// ];

// const formations = [
//   { degree: "Spécialisation en Gestion informatique", school: "ISAT Tunis", year: "2024-2025 (en cours)", icon: GraduationCap, color: "#3b82f6" },
//   { degree: "Licence en Télécommunication", school: "ISC Kikwit", year: "2022-2024", icon: GraduationCap, color: "#60a5fa" },
//   { degree: "Graduat en Technique de Maintenance et Réseaux", school: "ISC Kikwit", year: "2019-2022", icon: GraduationCap, color: "#e2a733" },
//   { degree: "Baccalauréat en Commerciale Informatique", school: "ITC Ndungi / Kikwit", year: "2012-2018", icon: GraduationCap, color: "#3b82f6" },
//   { degree: "Développement web MERN", school: "Tré Alfa Formation Tunis / Mbe Nova", year: "2024", icon: GraduationCap, color: "#60a5fa" },
//   { degree: "Incubation entrepreneuriale", school: "ICV 27e / CON VALORES (Espagne)", year: "2023", icon: GraduationCap, color: "#e2a733" },
// ];

// const projects = [
//   { icon: FolderGit2, name: "Système de Gestion Universitaire", tech: "MERN, Tailwind", desc: "Concepteur & Analyste fonctionnel – Travail de fin d'étude. Gestion des étudiants, notes, emplois du temps.", color: "#3b82f6" },
//   { icon: Globe, name: "Application Guide Touristique RDC", tech: "React, Node, MongoDB", desc: "Développeur full-stack MERN – Destinations, itinéraires, hébergements, avis, back-office complet.", color: "#60a5fa" },
//   { icon: FolderGit2, name: "Site vente/location véhicules (1000+ voitures)", tech: "MERN, Dashboard", desc: "Catalogue, réservations, garage intégré, back-office professionnel pour une entreprise de transport.", color: "#e2a733" },
//   { icon: Globe, name: "Site corporate OMDEVE", tech: "React, UI/UX", desc: "Architecture complète 30+ pages, espace client, gestion de devis, back-office admin.", color: "#3b82f6" },
// ];

// const stats = [
//   { icon: Users, value: 30, label: 'Clients accompagnés', suffix: '+' },
//   { icon: Code, value: 25, label: 'Projets réalisés', suffix: '+' },
//   { icon: Clock, value: 7, label: "Années d'expérience", suffix: '+' },
//   { icon: Award, value: 8, label: 'Certifications', suffix: '' },
// ];

// const testimonials = [
//   { name: 'Jean K.', position: 'CEO, TechCorp RDC', content: "Meya a transformé notre infrastructure IT. Professionnalisme et réactivité exceptionnels.", rating: 5, avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
//   { name: 'Sarah M.', position: 'Directrice, Energy Solutions', content: "Le site web développé par Meya est à la fois performant et élégant. Un vrai partenaire technique.", rating: 5, avatar: 'https://randomuser.me/api/portraits/women/68.jpg' },
//   { name: 'Marc L.', position: 'CTO, Digital Africa', content: "Son expertise MERN et sa capacité à gérer des projets complexes nous ont sauvé des mois de développement.", rating: 5, avatar: 'https://randomuser.me/api/portraits/men/45.jpg' },
// ];

// const HomePage = () => {
//   return (
//     <>
//       <style>{globalStyles}</style>

//       {/* HERO SECTION (inchangé) */}
//       <section className="relative bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white overflow-hidden pt-20 pb-12">
//         <div className="absolute inset-0 overflow-hidden">
//           <div className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110 animate-float" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1600&q=80')`, opacity: 0.2 }} />
//           <div className="absolute inset-0 bg-black/65"></div>
//         </div>
//         <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `linear-gradient(rgba(59,130,246,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.08) 1px, transparent 1px)`, backgroundSize: '60px 60px' }} />
//         <div className="absolute w-80 h-80 bg-blue-600/20 top-10 -left-20 rounded-full filter blur-[80px] animate-float" />
//         <div className="absolute w-64 h-64 bg-indigo-700/15 bottom-20 right-10 rounded-full filter blur-[80px] animate-float" style={{ animationDelay: '2s' }} />
//         <div className="container mx-auto px-4 relative z-10 py-8">
//           <div className="max-w-3xl mx-auto text-center">
//             <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="inline-flex items-center gap-2 mt-6 sm:mt-8 mb-4 px-3 py-1.5 rounded-full bg-blue-500/20 border border-blue-500/30">
//               <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse shrink-0" />
//               <span className="text-blue-300 font-semibold text-[10px] sm:text-xs tracking-wide font-syne">Meya Dorodoro – Full Stack & IT Engineer</span>
//             </motion.div>
//             <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4 font-syne">
//               Meya <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-sky-400">Dorodoro</span>
//             </motion.h1>
//             <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="text-xl md:text-2xl font-medium text-gray-300 mb-4">
//               Ingénieur en informatique appliquée & Développeur Full Stack MERN
//             </motion.p>
//             <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.25 }} className="text-gray-400 text-base md:text-lg mb-6 max-w-2xl mx-auto">
//               Polyvalent : développement web, réseaux, maintenance, vidéosurveillance, gestion de projet et transformation digitale.
//             </motion.p>
//             <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }} className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-8">
//               <a href="#contact" className="btn-primary">Me contacter <ArrowRight size={18} /></a>
//               <a href="#projects" className="btn-outline">Voir mes projets <ArrowRight size={18} /></a>
//               <a href="#audit" className="px-4 py-2 rounded-xl font-semibold text-amber-400 border border-amber-500/30 hover:bg-amber-500/10 transition-all flex items-center gap-2 text-sm">Audit gratuit <Sparkles size={16} /></a>
//             </motion.div>
//             <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4 }} className="grid grid-cols-2 sm:grid-cols-4 gap-3">
//               {stats.map((s, i) => (
//                 <div key={i} className="group rounded-xl p-3 text-center transition-all duration-300 hover:scale-105" style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.08), rgba(30,64,175,0.03))', border: '1px solid rgba(37,99,235,0.2)' }}>
//                   <div className="text-xl mb-0.5 opacity-60 group-hover:opacity-100 transition-opacity"><s.icon size={20} className="inline" /></div>
//                   <div className="font-extrabold text-xl text-white mb-0.5 font-syne"><Counter end={s.value} suffix={s.suffix} /></div>
//                   <div className="text-gray-400 text-[11px]">{s.label}</div>
//                 </div>
//               ))}
//             </motion.div>
//           </div>
//         </div>
//         <div className="absolute bottom-0 left-0 right-0 z-10 text-white/10">
//           <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-8"><path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" fill="currentColor" /></svg>
//         </div>
//       </section>

//       {/* À PROPOS (carte verticale avec texte) */}
//       <section className="py-24 relative">
//         <div className="container">
//           <SectionHeader badge="Qui suis-je" title="À propos de moi" subtitle="Un profil technique et terrain au service de l'innovation" />
//           <div className="card-hover p-8 max-w-4xl mx-auto">
//             <p className="text-gray-300 leading-relaxed text-lg">{aboutText}</p>
//             <div className="flex flex-wrap gap-4 mt-6 justify-center">
//               <div className="flex items-center gap-2 text-gray-400"><Mail size={18} /> oseedoro@gmail.com</div>
//               <div className="flex items-center gap-2 text-gray-400"><Phone size={18} /> +216 55 116 324</div>
//               <div className="flex items-center gap-2 text-gray-400"><MapPin size={18} /> Kinshasa / RDC & Tunis</div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* COMPÉTENCES (vertical) */}
//       <section className="py-24 bg-white/5">
//         <div className="container">
//           <SectionHeader badge="Expertises" title="Compétences clés" subtitle="Un large éventail de compétences techniques et organisationnelles" />
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//             {skills.map((skill, idx) => (
//               <motion.div key={idx} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.08 }} className="card-hover p-6 text-center">
//                 <div className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ background: `${skill.color}20`, color: skill.color }}><skill.icon size={28} /></div>
//                 <h3 className="font-bold text-white text-xl mb-2">{skill.title}</h3>
//                 <p className="text-slate-400 text-sm leading-relaxed">{skill.desc}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* EXPÉRIENCES (vertical) */}
//       <section className="py-24">
//         <div className="container">
//           <SectionHeader badge="Parcours" title="Expériences professionnelles" subtitle="Un terrain riche en compétences techniques et managériales" />
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {experiences.map((exp, idx) => (
//               <motion.div key={idx} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="card-hover p-6 text-center">
//                 <div className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ background: `${exp.color}20`, color: exp.color }}><exp.icon size={28} /></div>
//                 <h3 className="font-bold text-white text-xl mb-1">{exp.title}</h3>
//                 <p className="text-amber-400 font-medium text-sm mb-2">{exp.company}</p>
//                 <p className="text-blue-400 text-xs mb-3">{exp.date}</p>
//                 <p className="text-gray-400 text-sm">{exp.desc}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* PROJETS (vertical) */}
//       <section id="projects" className="py-24 bg-white/5">
//         <div className="container">
//           <SectionHeader badge="Réalisations" title="Projets majeurs" subtitle="Des applications web et systèmes complexes livrés avec succès" />
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//             {projects.map((proj, idx) => (
//               <motion.div key={idx} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="card-hover p-6 text-center">
//                 <div className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ background: `${proj.color}20`, color: proj.color }}><proj.icon size={28} /></div>
//                 <h3 className="font-bold text-white text-xl mb-1">{proj.name}</h3>
//                 <p className="text-blue-400 text-sm mb-2">{proj.tech}</p>
//                 <p className="text-gray-400 text-sm">{proj.desc}</p>
//                 <div className="mt-3 flex gap-2 justify-center">
//                   <span className="text-xs bg-blue-500/20 px-2 py-1 rounded-full">Full-stack</span>
//                   <span className="text-xs bg-blue-500/20 px-2 py-1 rounded-full">MERN</span>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* FORMATIONS (vertical) */}
//       <section className="py-24">
//         <div className="container">
//           <SectionHeader badge="Formation" title="Parcours académique & Certifications" subtitle="Une base solide en télécoms, maintenance et gestion informatique" />
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {formations.map((f, idx) => (
//               <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.05 }} className="card-hover p-5 text-center">
//                 <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ background: `${f.color}20`, color: f.color }}><f.icon size={24} /></div>
//                 <h3 className="font-bold text-white">{f.degree}</h3>
//                 <p className="text-amber-400 text-sm">{f.school}</p>
//                 <p className="text-gray-500 text-xs">{f.year}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* TÉMOIGNAGES (verticaux) */}
//       <section className="py-24 bg-white/5">
//         <div className="container">
//           <SectionHeader badge="Recommandations" title="Ce que disent mes clients" subtitle="La satisfaction au cœur de mon engagement" />
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {testimonials.map((t, idx) => (
//               <motion.div key={idx} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="card-hover p-6 text-center">
//                 <Quote size={28} className="text-blue-400 opacity-50 mx-auto mb-4" />
//                 <p className="text-slate-300 text-sm italic mb-6">"{t.content}"</p>
//                 <div className="flex items-center justify-center gap-3">
//                   <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
//                   <div className="text-left">
//                     <p className="font-semibold text-white text-sm">{t.name}</p>
//                     <p className="text-slate-500 text-xs">{t.position}</p>
//                   </div>
//                   <div className="flex gap-0.5">
//                     {[...Array(t.rating)].map((_, i) => <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />)}
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA FINALE */}
//       <section className="py-24 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, rgba(23,37,84,0.95) 0%, rgba(15, 27, 66, 0.9) 100%)' }}>
//         <div className="container text-center relative z-10">
//           <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
//             <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-6 text-amber-300 text-sm font-semibold"><Rocket size={16} /> Prêt à collaborer</div>
//             <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Discutons de votre projet</h2>
//             <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">De la conception à la livraison, je vous accompagne dans votre transformation digitale.</p>
//             <div className="flex flex-wrap gap-4 justify-center">
//               <a href="#contact" className="btn-accent">Me contacter <ArrowRight size={18} /></a>
//               <a href="#projects" className="btn-outline" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}>Voir mes réalisations <ChevronRight size={18} /></a>
//             </div>
//           </motion.div>
//         </div>
//       </section>
//     </>
//   );
// };

// export default HomePage;


