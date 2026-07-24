import { useState, useMemo } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, Folder, FileText, Check, X } from 'lucide-react'

export default function DocumentDrawer({ open, onClose, documents, selectedIds, onApply }) {
  const [query, setQuery] = useState('')
  const [draftSelected, setDraftSelected] = useState(selectedIds)

  const filtered = useMemo(
    () => documents.filter((d) => d.name.toLowerCase().includes(query.toLowerCase())),
    [documents, query]
  )

  const collections = useMemo(() => {
    const names = new Set(documents.map((d) => d.collectionName).filter(Boolean))
    return [...names]
  }, [documents])

  function toggle(id) {
    setDraftSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  function handleApply() {
    onApply(draftSelected)
    onClose()
  }

  function handleCancel() {
    setDraftSelected(selectedIds)
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleCancel}
            className="fixed inset-0 z-40 bg-ink/20 backdrop-blur-[2px]"
          />

          <motion.aside
            key="drawer"
            initial={{ x: 380, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 380, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="fixed right-4 top-4 bottom-4 z-50 w-[360px] rounded-2xl border border-border bg-panel/95 backdrop-blur-md shadow-drawer flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between px-5 pt-5 pb-3">
              <h2 className="font-display text-lg text-ink">Documents</h2>
              <button
                onClick={handleCancel}
                className="h-7 w-7 rounded-full flex items-center justify-center text-ink-soft transition-all duration-150 hover:bg-panel-deep hover:text-ink active:scale-90"
              >
                <X size={15} />
              </button>
            </div>

            <div className="px-5 pb-3">
              <div className="flex items-center gap-2 rounded-xl bg-panel-deep/60 border border-border-soft px-3 py-2 focus-within:border-moss/50 transition-colors">
                <Search size={14} className="text-ink-faint shrink-0" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search documents"
                  className="w-full bg-transparent text-sm text-ink placeholder:text-ink-faint outline-none"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto scrollbar-thin px-3">
              {documents.length === 0 ? (
                <p className="px-3 py-6 text-center text-sm text-ink-faint">
                  No documents yet — attach one from the chat input to get started.
                </p>
              ) : (
                <ul className="space-y-0.5 px-2">
                  {filtered.map((doc) => {
                    const checked = draftSelected.includes(doc.id)
                    return (
                      <li key={doc.id}>
                        <button
                          onClick={() => toggle(doc.id)}
                          className="w-full flex items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-colors duration-150 hover:bg-panel-deep/60"
                        >
                          <span
                            className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-md border transition-all duration-150 ${
                              checked
                                ? 'bg-moss border-moss'
                                : 'border-border-soft bg-panel'
                            }`}
                          >
                            {checked && <Check size={12} className="text-panel" strokeWidth={3} />}
                          </span>
                          <FileText size={14} className="shrink-0 text-brass" />
                          <span className="truncate text-sm text-ink-soft">{doc.name}</span>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              )}

              {collections.length > 0 && (
                <div className="mt-4 px-2">
                  <p className="px-1 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-faint">
                    Collections
                  </p>
                  <ul className="space-y-0.5">
                    {collections.map((name) => (
                      <li key={name}>
                        <button
                          onClick={() => setQuery(name)}
                          className="w-full flex items-center gap-2 rounded-xl px-2.5 py-2 text-sm text-ink-soft text-left transition-colors duration-150 hover:bg-panel-deep/60 hover:text-ink"
                        >
                          <Folder size={14} className="opacity-70" />
                          {name}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="border-t border-border-soft px-5 py-4 space-y-3">
              <p className="text-xs text-ink-faint transition-all duration-200">
                Selected: <span className="text-ink font-medium">{draftSelected.length}</span> document
                {draftSelected.length === 1 ? '' : 's'}
              </p>
              <div className="flex gap-2">
                <button
                  onClick={handleApply}
                  className="flex-1 rounded-xl bg-moss text-panel text-sm font-medium py-2.5 shadow-soft transition-all duration-200 hover:bg-moss-soft active:scale-[0.98]"
                >
                  Apply
                </button>
                <button
                  onClick={handleCancel}
                  className="flex-1 rounded-xl border border-border text-ink-soft text-sm font-medium py-2.5 transition-all duration-200 hover:bg-panel-deep active:scale-[0.98]"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
