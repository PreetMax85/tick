import useTimer from '../hooks/useTimer'
import TimeDisplay from './TimeDisplay'
import Controls from './Controls'
import TimerInput from './TimerInput'

export default function TimerView() {
  const { time, status, alert, start, pause, reset, setTimerDuration } = useTimer(60000)

  return (
    <div className="flex flex-col items-center gap-8">
      <TimeDisplay time={time} alert={alert} />
      {(status === 'idle' || status === 'finished') && (
        <TimerInput onSetDuration={setTimerDuration} />
      )}
      <Controls
        status={status}
        onStart={start}
        onPause={pause}
        onReset={reset}
      />
    </div>
  )
}
