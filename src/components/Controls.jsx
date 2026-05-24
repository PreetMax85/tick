import { Play, Pause, ArrowCounterClockwise } from '@phosphor-icons/react'

export default function Controls({ status, onStart, onPause, onReset }) {
  return (
    <div className="flex items-center gap-3">
      {status === 'running' ? (
        <button
          type="button"
          onClick={onPause}
          className="flex cursor-pointer items-center gap-2 rounded-lg border border-mono-300 bg-mono-50 px-5 py-2.5 text-sm font-medium text-mono-800 transition-all hover:border-mono-400 hover:bg-mono-100 active:scale-[0.97] dark:border-mono-700 dark:bg-mono-800 dark:text-mono-200 dark:hover:border-mono-600 dark:hover:bg-mono-700"
        >
          <Pause size={16} weight="fill" />
          Pause
        </button>
      ) : (
        <button
          type="button"
          onClick={onStart}
          className="flex cursor-pointer items-center gap-2 rounded-lg border border-mono-900 bg-mono-900 px-5 py-2.5 text-sm font-medium text-mono-0 transition-all hover:bg-mono-800 active:scale-[0.97] dark:border-mono-0 dark:bg-mono-0 dark:text-mono-900 dark:hover:bg-mono-100"
        >
          <Play size={16} weight="fill" />
          {status === 'paused' ? 'Resume' : 'Start'}
        </button>
      )}
      {(status === 'paused' || status === 'finished') && (
        <button
          type="button"
          onClick={onReset}
          className="flex cursor-pointer items-center gap-2 rounded-lg border border-mono-200 bg-transparent px-5 py-2.5 text-sm font-medium text-mono-600 transition-all hover:border-mono-400 hover:text-mono-800 active:scale-[0.97] dark:border-mono-700 dark:text-mono-400 dark:hover:border-mono-500 dark:hover:text-mono-200"
        >
          <ArrowCounterClockwise size={16} />
          Reset
        </button>
      )}
    </div>
  )
}
