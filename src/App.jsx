import { useState } from 'react'
import ThemeToggle from './components/ThemeToggle'
import TabSwitcher from './components/TabSwitcher'
import StopwatchView from './components/StopwatchView'
import TimerView from './components/TimerView'

function App() {
  const [tab, setTab] = useState('stopwatch')

  return (
    <div className="flex min-h-dvh flex-col items-center bg-mono-0 transition-colors dark:bg-mono-900">
      <header className="flex w-full max-w-lg items-center justify-between px-4 pt-5 sm:pt-6">
        <div className="w-9" aria-hidden="true" />
        <TabSwitcher active={tab} onChange={setTab} />
        <ThemeToggle />
      </header>
      <div className="w-full max-w-lg px-4 pt-3 pb-0">
        <hr className="border-mono-200 dark:border-mono-800" aria-hidden="true" />
      </div>
      <main
        id={`panel-${tab}`}
        role="tabpanel"
        aria-label={tab === 'stopwatch' ? 'Stopwatch' : 'Timer'}
        className="flex flex-1 items-center justify-center px-4 pb-16"
        key={tab}
      >
        {tab === 'stopwatch' ? <StopwatchView /> : <TimerView />}
      </main>
    </div>
  )
}

export default App
