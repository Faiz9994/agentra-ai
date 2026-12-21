import React from 'react'
import { Globe, Mail, Calendar, Share2 } from 'lucide-react'
import { AppShell } from '@/components/AppShell'

const INTEGRATIONS = [
  {
    id: 'web_search',
    name: 'Web Search (Tavily)',
    description: 'Real-time web search executed through the Agentra MCP server.',
    status: 'Active',
    icon: Globe,
  },
  {
    id: 'read_email',
    name: 'Read Email',
    description: 'Inspect and summarize incoming mailbox messages.',
    status: 'Planned',
    icon: Mail,
  },
  {
    id: 'send_email',
    name: 'Send Email',
    description: 'Draft and dispatch outbound email notifications.',
    status: 'Planned',
    icon: Mail,
  },
  {
    id: 'google_calendar',
    name: 'Google Calendar',
    description: 'Schedule events and inspect calendar availability.',
    status: 'Planned',
    icon: Calendar,
  },
  {
    id: 'instagram_post',
    name: 'Instagram Post',
    description: 'Publish scheduled content updates via social integration.',
    status: 'Planned',
    icon: Share2,
  },
]

function Integration() {
  return (
    <AppShell headerSubtitle="MCP // Integrations">
      <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-8 sm:py-8">
        <div className="mx-auto max-w-4xl space-y-5">
          <div className="bento-card p-6">
            <span className="font-mono text-[11px] font-medium tracking-widest uppercase text-muted-foreground">
              MCP Connectors
            </span>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Integrations
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Tools available for binding inside your custom AI agents.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {INTEGRATIONS.map((item) => {
              const Icon = item.icon
              const isActive = item.status === 'Active'

              return (
                <div
                  key={item.id}
                  className="bento-card flex flex-col justify-between p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="grid size-10 place-items-center rounded-xl border border-border bg-muted text-foreground">
                      <Icon className="size-5" />
                    </div>
                    <span
                      className={`rounded-lg px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                        isActive
                          ? 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                          : 'border border-border bg-muted text-muted-foreground'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <div className="mt-4">
                    <h2 className="text-base font-semibold tracking-tight text-foreground">
                      {item.name}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-border pt-3 font-mono text-[11px] text-muted-foreground">
                    tool_id: {item.id}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </main>
    </AppShell>
  )
}

export default Integration
