import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Bot, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { AppShell } from '@/components/AppShell'
import { createAgent } from '@/features/agent'
import { addAgent } from '@/redux/agentSlice'

const AVAILABLE_TOOLS = [
  'web_search',
  'read_email',
  'send_email',
  'google_calendar',
  'instagram_post',
]

const CreateAgent = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [instructions, setInstructions] = useState('')
  const [knowledgeBase, setKnowledgeBase] = useState('')
  const [tools, setTools] = useState([])
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const toggleTool = (e, toolName) => {
    e.preventDefault()

    setTools((prevTools) =>
      prevTools.includes(toolName)
        ? prevTools.filter((t) => t !== toolName)
        : [...prevTools, toolName]
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!name.trim() || !instructions.trim() || loading) return

    setLoading(true)
    setErrorMsg('')

    try {
      const res = await createAgent({
        name: name.trim(),
        instructions: instructions.trim(),
        knowledgeBase: knowledgeBase.trim(),
        tools,
      })

      if (res) {
        dispatch(addAgent(res))
      }
      navigate('/agents')
    } catch (error) {
      console.error('Error creating agent:', error)
      setErrorMsg(
        error?.response?.data?.message ||
          'Failed to create agent. Please check your inputs.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <AppShell headerSubtitle="Builder // Create Agent">
      <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-8 sm:py-8">
        <div className="mx-auto w-full max-w-2xl space-y-5">
          {/* Header Bento Card */}
          <div className="bento-card p-6">
            <div className="mb-3 flex items-center gap-2.5">
              <div className="grid size-9 place-items-center rounded-xl border border-border bg-muted text-foreground">
                <Bot className="size-4" />
              </div>
              <span className="font-mono text-[11px] font-medium tracking-widest uppercase text-muted-foreground">
                Agent Configuration
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Create an Agent
            </h1>

            <p className="mt-1.5 text-sm text-muted-foreground">
              Define identity, behavioral directives, knowledge context, and tool access.
            </p>
          </div>

          {/* Form Bento Card */}
          <form
            onSubmit={handleSubmit}
            className="bento-card space-y-6 p-5 sm:p-7"
          >
            {errorMsg && (
              <div className="rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-2.5 text-xs text-red-600 dark:text-red-400">
                {errorMsg}
              </div>
            )}

            <div className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-xs font-semibold tracking-wide text-foreground"
                >
                  Agent Name
                </label>

                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Jarvis"
                  maxLength={100}
                  required
                  className="h-11 rounded-xl border-border bg-background text-sm text-foreground placeholder-muted-foreground focus-visible:border-foreground/40 focus-visible:ring-0"
                />
              </div>

              <div>
                <label
                  htmlFor="instructions"
                  className="mb-2 block text-xs font-semibold tracking-wide text-foreground"
                >
                  Instructions
                </label>

                <Input
                  id="instructions"
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="e.g. You are a personal assistant. Answer concisely..."
                  required
                  className="h-11 rounded-xl border-border bg-background text-sm text-foreground placeholder-muted-foreground focus-visible:border-foreground/40 focus-visible:ring-0"
                />
              </div>

              <div>
                <label
                  htmlFor="knowledgeBase"
                  className="mb-2 block text-xs font-semibold tracking-wide text-foreground"
                >
                  Knowledge Base
                </label>

                <Textarea
                  id="knowledgeBase"
                  value={knowledgeBase}
                  onChange={(e) => setKnowledgeBase(e.target.value)}
                  placeholder="Provide background context or factual knowledge for your agent..."
                  rows={4}
                  className="min-h-[115px] resize-y rounded-xl border-border bg-background text-sm leading-relaxed text-foreground placeholder-muted-foreground focus-visible:border-foreground/40 focus-visible:ring-0"
                />
              </div>
            </div>

            {/* Tools Bento List */}
            <div className="pt-1">
              <div className="mb-3 flex items-baseline justify-between">
                <h2 className="text-xs font-semibold tracking-wide text-foreground">
                  MCP Tools &amp; Capabilities
                </h2>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {tools.length} selected
                </span>
              </div>

              <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-muted/30">
                {AVAILABLE_TOOLS.map((tool) => {
                  const isSelected = tools.includes(tool)

                  return (
                    <button
                      key={tool}
                      type="button"
                      onClick={(e) => toggleTool(e, tool)}
                      className={`flex w-full items-center justify-between px-4 py-3 text-left text-xs transition ${
                        isSelected
                          ? 'bg-card font-semibold text-foreground'
                          : 'text-muted-foreground hover:bg-card/60 hover:text-foreground'
                      }`}
                    >
                      <span className="font-mono">{tool}</span>

                      <span
                        className={`grid size-4 place-items-center rounded-sm border ${
                          isSelected
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-input bg-background'
                        }`}
                      >
                        {isSelected && <Check className="size-3" />}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-border pt-5">
              <Button
                type="button"
                variant="ghost"
                onClick={() => navigate(-1)}
                className="rounded-xl text-xs text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                Cancel
              </Button>

              <Button
                type="submit"
                disabled={loading || !name.trim() || !instructions.trim()}
                className="rounded-xl bg-primary px-5 text-xs font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-40"
              >
                {loading ? 'Creating Agent...' : 'Create Agent'}
              </Button>
            </div>
          </form>
        </div>
      </main>
    </AppShell>
  )
}

export default CreateAgent
