import { useState } from 'react'
import {
  Plus,
  Search,
  Settings,
  User,
  LogOut,
  MessageSquare,
} from 'lucide-react'

export default function Sidebar({ chatHistory, activeChatId, onSelectChat, onNewChat, user, onLogout }) {
  const [query, setQuery] = useState('')

  const filteredGroups = Object.entries(chatHistory).map(([group, chats]) => [
    group,
    chats.filter((c) => c.title.toLowerCase().includes(query.toLowerCase())),
  ])

  return (
    <aside className="hidden md:flex w-[280px] shrink-0 flex-col bg-panel paper-grain border-r border-border">
      <div className="p-4 pb-3">
        <button
          onClick={onNewChat}
          className="group w-full flex items-center justify-center gap-2 rounded-2xl bg-moss text-panel font-medium py-2.5 shadow-soft transition-all duration-200 hover:bg-moss-soft hover:shadow-lifted active:scale-[0.98]"
        >
          <Plus size={18} className="transition-transform duration-200 group-hover:rotate-90" />
          New Chat
        </button>
      </div>

      <div className="px-4 pb-2">
        <div className="flex items-center gap-2 rounded-xl bg-panel-deep/60 border border-border-soft px-3 py-2 focus-within:border-moss/50 transition-colors">
          <Search size={15} className="text-ink-faint shrink-0" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search conversations"
            className="w-full bg-transparent text-sm text-ink placeholder:text-ink-faint outline-none"
          />
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto scrollbar-thin px-3 py-2 space-y-5">
        {filteredGroups.map(([group, chats]) =>
          chats.length ? (
            <div key={group}>
              <p className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-faint">
                {group}
              </p>
              <ul className="space-y-0.5">
                {chats.map((chat) => {
                  const active = chat.id === activeChatId
                  return (
                    <li key={chat.id} className="relative">
                      {active && (
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-1 rounded-full bg-brass transition-all duration-300" />
                      )}
                      <button
                        onClick={() => onSelectChat(chat.id)}
                        className={`w-full flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-left transition-all duration-200 ${
                          active
                            ? 'bg-panel-deep text-ink font-medium shadow-soft'
                            : 'text-ink-soft hover:bg-panel-deep/60 hover:text-ink'
                        }`}
                      >
                        <MessageSquare size={14} className="shrink-0 opacity-70" />
                        <span className="truncate">{chat.title}</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ) : null
        )}
      </nav>

      <div className="p-4 pt-2 border-t border-border-soft space-y-3">
        <div>
          <div className="flex items-center justify-between text-[11px] text-ink-soft mb-1.5">
            <span>Storage</span>
            <span>4.2 / 18 GB</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-panel-deep overflow-hidden">
            <div className="h-full w-[23%] rounded-full bg-gradient-to-r from-moss to-brass transition-all duration-500" />
          </div>
        </div>

        {user && (
          <p className="px-1 text-xs text-ink-faint truncate">{user.name} · {user.email}</p>
        )}

        <div className="space-y-0.5">
          <SidebarFooterLink icon={Settings} label="Settings" />
          <SidebarFooterLink icon={User} label="Profile" />
          <SidebarFooterLink icon={LogOut} label="Logout" onClick={onLogout} />
        </div>
      </div>
    </aside>
  )
}

function SidebarFooterLink({ icon: Icon, label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-2 rounded-xl px-3 py-1.5 text-sm text-ink-soft text-left transition-all duration-200 hover:bg-panel-deep/60 hover:text-ink"
    >
      <Icon size={14} className="opacity-70" />
      {label}
    </button>
  )
}
