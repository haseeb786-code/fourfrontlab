'use client'

import { useEffect, useRef } from 'react'
import { drawScene } from './studio-graphics'

const scenes = ['workstation', 'website-development', 'business-automation', 'custom-software', 'ai-solutions', 'digital-marketing', 'contact'] as const
export default function StudioScene({ name }: { name: typeof scenes[number] }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const stage = canvas.parentElement!
    const target = canvas.closest('a') ?? stage
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const index = scenes.indexOf(name)
    const pc = index === 0
    let visible = false, frame = 0, last = 0, elapsed = 0
    let x = 0, y = 0, pointerX = 0, pointerY = 0
    function paint(now: number) {
      if (!ctx || !canvas) return
      if (!media.matches) frame = requestAnimationFrame(paint)
      if (last && now - last < 40) return
      elapsed += Math.min(now - last, 64) / 1000
      last = now
      x += (pointerX - x) * .15
      y += (pointerY - y) * .15
      const { width, height } = canvas
      const scale = Math.min(width / (pc ? 425 : 256), height / (pc ? 330 : 212))
      ctx.setTransform(1,0,0,1,0,0)
      ctx.clearRect(0,0,width,height)
      ctx.setTransform(scale,0,0,scale,width/2,height*(pc ? .52 : .5))
      drawScene(ctx,index,media.matches ? 1 : elapsed,media.matches ? 0 : x,media.matches ? 0 : y)
    }
    function sync() {
      cancelAnimationFrame(frame)
      last = 0
      if (visible && !document.hidden) paint(performance.now())
    }
    const resize = new ResizeObserver(([entry]) => {
      const ratio = Math.min(devicePixelRatio, window.innerWidth < 768 ? 1.5 : 2)
      canvas.width = Math.round(entry.contentRect.width * ratio)
      canvas.height = Math.round(entry.contentRect.height * ratio)
      sync()
    })
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    function move(e: MouseEvent) {
      if (media.matches) return
      const bounds = target.getBoundingClientRect()
      pointerX = 2 * (e.clientX - bounds.left) / bounds.width - 1
      pointerY = 2 * (e.clientY - bounds.top) / bounds.height - 1
    }
    function reset() { pointerX = pointerY = 0 }
    target.addEventListener('mousemove', move)
    target.addEventListener('mouseleave', reset)
    media.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    resize.observe(canvas)
    observer.observe(canvas)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      resize.disconnect()
      target.removeEventListener('mousemove', move)
      target.removeEventListener('mouseleave', reset)
      media.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [name])

  return <div aria-hidden="true" className="studio-scene" data-scene={name}>
    <canvas ref={ref} className="absolute inset-0 h-full w-full" />
  </div>
}
