import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  User,
  MessageSquare,
  Globe,
  CheckCircle,
  AlertCircle,
  Briefcase,
  Star,
} from 'lucide-react';

/* ─────────────────────────────────────────
   DESIGN TOKENS
───────────────────────────────────────── */
const C = {
  navy950: '#172554',
  navy900: '#1e3a8a',
  electric: '#3b82f6',
  electricL: '#60a5fa',
  electricD: '#2563eb',
  gold: '#e2a733',
  gray400: '#94a3b8',
  gray500: '#64748b',
  white: '#ffffff',
};

/* ─────────────────────────────────────────
   ANIMATION VARIANTS
───────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0.1, 0.25, 1] } },
};
const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
};
const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
};
const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.09 } },
};
const viewport = { once: true, margin: '-50px' };

/* ─────────────────────────────────────────
   SHARED STYLE OBJECTS
───────────────────────────────────────── */
const card = {
  background: 'rgba(255,255,255,0.02)',
  border: `1px solid rgba(59,130,246,0.2)`,
  borderRadius: '1.25rem',
  padding: '1.5rem',
  position: 'relative',
  overflow: 'hidden',
  height: '100%',
  boxSizing: 'border-box',
};

const inputStyle = {
  width: '100%',
  padding: '0.85rem 1.1rem',
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(59,130,246,0.2)',
  borderRadius: '0.75rem',
  color: C.white,
  fontSize: '0.9rem',
  fontFamily: "'DM Sans', sans-serif",
  outline: 'none',
  boxSizing: 'border-box',
  transition: 'border-color 0.3s, background 0.3s',
};

/* ─────────────────────────────────────────
   SUB-COMPONENTS
───────────────────────────────────────── */

/** Decorative section label */
const SectionTag = ({ children }) => (
  <div style={{
    display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
    fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.15em',
    textTransform: 'uppercase', color: C.gold, marginBottom: '0.75rem',
    justifyContent: 'center',
  }}>
    <span style={{ width: 28, height: 1, background: C.gold, display: 'inline-block' }} />
    {children}
    <span style={{ width: 8, height: 8, borderRadius: '50%', background: C.gold, opacity: 0.5, display: 'inline-block' }} />
  </div>
);

/** Gradient section title */
const SectionTitle = ({ children, as: Tag = 'h2' }) => (
  <Tag style={{
    fontFamily: "'Syne', sans-serif",
    fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
    fontWeight: 800,
    letterSpacing: '-0.02em',
    background: `linear-gradient(135deg, #fff, ${C.electricL}, ${C.gold})`,
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
    lineHeight: 1.2,
    marginBottom: '1rem',
  }}>
    {children}
  </Tag>
);

/** Gold-blue divider bar */
const Divider = () => (
  <div style={{
    width: 60, height: 4,
    background: `linear-gradient(90deg, transparent, ${C.gold}, ${C.electric}, transparent)`,
    borderRadius: 99, margin: '1rem auto 1.5rem',
  }} />
);

/** Reusable animated section header */
const SectionHeader = ({ badge, title, subtitle }) => (
  <motion.div
    initial="hidden" whileInView="visible"
    viewport={viewport} variants={stagger}
    style={{ textAlign: 'center', marginBottom: '3rem' }}
  >
    {badge && <motion.div variants={fadeUp}><SectionTag>{badge}</SectionTag></motion.div>}
    <motion.div variants={fadeUp}><SectionTitle>{title}</SectionTitle></motion.div>
    <motion.div variants={fadeUp}><Divider /></motion.div>
    {subtitle && (
      <motion.p variants={fadeUp} style={{ fontSize: '0.95rem', color: C.gray400, maxWidth: '52ch', lineHeight: 1.7, margin: '0 auto' }}>
        {subtitle}
      </motion.p>
    )}
  </motion.div>
);

/** Floating ambient orb */
const Orb = ({ width, height, bg, top, bottom, left, right, delay }) => (
  <div style={{
    position: 'absolute', borderRadius: '50%',
    width, height, background: bg,
    top, bottom, left, right,
    filter: 'blur(80px)', pointerEvents: 'none',
    animation: `orbFloat 8s ease-in-out ${delay ?? '0s'} infinite`,
  }} />
);

/** Card header row with icon + title */
const CardHead = ({ icon: Icon, iconBg, iconColor, title, titleColor, size = 22 }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
    <div style={{
      width: 40, height: 40, borderRadius: 12,
      background: iconBg, color: iconColor,
      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
    }}>
      <Icon size={size} />
    </div>
    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: titleColor }}>{title}</h3>
  </div>
);

/** Single contact info row */
const InfoRow = ({ icon, bg, label, value, href }) => {
  const inner = (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
      <div style={{
        width: 46, height: 46, borderRadius: 13, background: bg,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0, fontSize: '1.15rem',
      }}>{icon}</div>
      <div>
        <div style={{ fontSize: '0.7rem', color: C.gray500, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</div>
        <div style={{ fontSize: '0.92rem', fontWeight: 500, color: C.white }}>{value}</div>
      </div>
    </div>
  );
  const sharedStyle = {
    padding: '0.85rem 1rem',
    background: 'rgba(255,255,255,0.02)',
    border: '1px solid rgba(59,130,246,0.15)',
    borderRadius: '1rem',
    transition: 'all 0.3s',
    textDecoration: 'none',
    display: 'block',
  };
  return href
    ? <a href={href} style={sharedStyle}>{inner}</a>
    : <div style={sharedStyle}>{inner}</div>;
};

/** Controlled text input with focus highlight */
const FormInput = ({ id, type = 'text', placeholder, value, onChange }) => {
  const [focused, setFocused] = useState(false);
  return (
    <input
      id={id} type={type} placeholder={placeholder}
      value={value} onChange={onChange}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        ...inputStyle,
        borderColor: focused ? C.gold : 'rgba(59,130,246,0.2)',
        background: focused ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.05)',
      }}
    />
  );
};

/** Controlled textarea */
const FormTextarea = ({ id, placeholder, value, onChange }) => {
  const [focused, setFocused] = useState(false);
  return (
    <textarea
      id={id} placeholder={placeholder}
      value={value} onChange={onChange}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        ...inputStyle,
        resize: 'vertical', minHeight: 120,
        borderColor: focused ? C.gold : 'rgba(59,130,246,0.2)',
        background: focused ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.05)',
      }}
    />
  );
};

/** Feature card (icon + title + description) */
const FeatureCard = ({ icon: Icon, iconBg, iconColor, title, desc, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={viewport} transition={{ delay }}
    style={{ ...card, textAlign: 'center' }}
  >
    <div style={{
      width: 60, height: 60, borderRadius: 16, background: iconBg,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      margin: '0 auto 1rem',
    }}>
      <Icon size={28} style={{ color: iconColor }} />
    </div>
    <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: C.white, marginBottom: '0.4rem' }}>{title}</h3>
    <p style={{ fontSize: '0.83rem', color: C.gray400, lineHeight: 1.6 }}>{desc}</p>
  </motion.div>
);

/** FAQ card */
const FaqCard = ({ question, answer, direction = 'left' }) => (
  <motion.div
    initial={{ opacity: 0, x: direction === 'left' ? -30 : 30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={viewport}
    style={card}
  >
    <h4 style={{ fontWeight: 700, color: C.white, marginBottom: '0.5rem', fontSize: '0.95rem' }}>{question}</h4>
    <p style={{ fontSize: '0.83rem', color: C.gray400, lineHeight: 1.65 }}>{answer}</p>
  </motion.div>
);

/* ─────────────────────────────────────────
   GLOBAL KEYFRAME INJECTION
───────────────────────────────────────── */
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'DM Sans', sans-serif; background: ${C.navy950}; color: #e2e8f0; overflow-x: hidden; }
    @keyframes orbFloat {
      0%, 100% { transform: translate(0, 0); }
      33%       { transform: translate(30px, -20px); }
      66%       { transform: translate(-20px, 15px); }
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    a { color: inherit; }
    ::placeholder { color: ${C.gray500}; }
  `}</style>
);

/* ─────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────── */
export default function ContactPage() {
  const [fields, setFields] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null); // null | 'sending' | 'success' | 'error'

  const set = (key) => (e) => setFields((f) => ({ ...f, [key]: e.target.value }));

  const handleSend = () => {
    if (!fields.name || !fields.email || !fields.subject || !fields.message) {
      setStatus('error');
      return;
    }
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(fields.email)) {
      setStatus('error-email');
      return;
    }
    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      setFields({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus(null), 5000);
    }, 1500);
  };

  const contactInfo = [
    { icon: '📧', label: 'Email',         value: 'oseedoro@gmail.com',              href: 'mailto:oseedoro@gmail.com', bg: `rgba(59,130,246,0.15)` },
    { icon: '📱', label: 'Téléphone',     value: '+216 55 116 324',                  href: 'tel:+21655116324',          bg: `rgba(96,165,250,0.15)` },
    { icon: '📍', label: 'Adresse',       value: 'Tunis, Tunisie / Kinshasa, RDC',   href: null,                        bg: `rgba(226,167,51,0.15)` },
    { icon: '⏰', label: 'Disponibilité', value: 'Lundi – Vendredi, 9h – 18h',       href: null,                        bg: `rgba(59,130,246,0.15)` },
  ];

  const socials = [
    { icon: '💼', label: 'LinkedIn',  url: 'https://linkedin.com/in/meya-dorodoro' },
    { icon: '🐙', label: 'GitHub',    url: 'https://github.com/meyadorodoro'       },
    { icon: '🐦', label: 'Twitter',   url: 'https://twitter.com/meyadorodoro'      },
    { icon: '🌐', label: 'Portfolio', url: 'https://meyadorodoro.com'              },
  ];

  const faqs = [
    { q: 'Quels sont vos tarifs ?',                  a: 'Les tarifs varient selon la complexité du projet. Je propose un devis gratuit et sans engagement après analyse de vos besoins.',         dir: 'left'  },
    { q: 'Quels types de projets acceptez-vous ?',   a: 'Développement web (MERN), sites vitrine, applications sur mesure, maintenance IT, réseaux, formation.',                                   dir: 'right' },
    { q: 'Quels sont vos délais de livraison ?',     a: 'Un site vitrine peut être livré en 1–2 semaines, une application complexe en 4–8 semaines selon la taille du projet.',                   dir: 'left'  },
    { q: 'Proposez-vous un suivi après livraison ?', a: 'Oui, je propose un support et une maintenance après livraison pour garantir le bon fonctionnement de vos solutions.',                     dir: 'right' },
  ];

  const features = [
    { icon: Clock,    bg: `rgba(59,130,246,0.12)`,  color: C.electric,  title: 'Réponse rapide',    desc: "Je m'engage à répondre à vos messages sous 24h ouvrables.",           delay: 0    },
    { icon: Briefcase,bg: `rgba(226,167,51,0.12)`,  color: C.gold,      title: 'Freelance & CDI',   desc: 'Disponible pour des missions freelance ou un poste en CDI.',           delay: 0.1  },
    { icon: Globe,    bg: `rgba(96,165,250,0.12)`,  color: C.electricL, title: 'Remote & Sur site', desc: 'Je travaille à distance ou sur site à Tunis et Kinshasa.',             delay: 0.2  },
  ];

  /* ── alert message ── */
  const AlertBox = () => {
    if (!status || status === 'sending') return null;
    const isSuccess = status === 'success';
    const msg = isSuccess
      ? 'Message envoyé avec succès ! Je vous répondrai dans les plus brefs délais.'
      : status === 'error-email'
        ? 'Adresse email invalide.'
        : 'Veuillez remplir tous les champs.';
    return (
      <motion.div
        initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}
        style={{
          display: 'flex', alignItems: 'center', gap: '0.6rem',
          padding: '0.85rem 1rem', borderRadius: '0.75rem',
          marginBottom: '1.25rem',
          background: isSuccess ? 'rgba(34,197,94,0.08)' : 'rgba(239,68,68,0.08)',
          border: isSuccess ? '1px solid rgba(34,197,94,0.25)' : '1px solid rgba(239,68,68,0.25)',
          color: isSuccess ? '#4ade80' : '#f87171',
          fontSize: '0.88rem',
        }}
      >
        {isSuccess ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
        {msg}
      </motion.div>
    );
  };

  const isSending = status === 'sending';

  /* ── layout helpers ── */
  const container = { maxWidth: 1280, margin: '0 auto', padding: '0 2rem' };
  const section   = { padding: '4.5rem 0', position: 'relative' };
  const sectionAlt = { ...section, background: 'linear-gradient(180deg, transparent 0%, rgba(59,130,246,0.03) 50%, transparent 100%)' };
  const grid2  = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' };
  const grid3  = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' };
  const grid2FAQ = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', maxWidth: 860, margin: '0 auto' };

  return (
    <>
      <GlobalStyles />

      {/* ── HERO ── */}
      <section style={{ minHeight: '40vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
        {/* backgrounds */}
        <div style={{
          position: 'absolute', inset: 0,
          background: `radial-gradient(ellipse 80% 60% at 60% 40%, rgba(59,130,246,0.08) 0%, transparent 60%),
                       radial-gradient(ellipse 60% 80% at 10% 80%, rgba(226,167,51,0.06) 0%, transparent 55%),
                       linear-gradient(135deg, ${C.navy950} 0%, #0f172a 50%, #0a0f1c 100%)`,
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(59,130,246,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.05) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 80%)',
        }} />
        <Orb width={400} height={400} bg="rgba(37,99,235,0.08)" top="10%" right="5%" />
        <Orb width={300} height={300} bg="rgba(29,78,216,0.07)" bottom="15%" left="3%" delay="3s" />

        {/* content */}
        <div style={{ ...container, position: 'relative', zIndex: 2 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            style={{ textAlign: 'center' }}
          >
            <SectionTag>Entrons en contact</SectionTag>
            <SectionTitle as="h1">Contactez-moi</SectionTitle>
            <Divider />
            <p style={{ fontSize: '0.95rem', color: C.gray400, maxWidth: '52ch', lineHeight: 1.7, margin: '0 auto' }}>
              Vous avez un projet en tête ? Une question ? N'hésitez pas à me contacter,
              je vous répondrai dans les plus brefs délais.
            </p>
          </motion.div>
        </div>

        {/* wave */}
        <div style={{ position: 'absolute', bottom: -1, left: 0, right: 0 }}>
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" style={{ width: '100%', height: 50, display: 'block' }}>
            <path d={`M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z`} fill={C.navy950} />
          </svg>
        </div>
      </section>

      {/* ── FORM + INFO ── */}
      <section style={section}>
        <div style={container}>
          <div style={grid2}>

            {/* ── LEFT: form ── */}
            <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={fadeLeft}>
              <div style={card}>
                <CardHead icon={MessageSquare} iconBg={`rgba(226,167,51,0.15)`} iconColor={C.gold} title="Envoyez-moi un message" titleColor={C.gold} />
                <AlertBox />

                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', fontSize: '0.82rem', color: C.gray400, marginBottom: '0.35rem', fontWeight: 500 }}>Nom complet</label>
                  <FormInput id="name" placeholder="Meya Osee" value={fields.name} onChange={set('name')} />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', fontSize: '0.82rem', color: C.gray400, marginBottom: '0.35rem', fontWeight: 500 }}>Email</label>
                  <FormInput id="email" type="email" placeholder="meya.osee@email.com" value={fields.email} onChange={set('email')} />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', fontSize: '0.82rem', color: C.gray400, marginBottom: '0.35rem', fontWeight: 500 }}>Objet</label>
                  <FormInput id="subject" placeholder="Demande de devis / Collaboration / Question" value={fields.subject} onChange={set('subject')} />
                </div>
                <div style={{ marginBottom: '1.25rem' }}>
                  <label style={{ display: 'block', fontSize: '0.82rem', color: C.gray400, marginBottom: '0.35rem', fontWeight: 500 }}>Message</label>
                  <FormTextarea id="message" placeholder="Décrivez votre projet ou votre demande…" value={fields.message} onChange={set('message')} />
                </div>

                <button
                  onClick={handleSend}
                  disabled={isSending}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem',
                    width: '100%', padding: '0.9rem 2rem',
                    background: isSending ? 'rgba(59,130,246,0.5)' : `linear-gradient(135deg, ${C.electric}, ${C.electricD})`,
                    border: 'none', borderRadius: '0.75rem',
                    color: C.white, fontWeight: 600, fontSize: '0.9rem',
                    cursor: isSending ? 'not-allowed' : 'pointer',
                    transition: 'all 0.3s',
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  {isSending
                    ? <div style={{ width: 18, height: 18, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
                    : <><Send size={18} /> Envoyer le message</>
                  }
                </button>
              </div>
            </motion.div>

            {/* ── RIGHT: info cards ── */}
            <motion.div
              initial="hidden" whileInView="visible" viewport={viewport} variants={fadeRight}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
            >
              {/* Coordonnées */}
              <div style={card}>
                <CardHead icon={User} iconBg={`rgba(96,165,250,0.15)`} iconColor={C.electricL} title="Mes coordonnées" titleColor={C.electricL} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {contactInfo.map((info, i) => (
                    <InfoRow key={i} icon={info.icon} bg={info.bg} label={info.label} value={info.value} href={info.href} />
                  ))}
                </div>
              </div>

              {/* Réseaux */}
              <div style={card}>
                <CardHead icon={Globe} iconBg={`rgba(226,167,51,0.15)`} iconColor={C.gold} title="Suivez-moi" titleColor={C.gold} />
                <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                  {socials.map((s, i) => (
                    <a key={i} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                      style={{
                        width: 44, height: 44, borderRadius: 12, fontSize: '1.1rem',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(59,130,246,0.2)',
                        transition: 'all 0.3s', textDecoration: 'none',
                      }}
                    >{s.icon}</a>
                  ))}
                </div>
              </div>

              {/* Map */}
              <div style={card}>
                <CardHead icon={MapPin} iconBg={`rgba(59,130,246,0.15)`} iconColor={C.electric} title="Localisation" titleColor={C.electric} />
                <div style={{ borderRadius: '1rem', overflow: 'hidden', border: '1px solid rgba(59,130,246,0.2)', height: 270 }}>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127061.43848624192!2d10.095256!3d36.806495!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd337f5e7ef543%3A0x671c6c4f2b83ddf0!2sTunis%2C%20Tunisie!5e0!3m2!1sfr!2sfr!4v1700000000000!5m2!1sfr!2sfr"
                    width="100%" height="100%" style={{ border: 0, display: 'block' }}
                    allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                    title="Localisation Tunis"
                  />
                </div>
                <p style={{ fontSize: '0.72rem', color: C.gray500, marginTop: '0.5rem', textAlign: 'center' }}>
                  36.8065° N, 10.1815° E – Tunis, Tunisie
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section style={sectionAlt}>
        <div style={container}>
          <div style={grid3}>
            {features.map((f, i) => <FeatureCard key={i} {...f} />)}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={section}>
        <div style={container}>
          <SectionHeader badge="Questions fréquentes" title="Foire aux questions" subtitle="Réponses aux questions les plus courantes" />
          <div style={grid2FAQ}>
            {faqs.map((f, i) => <FaqCard key={i} question={f.q} answer={f.a} direction={f.dir} />)}
          </div>
        </div>
      </section>

      {/* ── CTA BOTTOM ── */}
      <section style={sectionAlt}>
        <div style={{ ...container, textAlign: 'center' }}>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewport}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.4rem 1rem', borderRadius: 99,
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
              marginBottom: '1.25rem', fontSize: '0.75rem', color: C.gray400,
            }}>
              <Star size={14} style={{ color: C.gold }} />
              Prêt à collaborer
            </div>
            <h2 style={{
              fontFamily: "'Syne', sans-serif", fontSize: 'clamp(1.4rem,2.5vw,2rem)',
              fontWeight: 700, color: C.white, marginBottom: '0.75rem',
            }}>Discutons de votre projet</h2>
            <p style={{ color: C.gray400, marginBottom: '1.75rem', maxWidth: '48ch', margin: '0 auto 1.75rem' }}>
              Une idée, un besoin ? Contactez-moi dès maintenant pour un devis gratuit et sans engagement.
            </p>
            <a
              href="mailto:oseedoro@gmail.com"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.85rem 1.75rem', borderRadius: '0.75rem',
                background: `linear-gradient(135deg, ${C.electricD}, #1d4ed8)`,
                color: C.white, fontWeight: 600, fontSize: '0.9rem',
                textDecoration: 'none', transition: 'all 0.3s',
              }}
            >
              <Mail size={18} /> oseedoro@gmail.com
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}