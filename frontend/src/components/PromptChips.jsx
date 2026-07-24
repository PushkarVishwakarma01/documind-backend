import { promptChips } from '../data/mockData'

export default function PromptChips({ onSelect }) {
  return (
    <div className="flex flex-wrap justify-center gap-2 max-w-lg">
      {promptChips.map((chip, i) => (
        <button
          key={chip}
          onClick={() => onSelect(chip)}
          style={{ animationDelay: `${i * 60}ms` }}
          className="fade-slide-in rounded-full border border-border bg-panel px-4 py-2 text-sm text-ink-soft shadow-soft transition-all duration-200 hover:border-moss/50 hover:text-ink hover:-translate-y-0.5 hover:shadow-lifted active:scale-95"
        >
          {chip}
        </button>
      ))}
    </div>
  )
}
