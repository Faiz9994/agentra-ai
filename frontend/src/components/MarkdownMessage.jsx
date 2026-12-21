import React, { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ArrowDown, Check, Copy, GitBranch } from 'lucide-react'

/**
 * Parses ASCII box/arrow flowcharts like:
 *   [ Triggers / Sources ]
 *          │
 *          ▼
 *   [ API Gateway ] (optional note)
 */
function parseFlowchartNodes(rawText) {
  const lines = rawText
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

  const hasVerticalFlow =
    lines.some((l) => /^[│|↓▼]+$/.test(l)) ||
    lines.filter((l) => /^\[[^\]]+\]/.test(l)).length >= 2

  if (!hasVerticalFlow) return null

  const nodes = []
  for (const line of lines) {
    // Skip pure connector lines
    if (/^[│|↓▼\-\s>]+$/.test(line)) continue

    // Match "[ Node Title ] (optional note)" or "[ Node Title ] - note"
    const bracketMatch = line.match(/^\[([^\]]+)\]\s*(.*)$/)
    if (bracketMatch) {
      const title = bracketMatch[1].trim()
      let note = bracketMatch[2]?.trim() || ''
      if (note.startsWith('(') && note.endsWith(')')) {
        note = note.slice(1, -1).trim()
      }
      nodes.push({ title, note })
      continue
    }

    // Fallback for plain "Step A -> Step B" lines inside a flowchart block
    if (line.includes('->') || line.includes('-->')) {
      const parts = line
        .split(/--+>|->/)
        .map((p) => p.replace(/^\[|\]$/g, '').trim())
        .filter(Boolean)
      for (const p of parts) {
        nodes.push({ title: p, note: '' })
      }
      continue
    }

    // If non-flowchart text lines dominate, bail out to standard code block
    return null
  }

  return nodes.length >= 2 ? nodes : null
}

function FlowchartBlock({ nodes }) {
  return (
    <div className="my-4 rounded-2xl border border-border bg-muted/35 p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between border-b border-border pb-2.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          <GitBranch className="size-3.5" />
          Flowchart
        </span>
        <span className="rounded-md border border-border bg-card px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
          {nodes.length} steps
        </span>
      </div>

      <div className="mx-auto flex max-w-lg flex-col items-center">
        {nodes.map((node, idx) => (
          <React.Fragment key={`${node.title}-${idx}`}>
            <div className="w-full rounded-xl border border-border bg-card px-4 py-3 shadow-2xs transition hover:border-foreground/25">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-lg border border-border bg-muted font-mono text-[10px] font-semibold text-foreground">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold leading-snug text-foreground">
                    {node.title}
                  </p>
                  {node.note && (
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {node.note}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {idx < nodes.length - 1 && (
              <div
                className="flex flex-col items-center py-1 text-muted-foreground"
                aria-hidden="true"
              >
                <div className="h-3 w-px bg-border" />
                <ArrowDown className="size-3.5" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}

function CodeBlock({ language, code }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // ignore
    }
  }

  return (
    <div className="my-3 overflow-hidden rounded-xl border border-border bg-muted/50">
      <div className="flex items-center justify-between border-b border-border bg-muted/80 px-3 py-1.5">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          {language || 'code'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground transition hover:bg-card hover:text-foreground"
        >
          {copied ? (
            <>
              <Check className="size-3 text-emerald-500" />
              Copied
            </>
          ) : (
            <>
              <Copy className="size-3" />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-foreground">
        <code>{code}</code>
      </pre>
    </div>
  )
}

export function MarkdownMessage({ content }) {
  return (
    <div className="space-y-2.5 text-[14px] leading-relaxed text-foreground">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="mt-4 mb-2 text-lg font-bold tracking-tight text-foreground first:mt-0">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="mt-4 mb-2 text-base font-bold tracking-tight text-foreground first:mt-0">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-3.5 mb-1.5 text-[15px] font-bold tracking-tight text-foreground first:mt-0">
              {children}
            </h3>
          ),
          h4: ({ children }) => (
            <h4 className="mt-3 mb-1 text-[14px] font-semibold text-foreground first:mt-0">
              {children}
            </h4>
          ),
          p: ({ children }) => (
            <p className="leading-relaxed text-foreground/95 [&:not(:last-child)]:mb-2">
              {children}
            </p>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-foreground">{children}</strong>
          ),
          em: ({ children }) => (
            <em className="italic text-muted-foreground">{children}</em>
          ),
          ul: ({ children }) => (
            <ul className="my-2 list-disc space-y-1.5 pl-5 text-foreground/95 marker:text-muted-foreground">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="my-2 list-decimal space-y-1.5 pl-5 text-foreground/95 marker:font-mono marker:text-xs marker:text-muted-foreground">
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className="leading-relaxed [&>p]:mb-1">{children}</li>
          ),
          hr: () => <hr className="my-4 border-border" />,
          blockquote: ({ children }) => (
            <blockquote className="my-3 rounded-r-xl border-l-2 border-foreground/30 bg-muted/50 px-3.5 py-2 text-sm text-muted-foreground">
              {children}
            </blockquote>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground underline decoration-muted-foreground/60 underline-offset-2 transition hover:decoration-foreground"
            >
              {children}
            </a>
          ),
          table: ({ children }) => (
            <div className="my-3 overflow-x-auto rounded-xl border border-border">
              <table className="w-full border-collapse text-left text-xs">
                {children}
              </table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="border-b border-border bg-muted/70 font-semibold text-foreground">
              {children}
            </thead>
          ),
          tr: ({ children }) => (
            <tr className="border-b border-border last:border-b-0">{children}</tr>
          ),
          th: ({ children }) => <th className="px-3 py-2">{children}</th>,
          td: ({ children }) => (
            <td className="px-3 py-2 text-muted-foreground">{children}</td>
          ),
          pre: ({ children }) => <>{children}</>,
          code: ({ className, children }) => {
            const raw = String(children).replace(/\n$/, '')
            const match = /language-(\w+)/.exec(className || '')
            const isBlock = Boolean(match) || raw.includes('\n')

            if (!isBlock) {
              return (
                <code className="rounded-md border border-border bg-muted px-1.5 py-0.5 font-mono text-[12px] text-foreground">
                  {children}
                </code>
              )
            }

            const language = match?.[1] || ''
            if (!language || language === 'text' || language === 'txt') {
              const flowNodes = parseFlowchartNodes(raw)
              if (flowNodes) {
                return <FlowchartBlock nodes={flowNodes} />
              }
            }

            return <CodeBlock language={language} code={raw} />
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}

export default MarkdownMessage
