import React from 'react'
import { Bot, Globe, Zap } from 'lucide-react'
import { AgentraLogo } from '@/components/AgentraLogo'
import { ThemeToggle } from '@/components/ThemeToggle'
import { LoginForm } from '@/components/login-form'

const HIGHLIGHTS = [
  {
    icon: Bot,
    title: 'Custom Agent Personas',
    desc: 'Configure instructions, knowledge context, and tool access per agent.',
  },
  {
    icon: Globe,
    title: 'MCP Tool Execution',
    desc: 'Connect real-time web search and modular capabilities via LangGraph.',
  },
  {
    icon: Zap,
    title: 'Stateful Conversations',
    desc: 'Switch seamlessly between your agents and the default assistant.',
  },
]

function Login() {
  return (
    <div className="flex min-h-screen w-full flex-col justify-between bg-background px-4 py-6 text-foreground sm:px-8">
      {/* Top Bar */}
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between">
        <div className="flex items-center gap-2.5">
          <AgentraLogo className="size-9" />
          <div className="flex items-baseline gap-1.5">
            <span className="text-base font-bold tracking-tight text-foreground">
              Agentra
            </span>
            <span className="rounded-md border border-border bg-card px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">
              AI
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <span className="hidden rounded-xl border border-border bg-card px-3 py-1.5 font-mono text-[11px] text-muted-foreground sm:inline-block">
            LangGraph + MCP
          </span>
        </div>
      </header>

      {/* Bento Grid Login */}
      <main className="mx-auto my-auto grid w-full max-w-5xl gap-4 py-10 lg:grid-cols-12">
        <div className="bento-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-muted px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              Agentra Runtime
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:leading-[1.15]">
              One structured command center for your AI agents.
            </h1>
            <p className="max-w-lg text-[15px] leading-relaxed text-muted-foreground">
              Design purpose-built assistants, bind real-time search tools, and run conversations in a clean bento workspace.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-border bg-muted/45 p-3.5"
                >
                  <div className="mb-2.5 grid size-8 place-items-center rounded-lg border border-border bg-card text-foreground">
                    <Icon className="size-4" />
                  </div>
                  <h2 className="text-xs font-semibold text-foreground">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        <div className="bento-card flex flex-col justify-center p-6 sm:p-8 lg:col-span-5">
          <LoginForm />
        </div>
      </main>

      {/* Footer */}
      <footer className="mx-auto flex w-full max-w-5xl items-center justify-between border-t border-border pt-4 font-mono text-[11px] text-muted-foreground">
        <span>Agentra Workspace</span>
        <span>Multi-Agent Orchestration</span>
      </footer>
    </div>
  )
}

export default Login
