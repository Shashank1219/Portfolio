const DEFAULT_SEGMENTS = 5

export function SegmentedProgressBar({ level, maxLevel = DEFAULT_SEGMENTS, label }) {
  const safeMax = Math.max(1, maxLevel)
  const filled = Math.min(safeMax, Math.max(0, Math.round(level)))

  return (
    <div className="flex flex-col gap-2 lg:w-[70%]">
      {label ? (
        <div className="flex items-center justify-between gap-4 text-sm text-[color:var(--color-text-muted)]">
          <span>{label}</span>
        </div>
      ) : null}
      <div
        className="flex gap-1"
        role="meter"
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-valuenow={filled}
        aria-label={label ? `${label} proficiency ${filled} of ${safeMax}` : `Proficiency ${filled} of ${safeMax}`}
      >
        {Array.from({ length: safeMax }, (_, i) => (
          <span
            key={`segment-${label ?? 'bar'}-${i}`}
            className="h-2 flex-1 rounded-sm transition-colors duration-300"
            style={{
              backgroundColor: i < filled ? 'var(--color-segment-fill)' : 'var(--color-segment-empty)',
              boxShadow:
                i < filled ? '0 0 10px color-mix(in srgb, var(--color-text-accent) 35%, transparent)' : 'none',
            }}
          />
        ))}
      </div>
    </div>
  )
}
