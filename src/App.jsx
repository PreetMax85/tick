import { useState } from 'react'
import ThemeToggle from './components/ThemeToggle'
import TabSwitcher from './components/TabSwitcher'
import StopwatchView from './components/StopwatchView'
import TimerView from './components/TimerView'

function App() {
  const [tab, setTab] = useState('stopwatch')

  return (
    <div className="flex min-h-dvh flex-col items-center bg-mono-0 text-mono-900 transition-colors dark:bg-mono-900 dark:text-mono-0">
      <header className="flex w-full max-w-lg items-center justify-between px-4 pt-4 sm:pt-6">
        <div className="w-9" />
        <TabSwitcher active={tab} onChange={setTab} />
        <ThemeToggle />
      </header>
      <main className="flex flex-1 items-center justify-center px-4 pb-12" key={tab}>
        {tab === 'stopwatch' ? <StopwatchView /> : <TimerView />}
      </main>
    </div>
  )
}

export default App
