import { createSlice } from '@reduxjs/toolkit'

// Initial state for managing agents and selection
const initialState = {
  agents: null,          // Holds the array of created agents
  selectedAgent: '',     // Holds the currently active agent name
  agentsLoading: false,  // Tracks fetching/loading state
}

const agentSlice = createSlice({
  name: 'agent',
  initialState,
  reducers: {
    // 1. Set the complete list of agents fetched from the backend
    setAgents: (state, action) => {
      state.agents = action.payload
    },

    // Add a newly created agent to the local Redux state
    addAgent: (state, action) => {
      if (state.agents) {
        state.agents = [action.payload, ...state.agents]
      } else {
        state.agents = [action.payload]
      }
    },

    // 2. Set the currently selected agent name for chat routing
    setSelectedAgent: (state, action) => {
      state.selectedAgent = action.payload
    },

    // 3. Set the loading indicator status for agent fetching operations
    setAgentsLoading: (state, action) => {
      state.agentsLoading = action.payload
    },

    // 4. Remove a deleted agent from the local Redux state array by ID
    setDelete: (state, action) => {
      const id = action.payload

      if (state.agents) {
        const removed = state.agents.find(
          (agent) => (agent._id || agent.id) === id
        )
        state.agents = state.agents.filter(
          (agent) => (agent._id || agent.id) !== id
        )
        if (removed && state.selectedAgent === removed.name) {
          state.selectedAgent = ''
        }
      }
    },
  },
})

// Export Reducer Action Creators
export const {
  setAgents,
  addAgent,
  setSelectedAgent,
  setAgentsLoading,
  setDelete,
} = agentSlice.actions

// Export Reducer for Store Registration
export default agentSlice.reducer