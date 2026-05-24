import { useState, useEffect, useRef, useCallback } from 'react'

export default function useTimer(initialDuration = 0) {
  const isTimer = initialDuration > 0

  const [status, setStatus] = useState('idle')
  const [time, setTime] = useState(isTimer ? initialDuration : 0)
  const [alert, setAlert] = useState(false)

  const intervalRef = useRef(null)
  const startTsRef = useRef(null)
  const baseRef = useRef(isTimer ? initialDuration : 0)
  const statusRef = useRef('idle')
  const durRef = useRef(initialDuration)
  const tickRef = useRef(0)

  const setTimerDuration = useCallback((ms) => {
    durRef.current = ms
    baseRef.current = 0
    setTime(ms)
    setStatus('idle')
    statusRef.current = 'idle'
    setAlert(false)
    tickRef.current += 1
  }, [])

  useEffect(() => {
    statusRef.current = status
  }, [status])

  useEffect(() => {
    if (status !== 'running') {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
      return
    }

    const tickId = ++tickRef.current

    intervalRef.current = setInterval(() => {
      if (statusRef.current !== 'running') return
      if (tickRef.current !== tickId) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
        return
      }

      const delta = Date.now() - startTsRef.current

      if (durRef.current > 0) {
        const remaining = baseRef.current - delta
        if (remaining <= 0) {
          setTime(0)
          setStatus('finished')
          statusRef.current = 'finished'
          baseRef.current = 0
          setAlert(true)
          if (intervalRef.current) {
            clearInterval(intervalRef.current)
            intervalRef.current = null
          }
          return
        }
        setTime(remaining)
      } else {
        setTime(baseRef.current + delta)
      }
    }, 10)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [status])

  useEffect(() => {
    if (alert) {
      const t = setTimeout(() => setAlert(false), 2000)
      return () => clearTimeout(t)
    }
  }, [alert])

  const start = useCallback(() => {
    if (durRef.current > 0 && statusRef.current !== 'paused') {
      baseRef.current = durRef.current
      setTime(durRef.current)
    } else {
      baseRef.current = timeRef.current
    }
    startTsRef.current = Date.now()
    setStatus('running')
    statusRef.current = 'running'
    setAlert(false)
  }, [])

  const pause = useCallback(() => {
    baseRef.current = durRef.current > 0
      ? Math.max(0, baseRef.current - (Date.now() - startTsRef.current))
      : baseRef.current + (Date.now() - startTsRef.current)
    setStatus('paused')
    statusRef.current = 'paused'
  }, [])

  const reset = useCallback(() => {
    baseRef.current = 0
    setTime(durRef.current > 0 ? durRef.current : 0)
    setStatus('idle')
    statusRef.current = 'idle'
    setAlert(false)
  }, [])

  const timeRef = useRef(time)
  timeRef.current = time

  return { time, status, alert, start, pause, reset, setTimerDuration }
}
