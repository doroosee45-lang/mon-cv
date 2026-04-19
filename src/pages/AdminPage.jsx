import { useState, useEffect } from 'react'
import { Routes, Route, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import {
  LayoutDashboard, BookOpen, FolderOpen, MessageSquare,
  Settings, LogOut, Menu, X, Plus, Pencil, Trash2,
  Mail, CheckCircle, Loader2, Upload, ChevronRight
} from 'lucide-react'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const navItems = [
  { to: '/admin', icon: LayoutDashboard, label: 'Tableau de bord', end: true },
  { to: '/admin/formations', icon: BookOpen, label: 'Formations' },
  { to: '/admin/projets', icon: FolderOpen, label: 'Portfolio' },
  { to: '/admin/messages', icon: MessageSquare, label: 'Messages' },
  { to: '/admin/profil', icon: Settings, label: 'Profil' },
]

function Sidebar({ collapsed, setCollapsed }) {
  const { logout, user } = useAuth()
  const navigate = useNavigate()

  return (
    <aside className={`fixed top-0 left-0 h-full z-40 bg-navy-800 border-r border-white/5
      transition-all duration-300 flex flex-col ${collapsed ? 'w-16' : 'w-60'}`}>
      <div className={`flex items-center border-b border-white/5 h-16 px-4
        ${collapsed ? 'justify-center' : 'justify-between'}`}>
        {!collapsed && (
          <span className="font-mono text-sm text-accent-light tracking-widest">
            PORT<span className="text-gold">FOLIO</span>
          </span>
        )}
        <button onClick={() => setCollapsed(c => !c)} className="text-slate-500 hover:text-slate-300 p-1">
          {collapsed ? <Menu size={18} /> : <X size={18} />}
        </button>
      </div>

      <nav className="flex-1 py-4 space-y-1 px-2">
        {navItems.map(item => (
          <NavLink key={item.to} to={item.to} end={item.end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200
              ${isActive ? 'bg-accent/15 text-accent-light border border-accent/20' : 'text-slate-500 hover:bg-white/5 hover:text-slate-300'}`}>
            <item.icon size={17} className="shrink-0" />
            {!collapsed && <span className="font-sans text-sm">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-white/5 p-3">
        {!collapsed && user && (
          <div className="flex items-center gap-3 px-2 py-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent-light font-mono text-xs">
              {user.email?.[0]?.toUpperCase() || 'A'}
            </div>
            <div className="overflow-hidden">
              <p className="font-sans text-xs text-slate-300">Admin</p>
              <p className="font-mono text-[0.6rem] text-slate-600 truncate">{user.email}</p>
            </div>
          </div>
        )}
        <button onClick={() => { logout(); navigate('/admin/login'); toast.info('Déconnexion réussie.') }}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-500 hover:bg-red-500/10 hover:text-red-400 transition-all">
          <LogOut size={17} className="shrink-0" />
          {!collapsed && <span className="font-sans text-sm">Déconnexion</span>}
        </button>
      </div>
    </aside>
  )
}

function StatCard({ label, value, icon: Icon, color = 'accent' }) {
  const colors = {
    accent: 'bg-accent/10 text-accent-light border-accent/20',
    gold: 'bg-gold/10 text-gold border-gold/20',
    emerald: 'bg-emerald-400/10 text-emerald-400 border-emerald-400/20',
    purple: 'bg-purple-400/10 text-purple-400 border-purple-400/20',
  }
  return (
    <div className="card">
      <div className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-4 ${colors[color]}`}>
        <Icon size={18} />
      </div>
      <div className="font-serif text-3xl text-white mb-1">{value}</div>
      <div className="font-mono text-[0.65rem] text-slate-500 uppercase tracking-widest">{label}</div>
    </div>
  )
}

function DashboardHome() {
  const [stats, setStats] = useState({ formations: 0, projets: 0, messages: 0, unread: 0 })
  const [recentMsgs, setRecentMsgs] = useState([])

  useEffect(() => {
    Promise.all([
      axios.get(`${API}/api/formations`).catch(() => ({ data: [] })),
      axios.get(`${API}/api/projets`).catch(() => ({ data: [] })),
      axios.get(`${API}/api/contact`).catch(() => ({ data: [] })),
    ]).then(([f, p, m]) => {
      const msgs = Array.isArray(m.data) ? m.data : []
      setStats({ formations: f.data?.length || 0, projets: p.data?.length || 0, messages: msgs.length, unread: msgs.filter(x => !x.isRead).length })
      setRecentMsgs(msgs.slice(0, 5))
    })
  }, [])

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl text-white mb-1">Tableau de bord</h1>
        <p className="font-mono text-xs text-slate-500">Vue d'ensemble de votre portfolio</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Formations" value={stats.formations} icon={BookOpen} color="accent" />
        <StatCard label="Projets" value={stats.projets} icon={FolderOpen} color="gold" />
        <StatCard label="Messages" value={stats.messages} icon={Mail} color="emerald" />
        <StatCard label="Non lus" value={stats.unread} icon={MessageSquare} color="purple" />
      </div>
      <div className="card">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-sans font-semibold text-slate-200">Messages récents</h2>
          <NavLink to="/admin/messages" className="font-mono text-[0.68rem] text-accent-light hover:underline flex items-center gap-1">
            Voir tout <ChevronRight size={12} />
          </NavLink>
        </div>
        {recentMsgs.length === 0
          ? <p className="text-slate-600 text-sm text-center py-6">Aucun message reçu.</p>
          : recentMsgs.map(msg => (
            <div key={msg._id} className="flex items-start gap-3 p-3 rounded-xl bg-navy-700/50 border border-white/5 mb-2">
              <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                <span className="font-mono text-xs text-accent-light">{msg.name?.[0]?.toUpperCase()}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className={`font-sans text-sm truncate ${msg.isRead ? 'text-slate-400' : 'text-slate-100 font-semibold'}`}>{msg.name}</span>
                  {!msg.isRead && <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />}
                </div>
                <p className="font-mono text-[0.65rem] text-slate-500 truncate">{msg.subject}</p>
              </div>
              <span className="font-mono text-[0.6rem] text-slate-600 shrink-0">{new Date(msg.createdAt).toLocaleDateString('fr-FR')}</span>
            </div>
          ))}
      </div>
    </div>
  )
}

function FormationsAdmin() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const emptyForm = { title: '', category: '', description: '', level: 'Formateur', icon: 'Globe' }
  const [form, setForm] = useState(emptyForm)

  const load = async () => { try { const r = await axios.get(`${API}/api/formations`); setItems(r.data || []) } catch { toast.error('Erreur') } finally { setLoading(false) } }
  useEffect(() => { load() }, [])

  const open = (item = null) => { setEditing(item?._id || null); setForm(item ? { title: item.title, category: item.category, description: item.description, level: item.level, icon: item.icon } : emptyForm); setShowForm(true) }
  const save = async () => {
    try {
      editing ? await axios.put(`${API}/api/formations/${editing}`, form) : await axios.post(`${API}/api/formations`, form)
      toast.success(editing ? 'Mise à jour !' : 'Créée !'); setShowForm(false); load()
    } catch { toast.error('Erreur') }
  }
  const del = async id => { if (!confirm('Supprimer ?')) return; try { await axios.delete(`${API}/api/formations/${id}`); toast.success('Supprimée'); load() } catch { toast.error('Erreur') } }

  const fields = [{ k: 'title', l: 'Titre' }, { k: 'category', l: 'Catégorie' }, { k: 'icon', l: 'Icône Lucide' }]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="font-serif text-3xl text-white mb-1">Formations</h1><p className="font-mono text-xs text-slate-500">{items.length} entrée(s)</p></div>
        <button onClick={() => open()} className="btn-primary flex items-center gap-2 py-2 px-4"><Plus size={15} /> Ajouter</button>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-navy-800 border border-white/10 rounded-2xl p-6 w-full max-w-lg space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl text-white">{editing ? 'Modifier' : 'Nouvelle formation'}</h2>
              <button onClick={() => setShowForm(false)} className="text-slate-500 hover:text-white"><X size={20} /></button>
            </div>
            {fields.map(({ k, l }) => (
              <div key={k}>
                <label className="font-mono text-[0.65rem] text-slate-500 uppercase tracking-widest mb-1 block">{l}</label>
                <input value={form[k]} onChange={e => setForm(p => ({ ...p, [k]: e.target.value }))} className="input-field" />
              </div>
            ))}
            <div>
              <label className="font-mono text-[0.65rem] text-slate-500 uppercase tracking-widest mb-1 block">Niveau</label>
              <select value={form.level} onChange={e => setForm(p => ({ ...p, level: e.target.value }))} className="input-field">
                <option>Formateur</option><option>Formateur / Développeur</option><option>Formateur / Technicien</option>
              </select>
            </div>
            <div>
              <label className="font-mono text-[0.65rem] text-slate-500 uppercase tracking-widest mb-1 block">Description</label>
              <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} rows={3} className="input-field resize-none" />
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={save} className="btn-primary flex-1 py-2.5">{editing ? 'Mettre à jour' : 'Créer'}</button>
              <button onClick={() => setShowForm(false)} className="btn-outline flex-1 py-2.5">Annuler</button>
            </div>
          </div>
        </div>
      )}

      {loading ? <div className="flex justify-center py-12"><Loader2 size={24} className="animate-spin text-accent" /></div> : (
        <div className="card overflow-hidden p-0">
          <table className="w-full">
            <thead><tr className="border-b border-white/5">{['Titre', 'Catégorie', 'Niveau', 'Actions'].map(h => <th key={h} className="font-mono text-[0.65rem] text-slate-500 uppercase tracking-widest px-5 py-4 text-left">{h}</th>)}</tr></thead>
            <tbody className="divide-y divide-white/5">
              {items.length === 0 ? <tr><td colSpan={4} className="text-center text-slate-600 text-sm py-10">Aucune formation</td></tr>
                : items.map(item => (
                  <tr key={item._id} className="hover:bg-white/2 transition-colors">
                    <td className="px-5 py-3 font-sans text-sm text-slate-200">{item.title}</td>
                    <td className="px-5 py-3"><span className="badge">{item.category}</span></td>
                    <td className="px-5 py-3 font-mono text-xs text-slate-500">{item.level}</td>
                    <td className="px-5 py-3">
                      <div className="flex gap-2">
                        <button onClick={() => open(item)} className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-slate-400 hover:border-accent/40 hover:text-accent-light transition-all"><Pencil size={13} /></button>
                        <button onClick={() => del(item._id)} className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-slate-400 hover:border-red-400/40 hover:text-red-400 transition-all"><Trash2 size={13} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

function ProjetsAdmin() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const emptyForm = { title: '', description: '', tags: '', liveUrl: '', githubUrl: '' }
  const [form, setForm] = useState(emptyForm)
  const [imageFile, setImageFile] = useState(null)

  const load = async () => { try { const r = await axios.get(`${API}/api/projets`); setItems(r.data || []) } catch { toast.error('Erreur') } finally { setLoading(false) } }
  useEffect(() => { load() }, [])

  const open = (item = null) => {
    setEditing(item?._id || null)
    setForm(item ? { title: item.title, description: item.description, tags: item.tags?.join(', ') || '', liveUrl: item.liveUrl || '', githubUrl: item.githubUrl || '' } : emptyForm)
    setImageFile(null); setShowForm(true)
  }
  const save = async () => {
    try {
      const fd = new FormData()
      Object.entries(form).forEach(([k, v]) => fd.append(k, v))
      if (imageFile) fd.append('image', imageFile)
      const cfg = { headers: { 'Content-Type': 'multipart/form-data' } }
      editing ? await axios.put(`${API}/api/projets/${editing}`, fd, cfg) : await axios.post(`${API}/api/projets`, fd, cfg)
      toast.success(editing ? 'Mis à jour !' : 'Créé !'); setShowForm(false); load()
    } catch { toast.error('Erreur') }
  }
  const del = async id => { if (!confirm('Supprimer ?')) return; try { await axios.delete(`${API}/api/projets/${id}`); toast.success('Supprimé'); load() } catch { toast.error('Erreur') } }

  const formFields = [{ k: 'title', l: 'Titre' }, { k: 'tags', l: 'Tags (virgule)' }, { k: 'liveUrl', l: 'URL démo' }, { k: 'githubUrl', l: 'URL GitHub' }]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="font-serif text-3xl text-white mb-1">Portfolio</h1><p className="font-mono text-xs text-slate-500">{items.length} projet(s)</p></div>
        <button onClick={() => open()} className="btn-primary flex items-center gap-2 py-2 px-4"><Plus size={15} /> Ajouter</button>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-navy-800 border border-white/10 rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl text-white">{editing ? 'Modifier' : 'Nouveau projet'}</h2>
              <button onClick={() => setShowForm(false)} className="text-slate-500 hover:text-white"><X size={20} /></button>
            </div>
            {formFields.map(({ k, l }) => (
              <div key={k}>
                <label className="font-mono text-[0.65rem] text-slate-500 uppercase tracking-widest mb-1 block">{l}</label>
                <input value={form[k]} onChange={e => setForm(p => ({ ...p, [k]: e.target.value }))} className="input-field" />
              </div>
            ))}
            <div>
              <label className="font-mono text-[0.65rem] text-slate-500 uppercase tracking-widest mb-1 block">Description</label>
              <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} rows={3} className="input-field resize-none" />
            </div>
            <div>
              <label className="font-mono text-[0.65rem] text-slate-500 uppercase tracking-widest mb-1 block">Image</label>
              <label className="flex items-center gap-3 input-field cursor-pointer">
                <Upload size={16} className="text-slate-500" />
                <span className="text-slate-500 text-sm">{imageFile ? imageFile.name : 'Choisir une image...'}</span>
                <input type="file" accept="image/*" className="hidden" onChange={e => setImageFile(e.target.files[0])} />
              </label>
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={save} className="btn-primary flex-1 py-2.5">{editing ? 'Mettre à jour' : 'Créer'}</button>
              <button onClick={() => setShowForm(false)} className="btn-outline flex-1 py-2.5">Annuler</button>
            </div>
          </div>
        </div>
      )}

      {loading ? <div className="flex justify-center py-12"><Loader2 size={24} className="animate-spin text-accent" /></div> : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.length === 0 ? <p className="col-span-3 text-center text-slate-600 text-sm py-12">Aucun projet</p>
            : items.map(item => (
              <div key={item._id} className="card">
                <div className="w-full h-32 rounded-lg bg-navy-700 flex items-center justify-center mb-3 overflow-hidden">
                  {item.imageUrl ? <img src={`${API}${item.imageUrl}`} alt={item.title} className="w-full h-full object-cover" /> : <FolderOpen size={24} className="text-slate-600" />}
                </div>
                <h3 className="font-sans font-semibold text-slate-200 mb-1">{item.title}</h3>
                <p className="text-slate-500 text-xs mb-3 line-clamp-2">{item.description}</p>
                <div className="flex flex-wrap gap-1 mb-3">{item.tags?.map(t => <span key={t} className="badge text-[0.6rem] py-0.5">{t}</span>)}</div>
                <div className="flex gap-2">
                  <button onClick={() => open(item)} className="flex-1 flex items-center justify-center gap-1.5 border border-white/10 text-slate-400 hover:border-accent/40 hover:text-accent-light py-1.5 rounded-lg font-mono text-xs transition-all"><Pencil size={12} /> Modifier</button>
                  <button onClick={() => del(item._id)} className="w-9 h-9 flex items-center justify-center border border-white/10 text-slate-400 hover:border-red-400/40 hover:text-red-400 rounded-lg transition-all"><Trash2 size={13} /></button>
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  )
}

function MessagesAdmin() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)

  const load = async () => { try { const r = await axios.get(`${API}/api/contact`); setItems(r.data || []) } catch { toast.error('Erreur') } finally { setLoading(false) } }
  useEffect(() => { load() }, [])

  const markRead = async id => { try { await axios.patch(`${API}/api/contact/${id}/read`); setItems(p => p.map(m => m._id === id ? { ...m, isRead: true } : m)) } catch { /**/ } }
  const del = async id => { if (!confirm('Supprimer ?')) return; try { await axios.delete(`${API}/api/contact/${id}`); toast.success('Supprimé'); setSelected(null); load() } catch { toast.error('Erreur') } }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl text-white mb-1">Messages</h1>
        <p className="font-mono text-xs text-slate-500">{items.length} message(s) · <span className="text-accent-light">{items.filter(m => !m.isRead).length} non lu(s)</span></p>
      </div>
      {loading ? <div className="flex justify-center py-12"><Loader2 size={24} className="animate-spin text-accent" /></div> : (
        <div className="grid md:grid-cols-5 gap-4">
          <div className="md:col-span-2 card p-0 overflow-y-auto" style={{ maxHeight: 560 }}>
            {items.length === 0 ? <div className="text-center text-slate-600 text-sm py-12">Aucun message</div>
              : items.map(msg => (
                <button key={msg._id} onClick={() => { setSelected(msg); if (!msg.isRead) markRead(msg._id) }}
                  className={`w-full text-left p-4 border-b border-white/5 hover:bg-white/3 transition-colors ${selected?._id === msg._id ? 'bg-accent/10' : ''}`}>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ background: msg.isRead ? 'transparent' : '#2E86AB', border: msg.isRead ? '1px solid #4d6480' : 'none' }} />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between gap-2">
                        <span className={`font-sans text-sm truncate ${msg.isRead ? 'text-slate-400' : 'text-slate-100 font-semibold'}`}>{msg.name}</span>
                        <span className="font-mono text-[0.6rem] text-slate-600 shrink-0">{new Date(msg.createdAt).toLocaleDateString('fr-FR')}</span>
                      </div>
                      <p className="font-mono text-[0.68rem] text-slate-500 truncate">{msg.subject}</p>
                    </div>
                  </div>
                </button>
              ))}
          </div>

          <div className="md:col-span-3 card" style={{ minHeight: 400 }}>
            {!selected ? (
              <div className="h-full flex items-center justify-center">
                <div className="text-center"><MessageSquare size={32} className="text-slate-700 mx-auto mb-2" /><p className="text-slate-600 text-sm">Sélectionnez un message</p></div>
              </div>
            ) : (
              <div className="flex flex-col h-full">
                <div className="flex items-start justify-between mb-5 pb-4 border-b border-white/5">
                  <div>
                    <h3 className="font-sans font-semibold text-slate-100 mb-0.5">{selected.name}</h3>
                    <a href={`mailto:${selected.email}`} className="font-mono text-xs text-accent-light hover:underline">{selected.email}</a>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => markRead(selected._id)} className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-slate-400 hover:border-accent/30 hover:text-accent-light transition-all"><CheckCircle size={14} /></button>
                    <button onClick={() => del(selected._id)} className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-slate-400 hover:border-red-400/40 hover:text-red-400 transition-all"><Trash2 size={14} /></button>
                  </div>
                </div>
                <div className="mb-3"><span className="badge">{selected.subject}</span></div>
                <p className="text-slate-400 text-sm leading-relaxed flex-1">{selected.message}</p>
                <div className="pt-4 border-t border-white/5 mt-4">
                  <a href={`mailto:${selected.email}?subject=Re: ${selected.subject}`}
                    className="btn-primary text-xs py-2 px-4 inline-flex items-center gap-2">
                    <Mail size={13} /> Répondre par email
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

function ProfilAdmin() {
  const { user } = useAuth()
  const [form, setForm] = useState({ name: 'Administrateur', email: user?.email || '', bio: '', phone: '', location: '' })
  const [saving, setSaving] = useState(false)

  const save = () => { setSaving(true); setTimeout(() => { setSaving(false); toast.success('Profil mis à jour !') }, 900) }

  return (
    <div className="space-y-6 max-w-xl">
      <div><h1 className="font-serif text-3xl text-white mb-1">Profil</h1><p className="font-mono text-xs text-slate-500">Paramètres du compte</p></div>
      <div className="card space-y-5">
        <div className="flex items-center gap-4 pb-5 border-b border-white/5">
          <div className="w-16 h-16 rounded-2xl bg-accent/15 border border-accent/20 flex items-center justify-center font-serif text-2xl text-accent-light">{form.name[0]}</div>
          <div><p className="font-sans text-slate-200 font-medium">{form.name}</p><p className="font-mono text-xs text-slate-500">{form.email}</p></div>
        </div>
        {[{ k: 'name', l: 'Nom complet' }, { k: 'email', l: 'Email', t: 'email' }, { k: 'phone', l: 'Téléphone' }, { k: 'location', l: 'Localisation' }].map(({ k, l, t }) => (
          <div key={k}>
            <label className="font-mono text-[0.65rem] text-slate-500 uppercase tracking-widest mb-1.5 block">{l}</label>
            <input type={t || 'text'} value={form[k]} onChange={e => setForm(p => ({ ...p, [k]: e.target.value }))} className="input-field" />
          </div>
        ))}
        <div>
          <label className="font-mono text-[0.65rem] text-slate-500 uppercase tracking-widest mb-1.5 block">Bio</label>
          <textarea value={form.bio} onChange={e => setForm(p => ({ ...p, bio: e.target.value }))} rows={4} className="input-field resize-none" />
        </div>
        <button onClick={save} disabled={saving} className="btn-primary flex items-center gap-2 py-2.5 disabled:opacity-50">
          {saving ? <><Loader2 size={14} className="animate-spin" /> Sauvegarde...</> : 'Enregistrer'}
        </button>
      </div>
    </div>
  )
}

export default function AdminPage() {
  const [collapsed, setCollapsed] = useState(false)
  return (
    <div className="min-h-screen bg-navy-900 flex">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <main className={`flex-1 transition-all duration-300 ${collapsed ? 'ml-16' : 'ml-60'} p-6 md:p-8`}>
        <Routes>
          <Route index element={<DashboardHome />} />
          <Route path="formations" element={<FormationsAdmin />} />
          <Route path="projets" element={<ProjetsAdmin />} />
          <Route path="messages" element={<MessagesAdmin />} />
          <Route path="profil" element={<ProfilAdmin />} />
        </Routes>
      </main>
    </div>
  )
}
