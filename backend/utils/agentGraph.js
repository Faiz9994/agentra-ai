import 'dotenv/config'
import {
  StateGraph,
  START,
  END,
  MessagesAnnotation,
} from '@langchain/langgraph'
import { ToolNode } from '@langchain/langgraph/prebuilt'
import { MemorySaver } from '@langchain/langgraph-checkpoint'
import { SystemMessage } from '@langchain/core/messages'
import { getMcpTools } from '../mcp/langgraph-mcp.js'
import { createChatModel, getRecentMessages } from './llm.js'

const llm = createChatModel()

const checkpointer = new MemorySaver()

export const createAgentGraph = async (agent, userId) => {
  const mcpTools = await getMcpTools()
  const allowedTools = mcpTools.filter(
    (tool) =>
      agent.tools?.some(
        (t) => tool.name === t || tool.name.endsWith(`_${t}`)
      ) || tool.name.includes('web_search')
  )
  const hasTools = allowedTools.length > 0
  const llmWithTools = hasTools ? llm.bindTools(allowedTools) : llm
  const systemPrompt = new SystemMessage(
    `You are an AI Agent named "${agent.name}".\nInstructions: ${agent.instructions || 'Assist the user with their tasks efficiently.'}\nKnowledge Base: ${agent.knowledgeBase || 'None provided.'}\nUser ID: ${userId}\n\nRules:\n1. Always adhere strictly to your instructions and knowledge base.\n2. Use tools whenever external data or action execution is required.\n3. Be clear, concise, and accurate in your responses.`
  )

  const chatNode = async (state) => {
    const recentMessages = getRecentMessages(state.messages, 8)
    const response = await llmWithTools.invoke([
      systemPrompt,
      ...recentMessages,
    ])
    return { messages: [response] }
  }

  if (!hasTools) {
    const workflow = new StateGraph(MessagesAnnotation)
      .addNode('chatNode', chatNode)
      .addEdge(START, 'chatNode')
      .addEdge('chatNode', END)

    return workflow.compile({ checkpointer })
  }

  const toolNode = new ToolNode(allowedTools)
  const routeAfterChat = (state) => {
    const lastMessage = state.messages[state.messages.length - 1]
    if (!lastMessage.tool_calls || lastMessage.tool_calls.length === 0) {
      return END
    }
    return 'tools'
  }

  const workflow = new StateGraph(MessagesAnnotation)
    .addNode('chatNode', chatNode)
    .addNode('tools', toolNode)
    .addEdge(START, 'chatNode')
    .addConditionalEdges('chatNode', routeAfterChat)
    .addEdge('tools', 'chatNode')

  return workflow.compile({ checkpointer })
}

export default createAgentGraph
