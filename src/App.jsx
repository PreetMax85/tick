import ThemeToggle from './components/ThemeToggle'

function App() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-mono-0 text-mono-900 transition-colors dark:bg-mono-900 dark:text-mono-0">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <h1 className="text-3xl font-light tracking-tight">
        Stopwatch & Timer
      </h1>
    </div>
  )
}

export default App
