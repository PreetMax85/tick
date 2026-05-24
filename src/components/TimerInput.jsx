import { useState } from 'react'
import { CaretUp, CaretDown } from '@phosphor-icons/react'

const presets = [
  { label: '1m', ms: 60000 },
  { label: '3m', ms: 180000 },
  { label: '5m', ms: 300000 },
  { label: '10m', ms: 600000 },
  { label: '15m', ms: 900000 },
  { label: '30m', ms: 1800000 },
  { label: '45m', ms: 2700000 },
  { label: '60m', ms: 3600000 },
]

const inputModes = [
  { key: 'presets', label: 'Presets' },
  { key: 'input', label: 'Input' },
  { key: 'picker', label: 'Picker' },
]

export default function TimerInput({ onSetDuration }) {
  const [mode, setMode] = useState('presets')
  const [hh, setHh] = useState(0)
  const [mm, setMm] = useState(1)
  const [ss, setSs] = useState(0)

  const handlePreset = (ms) => {
    onSetDuration(ms)
    const h = Math.floor(ms / 3600000)
    const m = Math.floor((ms % 3600000) / 60000)
    const s = Math.floor((ms % 60000) / 1000)
    setHh(h)
    setMm(m)
    setSs(s)
  }

  const handleInputSubmit = (h, m, s) => {
    const total = h * 3600000 + m * 60000 + s * 1000
    if (total > 0) {
      onSetDuration(total)
    }
  }

  const updateAndSubmit = (h, m, s) => {
    setHh(h)
    setMm(m)
    setSs(s)
    handleInputSubmit(h, m, s)
  }

  return (
    <div className="w-full max-w-xs">
      <div className="mb-4 flex rounded-lg border border-mono-300 bg-mono-100 p-0.5 dark:border-mono-600 dark:bg-mono-800">
        {inputModes.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            onClick={() => setMode(key)}
            className={`flex-1 cursor-pointer select-none rounded-md py-2 text-xs font-medium tracking-wide transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mono-900 dark:focus-visible:outline-mono-0 ${
              mode === key
                ? 'bg-mono-0 text-mono-900 shadow-sm ring-1 ring-mono-200/50 dark:bg-mono-600 dark:text-mono-0 dark:ring-mono-500/30'
                : 'text-mono-500 hover:text-mono-700 dark:text-mono-400 dark:hover:text-mono-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {mode === 'presets' && (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {presets.map(({ label, ms }) => (
            <button
              key={label}
              type="button"
              onClick={() => handlePreset(ms)}
              className="cursor-pointer select-none rounded-lg border border-mono-300 bg-transparent px-3 py-3 text-sm font-medium tracking-wide text-mono-700 transition-all duration-200 hover:border-mono-600 hover:text-mono-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mono-900 dark:focus-visible:outline-mono-0 active:scale-[0.97] dark:border-mono-600 dark:text-mono-300 dark:hover:border-mono-400 dark:hover:text-mono-100"
            >
              {label}
            </button>
          ))}
        </div>
      )}

      {mode === 'input' && (
        <div className="flex items-center justify-center gap-1.5">
          <label className="flex flex-col items-center gap-1">
            <input
              type="number"
              min={0}
              max={99}
              value={hh}
              onChange={(e) => updateAndSubmit(Number(e.target.value) || 0, mm, ss)}
              aria-label="Hours"
              className="w-14 rounded-lg border border-mono-300 bg-transparent px-2 py-3 text-center font-mono text-lg font-light tracking-tight text-mono-800 outline-none transition-all duration-200 focus:border-mono-900 focus:ring-1 focus:ring-mono-900/20 dark:border-mono-600 dark:text-mono-200 dark:focus:border-mono-400 dark:focus:ring-mono-400/20 sm:w-16 sm:px-3"
            />
            <span className="text-xs font-medium text-mono-400 dark:text-mono-500">h</span>
          </label>
          <label className="flex flex-col items-center gap-1">
            <input
              type="number"
              min={0}
              max={59}
              value={mm}
              onChange={(e) => updateAndSubmit(hh, Number(e.target.value) || 0, ss)}
              aria-label="Minutes"
              className="w-14 rounded-lg border border-mono-300 bg-transparent px-2 py-3 text-center font-mono text-lg font-light tracking-tight text-mono-800 outline-none transition-all duration-200 focus:border-mono-900 focus:ring-1 focus:ring-mono-900/20 dark:border-mono-600 dark:text-mono-200 dark:focus:border-mono-400 dark:focus:ring-mono-400/20 sm:w-16 sm:px-3"
            />
            <span className="text-xs font-medium text-mono-400 dark:text-mono-500">m</span>
          </label>
          <label className="flex flex-col items-center gap-1">
            <input
              type="number"
              min={0}
              max={59}
              value={ss}
              onChange={(e) => updateAndSubmit(hh, mm, Number(e.target.value) || 0)}
              aria-label="Seconds"
              className="w-14 rounded-lg border border-mono-300 bg-transparent px-2 py-3 text-center font-mono text-lg font-light tracking-tight text-mono-800 outline-none transition-all duration-200 focus:border-mono-900 focus:ring-1 focus:ring-mono-900/20 dark:border-mono-600 dark:text-mono-200 dark:focus:border-mono-400 dark:focus:ring-mono-400/20 sm:w-16 sm:px-3"
            />
            <span className="text-xs font-medium text-mono-400 dark:text-mono-500">s</span>
          </label>
        </div>
      )}

      {mode === 'picker' && (
        <div className="flex items-center justify-center gap-3 sm:gap-4">
          <PickerColumn value={hh} min={0} max={99} label="hours" onChange={(v) => updateAndSubmit(v, mm, ss)} />
          <PickerColumn value={mm} min={0} max={59} label="minutes" onChange={(v) => updateAndSubmit(hh, v, ss)} />
          <PickerColumn value={ss} min={0} max={59} label="seconds" onChange={(v) => updateAndSubmit(hh, mm, v)} />
        </div>
      )}
    </div>
  )
}

function PickerColumn({ value, min, max, label, onChange }) {
  const handleUp = () => onChange(value + 1 > max ? min : value + 1)
  const handleDown = () => onChange(value - 1 < min ? max : value - 1)

  return (
    <div className="flex flex-col items-center gap-1 select-none">
      <button
        type="button"
        onClick={handleUp}
        aria-label={`Increase ${label}`}
        className="cursor-pointer rounded-md p-1.5 text-mono-300 transition-colors hover:bg-mono-100 hover:text-mono-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mono-900 dark:focus-visible:outline-mono-0 dark:hover:bg-mono-800 dark:hover:text-mono-300"
      >
        <CaretUp size={22} weight="bold" aria-hidden="true" />
      </button>
      <div className="flex flex-col items-center">
        <span className="w-14 rounded-lg border border-mono-300 bg-transparent py-2 text-center font-mono text-xl font-light tracking-tight text-mono-800 dark:border-mono-600 dark:text-mono-200 sm:w-16">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <button
        type="button"
        onClick={handleDown}
        aria-label={`Decrease ${label}`}
        className="cursor-pointer rounded-md p-1.5 text-mono-300 transition-colors hover:bg-mono-100 hover:text-mono-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mono-900 dark:focus-visible:outline-mono-0 dark:hover:bg-mono-800 dark:hover:text-mono-300"
      >
        <CaretDown size={22} weight="bold" aria-hidden="true" />
      </button>
    </div>
  )
}
