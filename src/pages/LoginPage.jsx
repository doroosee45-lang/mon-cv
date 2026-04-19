import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAuth } from '../context/AuthContext'
import { Lock, Mail, Loader2, ArrowLeft } from 'lucide-react'
import { useState } from 'react'

const schema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(6, 'Mot de passe requis'),
})

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  })

  const onSubmit = async data => {
    setLoading(true)
    try {
      await login(data.email, data.password)
      toast.success('Connexion réussie !')
      navigate('/admin')
    } catch {
      toast.error('Identifiants invalides.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-navy-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid mask-radial opacity-30"
        style={{ backgroundSize: '60px 60px' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
        w-96 h-96 bg-accent/5 rounded-full blur-[100px]" />

      <div className="relative z-10 w-full max-w-sm">
        {/* Back link */}
        <a href="/" className="flex items-center gap-2 font-mono text-xs text-slate-500
          hover:text-accent-light transition-colors mb-8">
          <ArrowLeft size={14} />
          Retour au portfolio
        </a>

        {/* Card */}
        <div className="bg-navy-700/60 backdrop-blur-xl border border-white/8 rounded-2xl p-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20
              flex items-center justify-center mx-auto mb-4">
              <Lock size={22} className="text-accent-light" />
            </div>
            <h1 className="font-serif text-2xl text-white mb-1">Administration</h1>
            <p className="font-mono text-[0.68rem] text-slate-500 tracking-widest uppercase">
              Accès sécurisé — JWT
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="font-mono text-[0.65rem] text-slate-500 uppercase tracking-widest mb-1.5 block">
                Email
              </label>
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  {...register('email')}
                  type="email"
                  placeholder="admin@portfolio.dev"
                  className="input-field pl-10"
                />
              </div>
              {errors.email && (
                <p className="font-mono text-[0.63rem] text-red-400 mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="font-mono text-[0.65rem] text-slate-500 uppercase tracking-widest mb-1.5 block">
                Mot de passe
              </label>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  {...register('password')}
                  type="password"
                  placeholder="••••••••"
                  className="input-field pl-10"
                />
              </div>
              {errors.password && (
                <p className="font-mono text-[0.63rem] text-red-400 mt-1">{errors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary flex items-center justify-center gap-2 py-3
                disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            >
              {loading ? (
                <><Loader2 size={15} className="animate-spin" /> Connexion...</>
              ) : (
                'Se connecter'
              )}
            </button>
          </form>
        </div>

        <p className="text-center font-mono text-[0.6rem] text-slate-700 mt-6">
          Accès réservé à l'administrateur du portfolio
        </p>
      </div>
    </div>
  )
}
