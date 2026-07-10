const items = [
  'Lead Generation',
  'Support Automation',
  'Recruitment Pipelines',
  'Document Intelligence',
  'Competitive Research',
  'Internal Ops',
  'Content Automation',
  'Sales Intelligence',
]

export default function Marquee() {
  return (
    <div className="relative border-y border-ink/10 py-5 overflow-hidden bg-bone">
      <div className="flex whitespace-nowrap animate-[marquee_28s_linear_infinite]">
        {[...items, ...items, ...items].map((item, i) => (
          <span key={i} className="mx-6 text-sm md:text-base text-ink/40 tracking-wide flex items-center gap-6">
            {item}
            <span className="text-rust">&#10022;</span>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-33.3333%); }
        }
      `}</style>
    </div>
  )
}
