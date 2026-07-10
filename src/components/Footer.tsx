export default function Footer() {
  return (
    <footer className="px-6 md:px-10 py-10 border-t border-ink/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-ink/40">
      <span>Forma: multi-agent AI systems, built on Claude.</span>
      <span>&copy; {new Date().getFullYear()} Forma. All rights reserved.</span>
    </footer>
  )
}
