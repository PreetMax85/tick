import { Play, Pause, ArrowCounterClockwise } from '@phosphor-icons/react'

export default function Controls({ status, onStart, onPause, onReset }) {
  return (
    <div className="flex items-center gap-3">
      {status === 'running' ? (
        <button
          type="button"
          onClick={onPause}
          className="flex cursor-pointer select-none items-center gap-2 rounded-lg border border-mono-900 bg-mono-900 px-6 py-3 text-sm font-medium tracking-wide text-mono-0 transition-all duration-200 hover:border-mono-600 hover:bg-mono-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mono-900 dark:focus-visible:outline-mono-0 active:scale-[0.97] dark:border-mono-0 dark:bg-mono-0 dark:text-mono-900 dark:hover:border-mono-400 dark:hover:bg-mono-200 dark:hover:text-mono-800"
        >
          <Pause size={18} weight="fill" aria-hidden="true" />
          Pause
        </button>
      ) : (
        <button
          type="button"
          onClick={onStart}
          className="flex cursor-pointer select-none items-center gap-2 rounded-lg border border-mono-900 bg-mono-900 px-6 py-3 text-sm font-medium tracking-wide text-mono-0 transition-all duration-200 hover:bg-mono-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mono-900 dark:focus-visible:outline-mono-0 active:scale-[0.97] dark:border-mono-0 dark:bg-mono-0 dark:text-mono-900 dark:hover:bg-mono-100"
        >
          <Play size={18} weight="fill" aria-hidden="true" />
          {status === 'paused' ? 'Resume' : 'Start'}
        </button>
      )}
      {(status === 'paused' || status === 'finished') && (
        <button
          type="button"
          onClick={onReset}
          className="flex cursor-pointer select-none items-center gap-2 rounded-lg border border-mono-300 bg-transparent px-6 py-3 text-sm font-medium tracking-wide text-mono-600 transition-all duration-200 hover:border-mono-600 hover:text-mono-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mono-900 dark:focus-visible:outline-mono-0 active:scale-[0.97] dark:border-mono-600 dark:text-mono-400 dark:hover:border-mono-400 dark:hover:text-mono-100"
        >
          <ArrowCounterClockwise size={18} aria-hidden="true" />
          Reset
        </button>
      )}
    </div>
  )
}
