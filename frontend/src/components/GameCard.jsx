import TierBadge from './TierBadge'

// Per-tier visual theme: border/glow color, background wash, accent for progress bar.
const THEME = {
  Bronze: {
    ring: 'ring-tier-bronze/70',
    glow: 'shadow-[0_0_25px_rgba(198,124,62,0.35)]',
    grad: 'from-tier-bronze/25 via-void-900 to-void-950',
    bar: 'bg-tier-bronze',
    text: 'text-tier-bronze',
  },
  Silver: {
    ring: 'ring-tier-silver/70',
    glow: 'shadow-[0_0_25px_rgba(199,204,214,0.35)]',
    grad: 'from-tier-silver/20 via-void-900 to-void-950',
    bar: 'bg-tier-silver',
    text: 'text-tier-silver',
  },
  Neon: {
    ring: 'ring-tier-neon/80',
    glow: 'shadow-[0_0_30px_rgba(57,255,142,0.45)]',
    grad: 'from-tier-neon/25 via-void-900 to-void-950',
    bar: 'bg-tier-neon',
    text: 'text-tier-neon',
  },
  Gold: {
    ring: 'ring-tier-gold/80',
    glow: 'shadow-[0_0_30px_rgba(255,207,77,0.45)]',
    grad: 'from-tier-gold/25 via-void-900 to-void-950',
    bar: 'bg-tier-gold',
    text: 'text-tier-gold',
  },
  Diamond: {
    ring: 'ring-tier-diamond/80',
    glow: 'shadow-[0_0_35px_rgba(95,216,255,0.5)]',
    grad: 'from-tier-diamond/25 via-void-900 to-void-950',
    bar: 'bg-tier-diamond',
    text: 'text-tier-diamond',
  },
  Titanium: {
    ring: 'ring-tier-titanium/90',
    glow: 'shadow-[0_0_40px_rgba(232,233,238,0.55)]',
    grad: 'from-tier-titanium/30 via-void-900 to-void-950',
    bar: 'bg-tier-titanium',
    text: 'text-tier-titanium',
  },
}

// Deterministically turns a seed string into a small hex-cluster avatar,
// so every card gets distinct generative art without needing image uploads.
function seedToHue(seed) {
  let hash = 0
  for (let i = 0; i < seed.length; i++) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash)
  }
  return Math.abs(hash) % 360
}

function GeneratedAvatar({ seed, size = 64 }) {
  const hue = seedToHue(seed || 'nexus')
  const hue2 = (hue + 60) % 360
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className="rounded-sm">
      <defs>
        <linearGradient id={`g-${seed}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={`hsl(${hue},90%,55%)`} />
          <stop offset="100%" stopColor={`hsl(${hue2},90%,45%)`} />
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill="#0a0a12" />
      <polygon
        points="32,4 58,18 58,46 32,60 6,46 6,18"
        fill={`url(#g-${seed})`}
        opacity="0.85"
      />
      <polygon
        points="32,16 46,24 46,40 32,48 18,40 18,24"
        fill="#05050a"
        opacity="0.55"
      />
    </svg>
  )
}

/**
 * GameCard — renders a player's rank card themed to their current tier.
 * size: 'lg' for dashboard hero display, 'sm' for leaderboard rows.
 */
export default function GameCard({ card, size = 'lg' }) {
  if (!card) return null
  const theme = THEME[card.tier] || THEME.Bronze
  const progressPct = card.next_tier
    ? Math.max(
        4,
        100 -
          (card.points_to_next_tier /
            Math.max(1, card.points_to_next_tier + (card.power % 10000 || 1))) *
            100
      )
    : 100

  if (size === 'sm') {
    return (
      <div
        className={`flex items-center gap-3 rounded-md border border-white/10 bg-void-900/70 px-3 py-2 ring-1 ${theme.ring}`}
      >
        <GeneratedAvatar seed={card.avatar_seed || card.name} size={32} />
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-sm text-white">{card.name}</p>
          <p className="truncate text-xs text-white/50">{card.tagline}</p>
        </div>
        <TierBadge tier={card.tier} size="sm" />
        <span className="w-16 text-right font-display text-xs text-white/60">
          {card.power.toLocaleString()}
        </span>
      </div>
    )
  }

  return (
    <div
      className={`relative w-full max-w-sm overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br ${theme.grad} p-6 ring-2 ${theme.ring} ${theme.glow} transition-shadow duration-500`}
    >
      {/* scan-line sweep for a live HUD feel */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-30">
        <div className="h-24 w-full bg-gradient-to-b from-white/10 to-transparent animate-scan" />
      </div>

      {/* corner ticks */}
      <div className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l-2 border-t-2 border-white/30" />
      <div className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r-2 border-t-2 border-white/30" />
      <div className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b-2 border-l-2 border-white/30" />
      <div className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b-2 border-r-2 border-white/30" />

      <div className="relative flex items-start justify-between">
        <div className="flex items-center gap-3">
          <GeneratedAvatar seed={card.avatar_seed || card.name} size={56} />
          <div>
            <h3 className="font-display text-xl font-bold text-white">{card.name}</h3>
            {card.tagline && (
              <p className="text-sm text-white/50">{card.tagline}</p>
            )}
          </div>
        </div>
        <TierBadge tier={card.tier} />
      </div>

      <div className="relative mt-6 grid grid-cols-2 gap-3 text-center">
        <div className="rounded-md border border-white/10 bg-black/30 py-2">
          <p className="font-display text-lg text-white">{card.rank_points.toLocaleString()}</p>
          <p className="text-[11px] uppercase tracking-widest text-white/40">Rank Points</p>
        </div>
        <div className="rounded-md border border-white/10 bg-black/30 py-2">
          <p className="font-display text-lg text-white">{card.achievements}</p>
          <p className="text-[11px] uppercase tracking-widest text-white/40">Achievements</p>
        </div>
      </div>

      <div className="relative mt-5">
        <div className="mb-1 flex justify-between text-[11px] uppercase tracking-widest text-white/40">
          <span>Power {card.power.toLocaleString()}</span>
          <span>
            {card.next_tier ? `${card.points_to_next_tier} to ${card.next_tier}` : 'Max tier'}
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className={`h-full ${theme.bar} transition-all duration-700`}
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>
    </div>
  )
}
