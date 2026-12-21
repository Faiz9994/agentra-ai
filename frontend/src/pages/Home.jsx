import React, { useState, useEffect, useRef } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import {
  Bot,
  Send,
  Sparkles,
  Copy,
  Check,
  ArrowUpRight,
  Plus,
  Plug,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { AppShell } from '@/components/AppShell'
import { AgentraLogo } from '@/components/AgentraLogo'
import { MarkdownMessage } from '@/components/MarkdownMessage'
import { chatApi, agentChatApi } from '@/features/chat'

const STARTER_PROMPTS = [
  {
    tag: 'Search',
    text: 'Search the web for the latest AI breakthroughs this week',
  },
  {
    tag: 'Draft',
    text: 'Draft a concise, professional project status update email',
  },
  {
    tag: 'Plan',
    text: 'Help me plan a productive architecture for an automation workflow',
  },
]

const Home = () => {
  const { userData } = useSelector((state) => state.user)
  const { agents, selectedAgent } = useSelector((state) => state.agent)

  const [messages, setMessages] = useState([])
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [copiedIndex, setCopiedIndex] = useState(null)

  const messagesEndRef = useRef(null)

  const firstName =
    userData?.name?.trim()?.split(/\s+/)?.[0] ||
    userData?.email?.split('@')?.[0] ||
    'there'

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const sendMessageText = async (rawText) => {
    const trimmed = rawText.trim()
    if (!trimmed || loading) return

    const userMsg = {
      role: 'user',
      content: trimmed,
    }

    setMessages((prev) => [...prev, userMsg])
    setMessage('')
    setLoading(true)

    try {
      let res

      if (selectedAgent) {
        res = await agentChatApi({
          message: userMsg.content,
          agent: selectedAgent,
        })
      } else {
        res = await chatApi({
          message: userMsg.content,
        })
      }

      const content =
        res?.response ||
        res?.answer ||
        res?.data?.response ||
        (typeof res === 'string' ? res : 'Response received.')

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content,
        },
      ])
    } catch (error) {
      console.error('Chat API Error:', error)

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            error?.response?.data?.message ||
            'Something went wrong processing your request.',
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e?.preventDefault()
    await sendMessageText(message)
  }

  const handleCopy = async (text, idx) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedIndex(idx)
      setTimeout(() => setCopiedIndex(null), 1500)
    } catch {
      // Clipboard unsupported
    }
  }

  return (
    <AppShell showAgentSwitcher>
      <section className="flex min-h-0 flex-1 flex-col">
        {/* Scrollable Message Canvas */}
        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-6">
          <div className="mx-auto max-w-3xl space-y-5">
            {messages.length === 0 ? (
              /* Bento Box Grid Empty State */
              <div className="py-6 sm:py-10">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-6">
                  {/* Hero Bento Tile */}
                  <div className="bento-card flex flex-col justify-between p-6 sm:col-span-4">
                    <div className="flex items-center gap-3">
                      <AgentraLogo className="size-10 shrink-0" />
                      <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-muted px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                        <span
                          className={`size-1.5 rounded-full ${
                            selectedAgent
                              ? 'bg-emerald-500'
                              : 'bg-zinc-400 dark:bg-zinc-500'
                          }`}
                        />
                        <span>
                          {selectedAgent
                            ? `Active: ${selectedAgent}`
                            : 'Default Assistant'}
                        </span>
                      </div>
                    </div>

                    <div className="mt-5">
                      <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                        Hello, {firstName}.
                      </h1>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {selectedAgent
                          ? `"${selectedAgent}" is loaded with its instructions, memory, and configured MCP tools.`
                          : 'Start a conversation below, switch to a custom agent, or build a new one.'}
                      </p>
                    </div>
                  </div>

                  {/* Quick Stats / Actions Bento Tile */}
                  <div className="bento-card flex flex-col justify-between p-5 sm:col-span-2">
                    <div>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                        Workspace
                      </span>
                      <p className="mt-1 text-2xl font-bold tracking-tight text-foreground">
                        {Array.isArray(agents) ? agents.length : 0}
                        <span className="ml-1.5 text-xs font-medium text-muted-foreground">
                          agents
                        </span>
                      </p>
                    </div>

                    <div className="mt-4 flex flex-col gap-2">
                      <Link
                        to="/create-agent"
                        className="inline-flex items-center justify-between rounded-xl bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition hover:opacity-90"
                      >
                        <span className="flex items-center gap-1.5">
                          <Plus className="size-3.5" />
                          Create Agent
                        </span>
                        <ArrowUpRight className="size-3.5" />
                      </Link>
                      <Link
                        to="/agents"
                        className="inline-flex items-center justify-between rounded-xl border border-border bg-muted/60 px-3 py-2 text-xs font-medium text-foreground transition hover:bg-accent"
                      >
                        <span className="flex items-center gap-1.5">
                          <Bot className="size-3.5" />
                          My Agents
                        </span>
                        <ArrowUpRight className="size-3.5 text-muted-foreground" />
                      </Link>
                      <Link
                        to="/integrations"
                        className="inline-flex items-center justify-between rounded-xl border border-border bg-muted/60 px-3 py-2 text-xs font-medium text-foreground transition hover:bg-accent"
                      >
                        <span className="flex items-center gap-1.5">
                          <Plug className="size-3.5" />
                          Connectors
                        </span>
                        <ArrowUpRight className="size-3.5 text-muted-foreground" />
                      </Link>
                    </div>
                  </div>

                  {/* Starter Prompt Bento Tiles */}
                  {STARTER_PROMPTS.map((item) => (
                    <button
                      key={item.text}
                      type="button"
                      onClick={() => sendMessageText(item.text)}
                      className="bento-card group flex flex-col justify-between p-4 text-left transition hover:border-foreground/30 hover:bg-accent/50 sm:col-span-2"
                    >
                      <div>
                        <span className="inline-block rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                          {item.tag}
                        </span>
                        <p className="mt-2.5 text-xs font-medium leading-relaxed text-foreground">
                          {item.text}
                        </p>
                      </div>
                      <span className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] text-muted-foreground transition group-hover:text-foreground">
                        Run prompt
                        <ArrowUpRight className="size-3" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              /* Chat Message Stream */
              messages.map((msg, index) => {
                const isUser = msg.role === 'user'

                if (isUser) {
                  return (
                    <div key={index} className="flex justify-end">
                      <div className="max-w-[82%] rounded-2xl rounded-tr-sm bg-primary px-4 py-3 text-[14px] font-medium leading-relaxed text-primary-foreground shadow-xs">
                        <div className="whitespace-pre-wrap">{msg.content}</div>
                      </div>
                    </div>
                  )
                }

                return (
                  <div key={index} className="flex items-start gap-3">
                    <div className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-xl border border-border bg-card text-foreground shadow-2xs">
                      {selectedAgent ? (
                        <Bot className="size-4" />
                      ) : (
                        <Sparkles className="size-4" />
                      )}
                    </div>

                    <div className="bento-card group min-w-0 flex-1 rounded-tl-sm px-4 py-3.5 text-[14px] leading-relaxed text-foreground">
                      <div className="mb-1.5 flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-semibold tracking-wider uppercase text-muted-foreground">
                          {selectedAgent || 'Agentra'}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(msg.content, index)}
                          className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground opacity-0 transition hover:bg-muted hover:text-foreground group-hover:opacity-100"
                          title="Copy response"
                        >
                          {copiedIndex === index ? (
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
                      <MarkdownMessage content={msg.content} />
                    </div>
                  </div>
                )
              })
            )}

            {loading && (
              <div className="flex items-start gap-3">
                <div className="grid size-8 shrink-0 place-items-center rounded-xl border border-border bg-card text-foreground">
                  <Sparkles className="size-4 animate-pulse" />
                </div>
                <div className="bento-card flex items-center gap-2.5 rounded-tl-sm px-4 py-3 text-xs font-medium text-muted-foreground">
                  <span className="size-1.5 animate-ping rounded-full bg-emerald-500" />
                  <span>Agentra is thinking...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Prompt Composer Bento Card */}
        <div className="px-4 pb-4 pt-2 sm:px-6 sm:pb-6">
          <form
            onSubmit={handleSubmit}
            className="bento-card mx-auto max-w-3xl p-2 transition focus-within:border-foreground/35 focus-within:ring-2 focus-within:ring-ring/15"
          >
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  selectedAgent
                    ? `Ask ${selectedAgent} anything...`
                    : 'Ask Agentra anything or trigger an action...'
                }
                className="flex-1 bg-transparent px-3 py-2.5 text-[14px] text-foreground placeholder-muted-foreground outline-none"
              />

              <Button
                type="submit"
                disabled={!message.trim() || loading}
                className="size-10 shrink-0 rounded-xl bg-primary text-primary-foreground transition hover:opacity-90 disabled:opacity-35"
              >
                <Send className="size-4" />
              </Button>
            </div>

            <div className="flex items-center justify-between px-3 pb-1 pt-1 text-[11px] text-muted-foreground">
              <span className="font-mono">
                Mode:{' '}
                <span className="font-medium text-foreground">
                  {selectedAgent || 'Default Assistant'}
                </span>
              </span>
              <span className="hidden font-mono sm:inline">Enter to send</span>
            </div>
          </form>
        </div>
      </section>
    </AppShell>
  )
}

export default Home
