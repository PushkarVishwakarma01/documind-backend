import { Sparkles } from 'lucide-react'
import MarkdownMessage from './MarkdownMessage'

export default function MessageBubble({ message }) {
  const isUser = message.role === 'user'

  if (isUser) {
    return (
      <div className="fade-slide-in flex justify-end">
        <div className="max-w-[70%] rounded-2xl rounded-tr-md bg-user-bubble px-4 py-2.5 text-[15px] text-ink shadow-soft">
          {message.content}
        </div>
      </div>
    )
  }

  return (
    <div className="fade-slide-in flex gap-3 max-w-[80%]">
      <div className="h-7 w-7 shrink-0 rounded-full bg-moss flex items-center justify-center mt-1 shadow-soft">
        <Sparkles size={13} className="text-panel" />
      </div>
      <div className="min-w-0 flex-1">
        <MarkdownMessage content={message.content} />
      </div>
    </div>
  )
}

export function TypingIndicator() {
  return (
    <div className="fade-slide-in flex gap-3">
      <div className="h-7 w-7 shrink-0 rounded-full bg-moss flex items-center justify-center mt-1 shadow-soft">
        <Sparkles size={13} className="text-panel" />
      </div>
      <div className="flex items-center gap-1.5 pt-2.5">
        <span className="h-1.5 w-1.5 rounded-full bg-ink-faint typing-dot" style={{ animationDelay: '0ms' }} />
        <span className="h-1.5 w-1.5 rounded-full bg-ink-faint typing-dot" style={{ animationDelay: '150ms' }} />
        <span className="h-1.5 w-1.5 rounded-full bg-ink-faint typing-dot" style={{ animationDelay: '300ms' }} />
      </div>
    </div>
  )
}
