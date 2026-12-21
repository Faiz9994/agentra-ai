import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { signOut } from 'firebase/auth'
import {
  Bot,
  ChevronDown,
  Check,
  LogOut,
  MessageSquare,
  Plus,
  Plug,
  Sparkles,
  Menu,
  X,
} from 'lucide-react'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { AgentraLogo } from '@/components/AgentraLogo'
import { ThemeToggle } from '@/components/ThemeToggle'
import { auth } from '@/firebase'
import { logout } from '@/features/auth'
import { setUserData } from '@/redux/userSlice'
import { setAgents, setSelectedAgent } from '@/redux/agentSlice'

const NAV_ITEMS = [
  { label: 'Workspace', path: '/', icon: MessageSquare },
  { label: 'My Agents', path: '/agents', icon: Bot },
  { label: 'Create Agent', path: '/create-agent', icon: Plus },
  { label: 'Integrations', path: '/integrations', icon: Plug },
]

export function AppShell({
  children,
  showAgentSwitcher = false,
  headerSubtitle,
}) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()

  const { userData } = useSelector((state) => state.user)
  const { agents, selectedAgent } = useSelector((state) => state.agent)

  const [mobileOpen, setMobileOpen] = useState(false)
  const [imgError, setImgError] = useState(false)

  const avatarSrc = userData?.profilePicture || userData?.photoURL
  const hasAvatar = Boolean(avatarSrc && !imgError)

  const firstName =
    userData?.name?.trim()?.split(/\s+/)?.[0] ||
    userData?.email?.split('@')?.[0] ||
    'User'

  const handleLogout = async () => {
    try {
      await logout()
      await signOut(auth).catch(() => {})
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      dispatch(setUserData(null))
      dispatch(setAgents(null))
      dispatch(setSelectedAgent(''))
      navigate('/login', { replace: true })
    }
  }

  const handleSelectAgent = (name) => {
    dispatch(setSelectedAgent(name))
    setMobileOpen(false)
    if (location.pathname !== '/') {
      navigate('/')
    }
  }

  const sidebarPanel = (
    <div className="flex h-full flex-col justify-between bg-sidebar p-3.5 text-sidebar-foreground">
      <div className="space-y-4">
        {/* Brand Bento Tile */}
        <div className="flex items-center justify-between rounded-xl border border-border bg-muted/50 px-2.5 py-2">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5"
          >
            <AgentraLogo className="size-8 shrink-0" />
            <div className="flex items-baseline gap-1.5">
              <span className="text-[15px] font-bold tracking-tight text-foreground">
                Agentra
              </span>
              <span className="rounded-md border border-border bg-card px-1.5 py-0.5 font-mono text-[9px] font-semibold tracking-wider uppercase text-muted-foreground">
                AI
              </span>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground md:hidden"
            aria-label="Close navigation"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Navigation Bento Section */}
        <div className="rounded-2xl border border-border bg-muted/35 p-2">
          <p className="px-2 pb-1.5 font-mono text-[10px] font-semibold tracking-widest uppercase text-muted-foreground">
            Navigate
          </p>
          <div className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-2.5 py-2 text-[13px] font-medium transition ${
                    isActive
                      ? 'bg-card text-foreground shadow-2xs ring-1 ring-border'
                      : 'text-muted-foreground hover:bg-card/70 hover:text-foreground'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="size-4" />
                    <span>{item.label}</span>
                  </span>
                  {item.path === '/agents' && Array.isArray(agents) && (
                    <span className="rounded-md border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                      {agents.length}
                    </span>
                  )}
                </Link>
              )
            })}
          </div>
        </div>

        {/* Quick Agent Switcher Bento Section */}
        <div className="rounded-2xl border border-border bg-muted/35 p-2">
          <p className="px-2 pb-1.5 font-mono text-[10px] font-semibold tracking-widest uppercase text-muted-foreground">
            Active Runtime
          </p>

          <button
            type="button"
            onClick={() => handleSelectAgent('')}
            className={`mb-1 flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-[13px] font-medium transition ${
              !selectedAgent
                ? 'bg-card text-foreground shadow-2xs ring-1 ring-border'
                : 'text-muted-foreground hover:bg-card/70 hover:text-foreground'
            }`}
          >
            <span className="flex items-center gap-2.5 truncate">
              <Sparkles className="size-3.5 shrink-0" />
              <span className="truncate">Default Assistant</span>
            </span>
            {!selectedAgent && (
              <span className="size-2 shrink-0 rounded-full bg-emerald-500" />
            )}
          </button>

          <div className="max-h-44 space-y-1 overflow-y-auto pr-0.5">
            {agents &&
              agents.map((ag) => {
                const isSelected = selectedAgent === ag.name
                return (
                  <button
                    key={ag._id || ag.name}
                    type="button"
                    onClick={() => handleSelectAgent(ag.name)}
                    className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-[13px] font-medium transition ${
                      isSelected
                        ? 'bg-card text-foreground shadow-2xs ring-1 ring-border'
                        : 'text-muted-foreground hover:bg-card/70 hover:text-foreground'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <Bot className="size-3.5 shrink-0" />
                      <span className="truncate">{ag.name}</span>
                    </span>
                    {isSelected && (
                      <span className="size-2 shrink-0 rounded-full bg-emerald-500" />
                    )}
                  </button>
                )
              })}
          </div>
        </div>
      </div>

      {/* Bottom Runtime Status Bento Tile */}
      <div className="rounded-xl border border-border bg-muted/40 px-3 py-2.5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
            MCP + LangGraph
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            Online
          </span>
        </div>
      </div>
    </div>
  )

  return (
    <div className="flex h-[100dvh] w-full overflow-hidden bg-background text-foreground">
      {/* Desktop Left Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-border md:block">
        {sidebarPanel}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] border-r border-border">
            {sidebarPanel}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Header */}
        <header className="z-30 grid h-14 shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-border bg-card/85 px-4 backdrop-blur-md sm:px-6">
          {/* Left Zone: Mobile menu + Brand */}
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-xl border border-border bg-card p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground md:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-4" />
            </button>

            <Link to="/" className="flex items-center gap-2 md:hidden">
              <AgentraLogo className="size-7" />
              <span className="hidden text-sm font-bold tracking-tight text-foreground sm:inline">
                Agentra
              </span>
            </Link>
          </div>

          {/* Center Zone: Default Assistant / Agent Switcher */}
          <div className="flex items-center justify-center">
            {showAgentSwitcher ? (
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button
                      variant="outline"
                      className="h-8 max-w-44 gap-2 rounded-xl border-border bg-background px-3 text-xs font-medium text-foreground hover:bg-accent sm:max-w-56"
                    />
                  }
                >
                  <span
                    className={`size-2 shrink-0 rounded-full ${
                      selectedAgent ? 'bg-emerald-500' : 'bg-zinc-400 dark:bg-zinc-500'
                    }`}
                  />
                  <span className="truncate">
                    {selectedAgent ? selectedAgent : 'Default Assistant'}
                  </span>
                  <ChevronDown className="size-3.5 shrink-0 text-muted-foreground" />
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="center"
                  className="w-64 rounded-2xl border border-border bg-popover p-1.5 text-popover-foreground shadow-xl"
                >
                  <div className="px-2.5 py-1.5 font-mono text-[10px] font-semibold tracking-widest uppercase text-muted-foreground">
                    Switch Agent
                  </div>
                  <DropdownMenuSeparator />

                  <DropdownMenuItem
                    onClick={() => handleSelectAgent('')}
                    className="flex cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-xs"
                  >
                    <span className="flex items-center gap-2">
                      <Sparkles className="size-3.5 text-muted-foreground" />
                      <span>Default Assistant</span>
                    </span>
                    {!selectedAgent && (
                      <Check className="size-3.5 text-emerald-500" />
                    )}
                  </DropdownMenuItem>

                  <DropdownMenuSeparator />

                  {agents && agents.length > 0 ? (
                    agents.map((ag) => (
                      <DropdownMenuItem
                        key={ag._id || ag.name}
                        onClick={() => handleSelectAgent(ag.name)}
                        className="flex cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-xs"
                      >
                        <span className="flex items-center gap-2 truncate">
                          <Bot className="size-3.5 shrink-0 text-muted-foreground" />
                          <span className="truncate">{ag.name}</span>
                        </span>
                        {selectedAgent === ag.name && (
                          <Check className="size-3.5 shrink-0 text-emerald-500" />
                        )}
                      </DropdownMenuItem>
                    ))
                  ) : (
                    <div className="px-2.5 py-2 text-center text-xs text-muted-foreground">
                      No custom agents yet
                    </div>
                  )}

                  <DropdownMenuSeparator />

                  <DropdownMenuItem
                    onClick={() => navigate('/create-agent')}
                    className="cursor-pointer gap-2 rounded-xl px-2.5 py-2 text-xs font-semibold"
                  >
                    <Plus className="size-3.5" />
                    <span>Create New Agent</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              headerSubtitle && (
                <span className="rounded-lg border border-border bg-muted/60 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                  {headerSubtitle}
                </span>
              )
            )}
          </div>

          {/* Right Zone: Theme Toggle beside User Profile */}
          <div className="flex items-center justify-end gap-2.5">
            <ThemeToggle />

            {/* Top-Right: User Profile (Picture if present + First Name) */}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex h-9 items-center gap-2 rounded-xl border border-border bg-background py-1 pl-1.5 pr-3 text-xs font-medium text-foreground transition hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                {hasAvatar ? (
                  <img
                    src={avatarSrc}
                    alt={firstName}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="size-6 rounded-lg object-cover ring-1 ring-border"
                  />
                ) : (
                  <span className="grid size-6 place-items-center rounded-lg bg-primary text-[11px] font-bold text-primary-foreground">
                    {firstName.charAt(0).toUpperCase()}
                  </span>
                )}
                <span className="max-w-28 truncate font-semibold tracking-tight text-foreground">
                  {firstName}
                </span>
                <ChevronDown className="size-3.5 text-muted-foreground" />
              </DropdownMenuTrigger>

              <DropdownMenuContent
                align="end"
                className="w-64 rounded-2xl border border-border bg-popover p-1.5 text-popover-foreground shadow-xl"
              >
                <div className="flex items-center gap-3 px-2.5 py-2.5">
                  {hasAvatar ? (
                    <img
                      src={avatarSrc}
                      alt={firstName}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="size-9 shrink-0 rounded-xl object-cover ring-1 ring-border"
                    />
                  ) : (
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-sm font-bold text-primary-foreground">
                      {firstName.charAt(0).toUpperCase()}
                    </span>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {userData?.name || firstName}
                    </p>
                    <p className="truncate font-mono text-[11px] text-muted-foreground">
                      {userData?.email}
                    </p>
                  </div>
                </div>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  onClick={() => navigate('/agents')}
                  className="cursor-pointer rounded-xl px-2.5 py-2 text-xs"
                >
                  <Bot className="mr-2 size-4 text-muted-foreground" />
                  <span>My Agents</span>
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={() => navigate('/integrations')}
                  className="cursor-pointer rounded-xl px-2.5 py-2 text-xs"
                >
                  <Plug className="mr-2 size-4 text-muted-foreground" />
                  <span>Integrations</span>
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  onClick={handleLogout}
                  className="cursor-pointer rounded-xl px-2.5 py-2 text-xs text-red-600 focus:bg-red-500/10 focus:text-red-600 dark:text-red-400 dark:focus:text-red-400"
                >
                  <LogOut className="mr-2 size-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page Body */}
        <div className="flex min-h-0 flex-1 flex-col">{children}</div>
      </div>
    </div>
  )
}

export default AppShell
