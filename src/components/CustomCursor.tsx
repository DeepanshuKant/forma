import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let ringX = window.innerWidth / 2
    let ringY = window.innerHeight / 2
    let mouseX = ringX
    let mouseY = ringY

    function onMove(e: MouseEvent) {
      mouseX = e.clientX
      mouseY = e.clientY
      dot!.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
    }

    function onDown() {
      ring!.style.transform += ' scale(0.8)'
      ring!.style.opacity = '0.6'
    }
    function onUp() {
      ring!.style.opacity = '1'
    }

    function onEnterInteractive() {
      ring!.dataset.hover = 'true'
    }
    function onLeaveInteractive() {
      ring!.dataset.hover = 'false'
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)

    const interactiveEls = document.querySelectorAll('a, button, [data-cursor-hover]')
    interactiveEls.forEach((el) => {
      el.addEventListener('mouseenter', onEnterInteractive)
      el.addEventListener('mouseleave', onLeaveInteractive)
    })

    let rafId: number
    function tick() {
      ringX += (mouseX - ringX) * 0.18
      ringY += (mouseY - ringY) * 0.18
      const scale = ring!.dataset.hover === 'true' ? 1.8 : 1
      ring!.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      interactiveEls.forEach((el) => {
        el.removeEventListener('mouseenter', onEnterInteractive)
        el.removeEventListener('mouseleave', onLeaveInteractive)
      })
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div className="hidden md:block">
      <div
        ref={dotRef}
        className="fixed left-0 top-0 z-[70] h-1.5 w-1.5 rounded-full bg-ink pointer-events-none"
        style={{ willChange: 'transform' }}
      />
      <div
        ref={ringRef}
        data-hover="false"
        className="fixed left-0 top-0 z-[70] h-8 w-8 rounded-full border border-ink/40 pointer-events-none transition-[opacity,border-color] duration-200 data-[hover=true]:border-rust data-[hover=true]:bg-rust/10"
        style={{ willChange: 'transform' }}
      />
    </div>
  )
}
