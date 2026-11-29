import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const { register, loading, error } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    const ok = await register(username, email, password)
    if (ok) navigate('/')
  }

  return (
    <div className="relative flex min-h-[calc(100vh-73px)] items-center justify-center overflow-hidden px-6">
      <div className="pointer-events-none absolute inset-0 bg-grid-lines bg-[size:40px_40px] opacity-20" />
      <div className="pointer-events-none absolute -right-20 top-20 h-72 w-72 rounded-full bg-violet-glow/20 blur-[100px]" />
      <div className="pointer-events-none absolute -left-20 bottom-10 h-72 w-72 rounded-full bg-cyan-glow/20 blur-[100px]" />

      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-sm rounded-xl border border-white/10 bg-void-900/80 p-8 shadow-glow-violet backdrop-blur"
      >
        <h1 className="font-display text-2xl font-bold text-white">Create your account</h1>
        <p className="mb-6 mt-1 text-sm text-white/50">Start at Bronze. Climb the ladder.</p>

        <label className="mb-1 block text-xs uppercase tracking-widest text-white/40">
          Username
        </label>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          minLength={3}
          className="mb-4 w-full rounded-md border border-white/10 bg-black/40 px-3 py-2.5 text-white outline-none transition focus:border-violet-glow focus:ring-1 focus:ring-violet-glow"
          placeholder="your_callsign"
        />

        <label className="mb-1 block text-xs uppercase tracking-widest text-white/40">
          Email
        </label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          required
          className="mb-4 w-full rounded-md border border-white/10 bg-black/40 px-3 py-2.5 text-white outline-none transition focus:border-violet-glow focus:ring-1 focus:ring-violet-glow"
          placeholder="you@example.com"
        />

        <label className="mb-1 block text-xs uppercase tracking-widest text-white/40">
          Password
        </label>
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          required
          minLength={6}
          className="mb-2 w-full rounded-md border border-white/10 bg-black/40 px-3 py-2.5 text-white outline-none transition focus:border-violet-glow focus:ring-1 focus:ring-violet-glow"
          placeholder="At least 6 characters"
        />

        {error && <p className="mb-2 text-sm text-red-400">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="mt-4 w-full rounded-md bg-violet-glow py-2.5 font-display font-bold uppercase tracking-widest text-white transition hover:brightness-110 disabled:opacity-50"
        >
          {loading ? 'Creating…' : 'Join Nexus'}
        </button>

        <p className="mt-5 text-center text-sm text-white/50">
          Already registered?{' '}
          <Link to="/login" className="text-violet-glow hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </div>
  )
}
