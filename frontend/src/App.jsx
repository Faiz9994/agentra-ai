import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'

// Pages
import Home from '@/pages/Home'
import Login from '@/pages/Login'
import Agents from '@/pages/Agents'
import CreateAgent from '@/pages/CreateAgent'
import Integration from '@/pages/Integration'

// Features & Redux Actions
import { AgentraLogo } from '@/components/AgentraLogo'
import { me } from '@/features/auth'
import { getAllAgents } from '@/features/agent'
import { setUserData } from '@/redux/userSlice'
import {
  setAgents,
  setAgentsLoading,
} from '@/redux/agentSlice'

const App = () => {
  const dispatch = useDispatch()
  const [loading, setLoading] = useState(true)

  // Access user authentication state from Redux
  const { userData } = useSelector((state) => state.user)

  // 1. Check existing login session on application load
  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const user = await me()

        if (user && (user._id || user.email)) {
          dispatch(setUserData(user))
        } else {
          dispatch(setUserData(null))
        }
      } catch (error) {
        console.log(
          'User not logged in or session expired:',
          error?.response?.data?.message
        )

        dispatch(setUserData(null))
      } finally {
        setLoading(false)
      }
    }

    fetchCurrentUser()
  }, [dispatch])

  // 2. Fetch user's AI Agents when logged in
  useEffect(() => {
    if (!userData) return

    const fetchAgents = async () => {
      dispatch(setAgentsLoading(true))

      try {
        const data = await getAllAgents()

        if (Array.isArray(data)) {
          dispatch(setAgents(data))
        }
      } catch (error) {
        console.error('Error fetching agents in App:', error)
      } finally {
        dispatch(setAgentsLoading(false))
      }
    }

    fetchAgents()
  }, [userData, dispatch])

  // Show fallback loading spinner while checking initial auth status
  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background text-foreground">
        <div className="bento-card flex items-center gap-3.5 px-5 py-3.5">
          <AgentraLogo className="size-8 animate-pulse" />
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-foreground">
              Agentra
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">
              Initializing workspace...
            </span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Main Workspace Route (Protected) */}
        <Route
          path="/"
          element={
            userData ? <Home /> : <Navigate to="/login" replace />
          }
        />

        {/* Login Page Route */}
        <Route
          path="/login"
          element={
            !userData ? <Login /> : <Navigate to="/" replace />
          }
        />

        {/* My Agents Dashboard Route */}
        <Route
          path="/agents"
          element={
            userData ? <Agents /> : <Navigate to="/login" replace />
          }
        />

        {/* Create Agent Builder Route */}
        <Route
          path="/create-agent"
          element={
            userData ? <CreateAgent /> : <Navigate to="/login" replace />
          }
        />

        {/* Integrations Route */}
        <Route
          path="/integrations"
          element={
            userData ? <Integration /> : <Navigate to="/login" replace />
          }
        />

        {/* Catch-all Fallback Route */}
        <Route
          path="*"
          element={
            <Navigate to={userData ? '/' : '/login'} replace />
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App