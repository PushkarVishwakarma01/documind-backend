import { useState, useRef } from 'react'
import { Paperclip, ArrowUp, FileText, X } from 'lucide-react'

export default function ChatInput({ onSend, onAttach, disabled }) {
  const [value, setValue] = useState('')
  const [attachedFile, setAttachedFile] = useState(null)
  const textareaRef = useRef(null)
  const fileInputRef = useRef(null)

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = value.trim()
    if ((!trimmed && !attachedFile) || disabled) return

    if (attachedFile) {
      onAttach?.(attachedFile)
      setAttachedFile(null)
    }
    if (trimmed) {
      onSend(trimmed)
      setValue('')
    }
    if (textareaRef.current) textareaRef.current.style.height = 'auto'
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  function handleInput(e) {
    setValue(e.target.value)
    e.target.style.height = 'auto'
    e.target.style.height = `${Math.min(e.target.scrollHeight, 160)}px`
  }

  function handleAttachClick() {
    fileInputRef.current?.click()
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0]
    if (file) setAttachedFile(file)
    // reset so selecting the same file again still fires onChange
    e.target.value = ''
  }

  function removeAttachedFile() {
    setAttachedFile(null)
  }

  return (
    <div>
      {attachedFile && (
        <div className="fade-slide-in mb-2 flex items-center gap-2 rounded-xl border border-border-soft bg-panel px-3 py-2 text-sm text-ink-soft shadow-soft w-fit">
          <FileText size={14} className="text-brass shrink-0" />
          <span className="truncate max-w-[220px]">{attachedFile.name}</span>
          <button
            type="button"
            onClick={removeAttachedFile}
            aria-label="Remove attached file"
            className="ml-1 h-5 w-5 rounded-full flex items-center justify-center text-ink-faint transition-colors duration-150 hover:bg-panel-deep hover:text-ink"
          >
            <X size={12} />
          </button>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="flex items-end gap-2 rounded-3xl border border-border bg-panel px-3 py-2.5 shadow-lifted transition-shadow duration-200 focus-within:shadow-xl"
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.txt,.md,.doc,.docx"
          onChange={handleFileChange}
          className="hidden"
        />

        <button
          type="button"
          onClick={handleAttachClick}
          aria-label="Attach a document"
          className="mb-1 h-8 w-8 shrink-0 rounded-full flex items-center justify-center text-ink-soft transition-all duration-200 hover:bg-panel-deep hover:text-ink active:scale-90"
        >
          <Paperclip size={17} />
        </button>

        <textarea
          ref={textareaRef}
          rows={1}
          value={value}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          placeholder="Ask anything about your documents..."
          className="flex-1 resize-none bg-transparent py-1.5 text-[15px] text-ink placeholder:text-ink-faint outline-none max-h-40"
        />

        <button
          type="submit"
          disabled={(!value.trim() && !attachedFile) || disabled}
          aria-label="Send message"
          className="mb-1 h-9 w-9 shrink-0 rounded-full flex items-center justify-center bg-moss text-panel shadow-soft transition-all duration-200 enabled:hover:bg-moss-soft enabled:active:scale-90 disabled:opacity-40"
        >
          <ArrowUp size={17} />
        </button>
      </form>
    </div>
  )
}
