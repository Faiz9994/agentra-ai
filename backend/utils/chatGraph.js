import 'dotenv/config'
import {
  StateGraph,
  START,
  END,
  MessagesAnnotation,
} from '@langchain/langgraph'
import { MemorySaver } from '@langchain/langgraph-checkpoint'
import { createChatModel, getRecentMessages } from './llm.js'

// 1. Initialize LLM Model (Gemini if GEMINI_API_KEY is set, otherwise Groq)
const model = createChatModel()

// 2. Initialize LangGraph's in-memory checkpointer
const checkpointer = new MemorySaver()

// 3. Chat Node Execution Function
const chatNode = async (state) => {
  const recentMessages = getRecentMessages(state.messages, 8)

  const response = await model.invoke(recentMessages)

  return {
    messages: [response],
  }
}

// 4. Construct LangGraph Workflow
const workflow = new StateGraph(MessagesAnnotation)
  .addNode('chatNode', chatNode)
  .addEdge(START, 'chatNode')
  .addEdge('chatNode', END)

// 5. Compile State Graph with the checkpointer
const chatGraph = workflow.compile({ checkpointer })

export default chatGraph