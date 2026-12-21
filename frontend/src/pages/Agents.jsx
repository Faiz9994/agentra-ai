import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import {
  Bot,
  Search,
  Trash2,
  ArrowRight,
  Plus,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { AppShell } from '@/components/AppShell'
import { getAllAgents, deleteAgent } from '@/features/agent'
import {
  setAgents,
  setDelete,
  setSelectedAgent,
} from '@/redux/agentSlice'

const Agents = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { agents, selectedAgent } = useSelector((state) => state.agent)

  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    const fetchAgents = async () => {
      setLoading(true)
      setErrorMsg('')

      try {
        const res = await getAllAgents()

        if (Array.isArray(res)) {
          dispatch(setAgents(res))
        }
      } catch (error) {
        console.error('Error fetching agents:', error)
        setErrorMsg('Failed to load agents. Please refresh and try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchAgents()
  }, [dispatch])

  const query = search.trim().toLowerCase()

  const filteredAgents = agents?.filter((agent) => {
    const nameMatch = agent.name?.toLowerCase().includes(query)
    const instructionMatch = agent.instructions?.toLowerCase().includes(query)
    const kbMatch = agent.knowledgeBase?.toLowerCase().includes(query)

    return nameMatch || instructionMatch || kbMatch
  })

  const handleDelete = async (id, e) => {
    e.stopPropagation()

    try {
      await deleteAgent(id)
      dispatch(setDelete(id))
    } catch (error) {
      console.error('Error deleting agent:', error)
      setErrorMsg('Could not delete agent.')
    }
  }

  const handleSelectAgent = (agentName) => {
    dispatch(setSelectedAgent(agentName))
    navigate('/')
  }

  return (
    <AppShell headerSubtitle="Directory // My Agents">
      <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-8 sm:py-8">
        <div className="mx-auto max-w-5xl space-y-5">
          {/* Bento Header Tile */}
          <div className="bento-card flex flex-col gap-5 p-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-[11px] font-medium tracking-widest uppercase text-muted-foreground">
                Agent Registry
              </span>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                My Agents
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Deploy, inspect, and switch between your custom AI workforce.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search agents..."
                  className="h-10 rounded-xl border-border bg-background pl-9 pr-3 text-xs text-foreground placeholder-muted-foreground focus-visible:border-foreground/40 focus-visible:ring-0"
                />
              </div>

              <Button
                onClick={() => navigate('/create-agent')}
                className="h-10 gap-1.5 rounded-xl bg-primary px-4 text-xs font-semibold text-primary-foreground transition hover:opacity-90"
              >
                <Plus className="size-4" />
                <span>Create Agent</span>
              </Button>
            </div>
          </div>

          {errorMsg && (
            <div className="rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-2.5 text-xs text-red-600 dark:text-red-400">
              {errorMsg}
            </div>
          )}

          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              {loading
                ? 'Loading agents...'
                : `Showing ${filteredAgents?.length || 0} ${
                    filteredAgents?.length === 1 ? 'agent' : 'agents'
                  }`}
            </p>
          </div>

          {/* Bento Grid of Agents */}
          {loading && !agents ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="bento-card h-56 animate-pulse p-5"
                />
              ))}
            </div>
          ) : filteredAgents && filteredAgents.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredAgents.map((agent) => {
                const agentId = agent._id || agent.id
                const isActive = selectedAgent === agent.name

                return (
                  <div
                    key={agentId}
                    className={`bento-card group flex min-h-56 flex-col justify-between p-5 transition ${
                      isActive
                        ? 'border-foreground/40 ring-1 ring-foreground/20'
                        : 'hover:border-foreground/25'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="grid size-10 place-items-center rounded-xl border border-border bg-muted text-foreground">
                        <Bot className="size-5" />
                      </div>

                      <button
                        type="button"
                        onClick={(e) => handleDelete(agentId, e)}
                        className="rounded-lg p-2 text-muted-foreground transition hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400"
                        title="Delete Agent"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>

                    <div className="my-4">
                      <div className="flex items-center gap-2">
                        <h2 className="truncate text-base font-semibold tracking-tight text-foreground">
                          {agent.name}
                        </h2>
                        {isActive && (
                          <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-700 dark:text-emerald-400">
                            Active
                          </span>
                        )}
                      </div>

                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                        {agent.instructions ||
                          'No explicit instructions defined.'}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-border pt-3.5">
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {agent.tools?.length || 0} tools
                      </span>

                      <Button
                        onClick={() => handleSelectAgent(agent.name)}
                        variant="ghost"
                        size="sm"
                        className="h-8 gap-1.5 rounded-xl px-2.5 text-xs font-semibold text-foreground hover:bg-muted"
                      >
                        <span>{isActive ? 'Open Chat' : 'Use Agent'}</span>
                        <ArrowRight className="size-3.5" />
                      </Button>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="bento-card flex min-h-72 flex-col items-center justify-center border-dashed p-8 text-center">
              <div className="mb-4 grid size-12 place-items-center rounded-2xl border border-border bg-muted text-foreground">
                <Bot className="size-6" />
              </div>

              <h2 className="text-base font-semibold text-foreground">
                {search ? 'No agents found' : 'No agents yet'}
              </h2>

              <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-muted-foreground">
                {search
                  ? 'Try searching with another agent name or instruction keyword.'
                  : 'Create your first AI agent to start building automations.'}
              </p>

              {!search && (
                <Button
                  onClick={() => navigate('/create-agent')}
                  className="mt-5 gap-1.5 rounded-xl bg-primary text-xs font-semibold text-primary-foreground hover:opacity-90"
                >
                  <Plus className="size-4" />
                  <span>Create Your First Agent</span>
                </Button>
              )}
            </div>
          )}
        </div>
      </main>
    </AppShell>
  )
}

export default Agents
