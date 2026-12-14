import { useMemo } from 'react'

const FLAKE_COUNT = 34

/**
 * Ambient falling snowflakes and subtle golden dust particles.
 */
export default function Snowfall() {
  const flakes = useMemo(() => {
    return Array.from({ length: FLAKE_COUNT }, (_, i) => {
      // Deterministic pseudo-random distribution so renders stay pure
      const seed = (i * 9301 + 49297) % 233280
      const rand1 = seed / 233280
      const rand2 = ((i * 7331 + 12345) % 233280) / 233280
      const rand3 = ((i * 4219 + 88771) % 233280) / 233280

      return {
        id: i,
        left: `${(rand1 * 100).toFixed(2)}%`,
        size: 3 + rand2 * 5,
        duration: 9 + rand3 * 10,
        delay: -(rand1 * 14),
        opacity: 0.25 + rand2 * 0.5,
        isGold: i % 5 === 0,
        drift: -18 + rand3 * 36,
      }
    })
  }, [])

  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((f) => (
        <span
          key={f.id}
          className={`snowflake ${f.isGold ? 'snowflake--gold' : ''}`}
          style={{
            left: f.left,
            width: `${f.size}px`,
            height: `${f.size}px`,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            '--drift': `${f.drift}px`,
          }}
        />
      ))}
    </div>
  )
}
