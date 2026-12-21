import chatGraph from '../utils/chatGraph.js'
import { createAgentGraph } from '../utils/agentGraph.js'
import Agent from '../models/agent.model.js'

const extractTextContent = (content) => {
  if (typeof content === 'string') return content
  if (Array.isArray(content)) {
    return content
      .map((part) => (typeof part === 'string' ? part : part?.text || ''))
      .join('')
  }
  return ''
}

/**
 * 1. Default Fallback Chatbot Controller
 * Uses chatGraph with MongoDB memory checkpointer
 * when no specific agent is selected.
 */
export const chat = async (req, res) => {
  try {
    const { message } = req.body
    const userId = req.user._id // Extracted via protect middleware

    if (!message) {
      return res.status(400).json({
        message: 'Message is required',
      })
    }

    // Set User ID as the thread ID to persist conversation memory
    const threadId = userId.toString()

    // Invoke default LangGraph chat graph
    const data = await chatGraph.invoke(
      {
        messages: [{ role: 'user', content: message }],
      },
      {
        configurable: { thread_id: threadId },
      }
    )

    // Get the last AI response message from state
    const lastMessage = data.messages[data.messages.length - 1]

    return res.status(200).json({
      response: extractTextContent(lastMessage.content),
    })
  } catch (error) {
    console.error('Chat Controller Error:', error)

    return res.status(500).json({
      message: `Chat controller error: ${error.message}`,
    })
  }
}

/**
 * 2. Agent-Specific Chat Controller
 * Finds agent configuration from MongoDB, builds graph with tools,
 * and executes LangGraph workflow.
 */
export const agentChat = async (req, res) => {
  try {
    const { message, agent: agentName } = req.body
    const userId = req.user._id

    if (!message || !agentName) {
      return res.status(400).json({
        message: 'Message and Agent are required',
      })
    }

    // Find agent by name and owner in database
    const existingAgent = await Agent.findOne({ name: agentName, userId })

    if (!existingAgent) {
      return res.status(404).json({
        message: 'Agent Not Found',
      })
    }

    // Build agent graph with custom instructions, MCP tools, and user context
    const graph = await createAgentGraph(existingAgent, userId)

    // Set unique thread ID for agent instance memory
    const threadId = `${userId}_${existingAgent._id}`

    // Invoke agent graph workflow
    const result = await graph.invoke(
      {
        messages: [{ role: 'user', content: message }],
      },
      {
        configurable: { thread_id: threadId },
      }
    )

    // Extract AI response from output messages array
    const lastMessage = result.messages[result.messages.length - 1]

    return res.status(200).json({
      response: extractTextContent(lastMessage.content),
    })
  } catch (error) {
    console.error('Agent Chat Controller Error:', error)

    return res.status(500).json({
      message: `Agent chat controller error: ${error.message}`,
    })
  }
}