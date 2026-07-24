import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

export default function MarkdownMessage({ content }) {
  return (
    <div className="prose-documind">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: (p) => <h1 className="font-display text-2xl text-ink mt-4 mb-2 first:mt-0" {...p} />,
          h2: (p) => <h2 className="font-display text-xl text-ink mt-4 mb-2 first:mt-0" {...p} />,
          h3: (p) => <h3 className="font-display text-lg text-ink mt-4 mb-1.5 first:mt-0" {...p} />,
          p: (p) => <p className="text-[15px] leading-7 text-ink-soft mb-3" {...p} />,
          strong: (p) => <strong className="text-ink font-semibold" {...p} />,
          ul: (p) => <ul className="list-disc pl-5 space-y-1 mb-3 text-[15px] text-ink-soft" {...p} />,
          ol: (p) => <ol className="list-decimal pl-5 space-y-1 mb-3 text-[15px] text-ink-soft" {...p} />,
          li: (p) => <li className="leading-6 marker:text-brass" {...p} />,
          a: (p) => (
            <a
              className="text-moss underline decoration-brass/50 underline-offset-2 hover:text-moss-soft"
              target="_blank"
              rel="noreferrer"
              {...p}
            />
          ),
          code: ({ inline, children, ...p }) =>
            inline ? (
              <code className="rounded-md bg-panel-deep px-1.5 py-0.5 font-mono text-[13px] text-moss-deep" {...p}>
                {children}
              </code>
            ) : (
              <code className="font-mono text-[13px] leading-relaxed" {...p}>
                {children}
              </code>
            ),
          pre: (p) => (
            <pre
              className="mb-3 overflow-x-auto rounded-xl border border-border-soft bg-panel-deep/60 p-4 shadow-soft"
              {...p}
            />
          ),
          table: (p) => (
            <div className="mb-3 overflow-x-auto rounded-lg border border-border-soft">
              <table className="w-full text-sm text-left" {...p} />
            </div>
          ),
          thead: (p) => <thead className="bg-panel-deep/60 text-ink" {...p} />,
          th: (p) => <th className="px-3 py-2 font-semibold border-b border-border-soft" {...p} />,
          td: (p) => <td className="px-3 py-2 border-b border-border-soft/60 text-ink-soft" {...p} />,
          blockquote: (p) => (
            <blockquote className="border-l-2 border-brass pl-3 italic text-ink-soft mb-3" {...p} />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
