const TIER_STYLES = {
  Bronze: 'text-tier-bronze border-tier-bronze/60 bg-tier-bronze/10',
  Silver: 'text-tier-silver border-tier-silver/60 bg-tier-silver/10',
  Neon: 'text-tier-neon border-tier-neon/60 bg-tier-neon/10',
  Gold: 'text-tier-gold border-tier-gold/60 bg-tier-gold/10',
  Diamond: 'text-tier-diamond border-tier-diamond/60 bg-tier-diamond/10',
  Titanium: 'text-tier-titanium border-tier-titanium/60 bg-tier-titanium/10',
}

export default function TierBadge({ tier, size = 'md' }) {
  const sizing = size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-sm px-3 py-1'
  return (
    <span
      className={`font-display uppercase tracking-wider border rounded-sm ${sizing} ${TIER_STYLES[tier] || TIER_STYLES.Bronze}`}
    >
      {tier}
    </span>
  )
}

export { TIER_STYLES }
