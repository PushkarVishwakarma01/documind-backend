import { useEffect, useRef } from 'react'
import { BrainCircuit } from 'lucide-react'
import MessageBubble, { TypingIndicator } from './MessageBubble'
import PromptChips from './PromptChips'

export default function ChatArea({ messages, isTyping, onPromptSelect }) {
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, isTyping])

  const isEmpty = messages.length === 0

  return (
    <div className="flex-1 overflow-y-auto scrollbar-thin">
      {isEmpty ? (
        <div className="h-full flex flex-col items-center justify-center gap-5 px-6 text-center">
          <div className="h-14 w-14 rounded-2xl bg-moss flex items-center justify-center shadow-lifted fade-slide-in">
            <BrainCircuit size={26} className="text-panel" />
          </div>
          <div className="fade-slide-in" style={{ animationDelay: '80ms' }}>
            <h1 className="font-display text-2xl text-ink mb-1.5">DocuMind</h1>
            <p className="text-ink-soft text-[15px]">
              Ask questions about your resumes, job descriptions, and notes.
            </p>
          </div>
          <div style={{ animationDelay: '140ms' }} className="fade-slide-in">
            <PromptChips onSelect={onPromptSelect} />
          </div>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto px-6 py-8 space-y-6">
          {messages.map((m) => (
            <MessageBubble key={m.id} message={m} />
          ))}
          {isTyping && <TypingIndicator />}
          <div ref={bottomRef} />
        </div>
      )}
    </div>
  )
}
