import useTimer from '../hooks/useTimer'
import TimeDisplay from './TimeDisplay'
import Controls from './Controls'

export default function StopwatchView() {
  const { time, status, start, pause, reset } = useTimer(0)

  return (
    <div className="flex flex-col items-center gap-8">
      <TimeDisplay time={time} alert={false} />
      <Controls
        status={status}
        onStart={start}
        onPause={pause}
        onReset={reset}
      />
    </div>
  )
}
