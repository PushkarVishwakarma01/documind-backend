import { Search, Bell, Sun, Moon, BrainCircuit } from 'lucide-react'
import { useState } from 'react'

export default function TopNav({ user }) {
  const [dark, setDark] = useState(false)
  const initials = user?.name
    ? user.name.trim().split(/\s+/).slice(0, 2).map((p) => p[0].toUpperCase()).join('')
    : '?'

  return (
    <header className="h-16 shrink-0 flex items-center gap-6 px-5 border-b border-border bg-panel/80 backdrop-blur-sm">
      <div className="flex items-center gap-2 shrink-0">
        <div className="h-8 w-8 rounded-lg bg-moss flex items-center justify-center shadow-soft">
          <BrainCircuit size={17} className="text-panel" />
        </div>
        <span className="font-display text-[19px] tracking-tight text-ink">DocuMind</span>
      </div>

      <div className="flex-1 max-w-xl mx-auto">
        <div className="flex items-center gap-2 rounded-full bg-panel-deep/50 border border-border-soft px-4 py-2 transition-colors focus-within:border-moss/50">
          <Search size={15} className="text-ink-faint shrink-0" />
          <input
            placeholder="Search documents, conversations…"
            className="w-full bg-transparent text-sm text-ink placeholder:text-ink-faint outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <button
          aria-label="Notifications"
          className="relative h-9 w-9 rounded-full flex items-center justify-center text-ink-soft transition-all duration-200 hover:bg-panel-deep hover:text-ink active:scale-95"
        >
          <Bell size={17} />
          <span className="absolute top-2 right-2.5 h-1.5 w-1.5 rounded-full bg-brass" />
        </button>

        <button
          aria-label="Toggle theme"
          onClick={() => setDark((d) => !d)}
          className="h-9 w-9 rounded-full flex items-center justify-center text-ink-soft transition-all duration-200 hover:bg-panel-deep hover:text-ink active:scale-95"
        >
          {dark ? <Moon size={16} /> : <Sun size={16} />}
        </button>

        <button className="h-9 w-9 rounded-full overflow-hidden shadow-soft ring-2 ring-transparent transition-all duration-200 hover:ring-brass/50 active:scale-95">
          <div className="h-full w-full bg-gradient-to-br from-moss to-brass flex items-center justify-center text-panel text-xs font-semibold">
            {initials}
          </div>
        </button>
      </div>
    </header>
  )
}
