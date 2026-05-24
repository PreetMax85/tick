export default function TimeDisplay({ time, alert: isAlerting }) {
  const totalMs = Math.max(0, time)
  const hours = Math.floor(totalMs / 3600000)
  const minutes = Math.floor((totalMs % 3600000) / 60000)
  const seconds = Math.floor((totalMs % 60000) / 1000)
  const centiseconds = Math.floor((totalMs % 1000) / 10)

  const pad = (n, len = 2) => String(n).padStart(len, '0')

  const display = hours > 0
    ? `${pad(hours)}:${pad(minutes)}:${pad(seconds)}.${pad(centiseconds)}`
    : `${pad(minutes)}:${pad(seconds)}.${pad(centiseconds)}`

  return (
    <div
      role="timer"
      aria-live="polite"
      aria-label={`${hours > 0 ? `${hours} hours ` : ''}${minutes} minutes ${seconds} seconds`}
      className={`select-none font-mono ${isAlerting ? 'animate-[flash-invert_2s_ease-out] dark:animate-[flash-invert-dark_2s_ease-out]' : ''}`}
      style={{ fontVariantNumeric: 'tabular-nums' }}
    >
      <span className="text-7xl font-extralight leading-none tracking-[-0.04em] sm:text-8xl md:text-9xl md:tracking-[-0.05em] text-mono-900 dark:text-mono-0">
        {hours > 0 ? (
          <>
            <span aria-hidden="true">{pad(hours)}</span>
            <span className="mx-0.5 text-mono-300 dark:text-mono-600 font-thin" aria-hidden="true">:</span>
          </>
        ) : null}
        <span aria-hidden="true">{pad(minutes)}</span>
        <span className="mx-0.5 text-mono-300 dark:text-mono-600 font-thin" aria-hidden="true">:</span>
        <span aria-hidden="true">{pad(seconds)}</span>
        <span className="align-[0.1em] text-[0.4em] text-mono-400 dark:text-mono-500 font-light tracking-normal" aria-hidden="true">
          .{pad(centiseconds)}
        </span>
      </span>
      <span className="sr-only">{display}</span>
    </div>
  )
}
