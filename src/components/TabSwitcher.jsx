import { Clock, Timer as TimerIcon } from '@phosphor-icons/react'

const tabs = [
  { key: 'stopwatch', label: 'Stopwatch', Icon: Clock },
  { key: 'timer', label: 'Timer', Icon: TimerIcon },
]

export default function TabSwitcher({ active, onChange }) {
  return (
    <div className="inline-flex rounded-xl border border-mono-200 bg-mono-50 p-1 dark:border-mono-700 dark:bg-mono-800">
      {tabs.map(({ key, label, Icon }) => (
        <button
          key={key}
          type="button"
          onClick={() => onChange(key)}
          className={`flex cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
            active === key
              ? 'bg-mono-0 text-mono-900 shadow-sm dark:bg-mono-700 dark:text-mono-0'
              : 'text-mono-500 hover:text-mono-700 dark:text-mono-400 dark:hover:text-mono-200'
          }`}
        >
          <Icon size={16} weight={active === key ? 'fill' : 'regular'} />
          {label}
        </button>
      ))}
    </div>
  )
}
