export default function TimeDisplay({ time, alert: isAlerting }) {
  const totalMs = Math.max(0, time)
  const hours = Math.floor(totalMs / 3600000)
  const minutes = Math.floor((totalMs % 3600000) / 60000)
  const seconds = Math.floor((totalMs % 60000) / 1000)
  const centiseconds = Math.floor((totalMs % 1000) / 10)

  const pad = (n, len = 2) => String(n).padStart(len, '0')

  return (
    <div
      className={`select-none font-mono tracking-tighter transition-all duration-100 ${
        isAlerting ? 'animate-pulse' : ''
      }`}
      style={{ fontVariantNumeric: 'tabular-nums' }}
    >
      <span
        className={`text-6xl font-light leading-none sm:text-7xl md:text-8xl ${
          isAlerting
            ? 'text-mono-900 dark:text-mono-0'
            : 'text-mono-800 dark:text-mono-100'
        }`}
      >
        {hours > 0 ? (
          <>
            <span>{pad(hours)}</span>
            <span className="mx-1 text-mono-300 dark:text-mono-600">:</span>
          </>
        ) : null}
        <span>{pad(minutes)}</span>
        <span className="mx-1 text-mono-300 dark:text-mono-600">:</span>
        <span>{pad(seconds)}</span>
        <span className="text-4xl text-mono-400 dark:text-mono-500">.{pad(centiseconds)}</span>
      </span>
    </div>
  )
}
