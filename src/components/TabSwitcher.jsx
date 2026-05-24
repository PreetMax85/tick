import { Clock, Timer as TimerIcon } from '@phosphor-icons/react'

const tabs = [
  { key: 'stopwatch', label: 'Stopwatch', Icon: Clock },
  { key: 'timer', label: 'Timer', Icon: TimerIcon },
]

export default function TabSwitcher({ active, onChange }) {
  return (
    <div className="inline-flex select-none rounded-xl border border-mono-300 bg-mono-100 p-1 dark:border-mono-600 dark:bg-mono-800">
      {tabs.map(({ key, label, Icon }) => (
        <button
          key={key}
          type="button"
          onClick={() => onChange(key)}
          className={`flex cursor-pointer items-center gap-1.5 rounded-lg px-5 py-2 text-sm font-medium tracking-wide transition-all duration-200 ${
            active === key
              ? 'bg-mono-0 text-mono-900 shadow-sm ring-1 ring-mono-200/50 dark:bg-mono-600 dark:text-mono-0 dark:ring-mono-500/30'
              : 'text-mono-500 hover:text-mono-800 dark:text-mono-400 dark:hover:text-mono-100'
          }`}
        >
          <Icon
            size={18}
            weight={active === key ? 'fill' : 'regular'}
          />
          {label}
        </button>
      ))}
    </div>
  )
}
