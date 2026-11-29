import { useEffect, useState } from 'react'
import api from '../api'
import GameCard from '../components/GameCard'
import TierBadge from '../components/TierBadge'

const TIER_LADDER = ['Bronze', 'Silver', 'Neon', 'Gold', 'Diamond', 'Titanium']

export default function Dashboard() {
  const [card, setCard] = useState(null)
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  // create-form state
  const [name, setName] = useState('')
  const [tagline, setTagline] = useState('')

  // rename state
  const [editing, setEditing] = useState(false)

  const fetchCard = async () => {
    setLoading(true)
    try {
      const { data } = await api.get('/cards/me')
      setCard(data)
    } catch (err) {
      if (err.response?.status === 404) {
        setCard(null)
      } else {
        setError('Failed to load your card')
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCard()
  }, [])

  const handleCreate = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      const { data } = await api.post('/cards/me', { name, tagline })
      setCard(data)
    } catch (err) {
      setError(err.response?.data?.detail || 'Could not create card')
    } finally {
      setBusy(false)
    }
  }

  const handleRename = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      const { data } = await api.patch('/cards/me', { name, tagline })
      setCard(data)
      setEditing(false)
    } catch (err) {
      setError(err.response?.data?.detail || 'Could not update card')
    } finally {
      setBusy(false)
    }
  }

  const handleProgress = async (rank_points_delta, achievements_delta) => {
    setBusy(true)
    setError('')
    try {
      const { data } = await api.post('/cards/me/progress', {
        rank_points_delta,
        achievements_delta,
      })
      setCard(data)
    } catch (err) {
      setError(err.response?.data?.detail || 'Could not log progress')
    } finally {
      setBusy(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Retire this card? This cannot be undone.')) return
    setBusy(true)
    try {
      await api.delete('/cards/me')
      setCard(null)
      setName('')
      setTagline('')
    } finally {
      setBusy(false)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-white/40 font-display">
        Loading terminal…
      </div>
    )
  }

  // ---- No card yet: creation screen ----
  if (!card) {
    return (
      <div className="mx-auto max-w-md px-6 py-16">
        <h1 className="font-display text-2xl font-bold text-white">Forge your card</h1>
        <p className="mt-1 text-sm text-white/50">
          Name yourself. Every card starts at Bronze and climbs as you rank up.
        </p>

        <form
          onSubmit={handleCreate}
          className="mt-6 rounded-xl border border-white/10 bg-void-900/70 p-6"
        >
          <label className="mb-1 block text-xs uppercase tracking-widest text-white/40">
            Card name
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            minLength={2}
            maxLength={24}
            className="mb-4 w-full rounded-md border border-white/10 bg-black/40 px-3 py-2.5 text-white outline-none focus:border-cyan-glow focus:ring-1 focus:ring-cyan-glow"
            placeholder="e.g. ShadowReaper"
          />

          <label className="mb-1 block text-xs uppercase tracking-widest text-white/40">
            Tagline (optional)
          </label>
          <input
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            maxLength={60}
            className="mb-4 w-full rounded-md border border-white/10 bg-black/40 px-3 py-2.5 text-white outline-none focus:border-cyan-glow focus:ring-1 focus:ring-cyan-glow"
            placeholder="e.g. Apex predator, solo queue only"
          />

          {error && <p className="mb-3 text-sm text-red-400">{error}</p>}

          <button
            disabled={busy}
            className="w-full rounded-md bg-cyan-glow py-2.5 font-display font-bold uppercase tracking-widest text-void-950 transition hover:brightness-110 disabled:opacity-50"
          >
            {busy ? 'Forging…' : 'Create card'}
          </button>
        </form>

        <div className="mt-8 flex flex-wrap gap-2">
          {TIER_LADDER.map((t) => (
            <TierBadge key={t} tier={t} size="sm" />
          ))}
        </div>
      </div>
    )
  }

  // ---- Has a card: dashboard view ----
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col items-center gap-4 lg:items-start">
          <GameCard card={card} size="lg" />
          <div className="flex gap-3">
            <button
              onClick={() => {
                setName(card.name)
                setTagline(card.tagline)
                setEditing((v) => !v)
              }}
              className="rounded-sm border border-white/15 px-3 py-1.5 text-xs uppercase tracking-widest text-white/60 transition hover:border-cyan-glow hover:text-cyan-glow"
            >
              {editing ? 'Cancel' : 'Rename'}
            </button>
            <button
              onClick={handleDelete}
              className="rounded-sm border border-red-500/30 px-3 py-1.5 text-xs uppercase tracking-widest text-red-400/70 transition hover:border-red-400 hover:text-red-400"
            >
              Retire card
            </button>
          </div>

          {editing && (
            <form
              onSubmit={handleRename}
              className="w-full max-w-sm rounded-xl border border-white/10 bg-void-900/70 p-5"
            >
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                minLength={2}
                maxLength={24}
                className="mb-3 w-full rounded-md border border-white/10 bg-black/40 px-3 py-2 text-white outline-none focus:border-cyan-glow"
              />
              <input
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                maxLength={60}
                className="mb-3 w-full rounded-md border border-white/10 bg-black/40 px-3 py-2 text-white outline-none focus:border-cyan-glow"
              />
              <button
                disabled={busy}
                className="w-full rounded-md bg-cyan-glow py-2 font-display text-sm font-bold uppercase tracking-widest text-void-950 disabled:opacity-50"
              >
                Save
              </button>
            </form>
          )}
        </div>

        <div>
          <h2 className="font-display text-lg font-bold text-white">Log progress</h2>
          <p className="mb-4 mt-1 text-sm text-white/50">
            Simulate ranked matches and unlocked achievements — your tier updates
            automatically as your power grows.
          </p>

          {error && <p className="mb-3 text-sm text-red-400">{error}</p>}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <ActionButton
              label="Win a ranked match"
              detail="+120 rank points"
              disabled={busy}
              onClick={() => handleProgress(120, 0)}
            />
            <ActionButton
              label="Close win / MVP"
              detail="+250 rank points"
              disabled={busy}
              onClick={() => handleProgress(250, 0)}
            />
            <ActionButton
              label="Unlock achievement"
              detail="+1 achievement (+50 power)"
              disabled={busy}
              onClick={() => handleProgress(0, 1)}
            />
            <ActionButton
              label="Season milestone"
              detail="+800 rank points, +3 achievements"
              disabled={busy}
              onClick={() => handleProgress(800, 3)}
            />
          </div>

          <div className="mt-8">
            <h3 className="mb-3 font-display text-sm uppercase tracking-widest text-white/40">
              Tier ladder
            </h3>
            <div className="space-y-2">
              {TIER_LADDER.map((t) => (
                <div
                  key={t}
                  className={`flex items-center justify-between rounded-md border px-3 py-2 ${
                    t === card.tier
                      ? 'border-cyan-glow/50 bg-cyan-glow/5'
                      : 'border-white/10 bg-white/[0.02]'
                  }`}
                >
                  <TierBadge tier={t} size="sm" />
                  {t === card.tier && (
                    <span className="text-[11px] uppercase tracking-widest text-cyan-glow">
                      Current
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ActionButton({ label, detail, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="rounded-md border border-white/10 bg-void-900/60 p-4 text-left transition hover:border-violet-glow/60 hover:bg-violet-glow/5 disabled:opacity-50"
    >
      <p className="font-display text-sm font-semibold text-white">{label}</p>
      <p className="mt-1 text-xs text-white/40">{detail}</p>
    </button>
  )
}
