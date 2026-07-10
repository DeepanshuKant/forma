import { useRef, type ReactNode, type MouseEvent } from 'react'
import { motion } from 'framer-motion'

export default function MagneticButton({
  children,
  className = '',
  onClick,
  as = 'button',
  href,
}: {
  children: ReactNode
  className?: string
  onClick?: () => void
  as?: 'button' | 'a'
  href?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    el.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`
  }

  function handleMouseLeave() {
    if (ref.current) ref.current.style.transform = 'translate(0px, 0px)'
  }

  const Tag = as === 'a' ? motion.a : motion.button

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block transition-transform duration-200 ease-out"
      data-cursor-hover
    >
      <Tag
        href={as === 'a' ? href : undefined}
        onClick={onClick}
        whileTap={{ scale: 0.94 }}
        className={className}
      >
        {children}
      </Tag>
    </div>
  )
}
