import { FolderOpen } from 'lucide-react'

export default function DocumentButton({ selectedCount, onClick, open }) {
  const label =
    selectedCount > 0 ? `${selectedCount} Selected` : 'Documents'

  return (
    <div className="group relative">
      <button
        onClick={onClick}
        className={`flex items-center gap-2 rounded-full border shadow-soft px-3.5 py-2.5 transition-all duration-200 ease-out hover:shadow-lifted active:scale-95 ${
          open
            ? 'bg-moss border-moss text-panel'
            : 'bg-panel border-border text-ink-soft hover:text-ink hover:border-moss/40'
        }`}
      >
        <FolderOpen size={16} className={open ? 'text-panel' : 'text-brass'} />
        <span
          className={`overflow-hidden whitespace-nowrap text-sm font-medium transition-all duration-200 ease-out ${
            selectedCount > 0
              ? 'max-w-[120px] opacity-100'
              : 'max-w-0 opacity-0 group-hover:max-w-[110px] group-hover:opacity-100'
          }`}
        >
          {label}
        </span>
      </button>

      {selectedCount > 0 && !open && (
        <div className="pointer-events-none absolute bottom-full right-0 mb-2 w-max max-w-[220px] rounded-lg bg-ink text-panel text-xs px-3 py-2 opacity-0 shadow-lifted transition-all duration-200 group-hover:opacity-100 group-hover:-translate-y-1">
          Grounding this chat in your selected documents
        </div>
      )}
    </div>
  )
}
