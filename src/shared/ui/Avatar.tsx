type Props = { seed: string; size?: number }

export function Avatar({ seed, size = 40 }: Props) {
  const initials =
    seed
      .trim()
      .split(/\s+/)
      .map((s) => Array.from(s)[0]?.toUpperCase() || '')
      .slice(0, 2)
      .join('') || 'U'
  // Keep white initials above 4.5:1 contrast for every generated hue.
  const bg = `hsl(${(seed.length * 47) % 360} 70% 27%)`
  return (
    <div
      aria-label={seed}
      className="inline-flex select-none items-center justify-center rounded-full text-white"
      style={{ width: size, height: size, background: bg }}
    >
      <span className="text-sm font-semibold">{initials}</span>
    </div>
  )
}
