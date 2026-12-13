'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'

const NetworkTelemetryBackground = dynamic(() => import('./NetworkTelemetryBackground'), { ssr: false })

export default function DeferredTelemetry() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setShow(!preference.matches && !document.hidden)
    const idle = window.setTimeout(update, 350)
    preference.addEventListener('change', update)
    document.addEventListener('visibilitychange', update)
    return () => {
      clearTimeout(idle)
      preference.removeEventListener('change', update)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  return show ? <NetworkTelemetryBackground /> : null
}
