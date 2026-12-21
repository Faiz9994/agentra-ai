import API from '@/api' // Pre-configured Axios instance

/**
 * 1. Default Fallback Chatbot API
 * Sends a message to the default LangGraph chatbot
 * with MongoDB memory checkpointer.
 *
 * @param {Object} payload - { message }
 */
export const chatApi = async ({ message }) => {
  try {
    const { data } = await API.post('/api/chat/chat', {
      message,
    })

    return data
  } catch (error) {
    console.error('Chat API Error:', error)
    throw error
  }
}

/**
 * 2. Agent-Specific Chat API
 * Sends a message along with the selected agent name
 * to trigger its custom tools and LangGraph workflow.
 *
 * @param {Object} payload - { message, agent }
 */
export const agentChatApi = async ({ message, agent }) => {
  try {
    const { data } = await API.post('/api/chat/agent-chat', {
      message,
      agent,
    })

    return data
  } catch (error) {
    console.error('Agent Chat API Error:', error)
    throw error
  }
}