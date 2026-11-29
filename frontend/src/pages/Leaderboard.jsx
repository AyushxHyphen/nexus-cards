import { useEffect, useState } from 'react'
import api from '../api'
import GameCard from '../components/GameCard'

export default function Leaderboard() {
  const [cards, setCards] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api
      .get('/cards/leaderboard')
      .then(({ data }) => setCards(data))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="font-display text-2xl font-bold text-white">Global leaderboard</h1>
      <p className="mt-1 text-sm text-white/50">Ranked by total power across all players.</p>

      {loading ? (
        <p className="mt-8 text-white/40 font-display">Loading rankings…</p>
      ) : cards.length === 0 ? (
        <p className="mt-8 text-white/40">No cards have been forged yet.</p>
      ) : (
        <div className="mt-6 space-y-2">
          {cards.map((c, i) => (
            <div key={c.id} className="flex items-center gap-3">
              <span className="w-6 shrink-0 text-right font-display text-sm text-white/30">
                {i + 1}
              </span>
              <div className="flex-1">
                <GameCard card={c} size="sm" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
