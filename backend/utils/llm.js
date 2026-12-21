import 'dotenv/config'
import { ChatGoogleGenerativeAI } from '@langchain/google-genai'
import { ChatGroq } from '@langchain/groq'

/**
 * Creates the primary chat model.
 * Uses Gemini (250k TPM free tier) when GEMINI_API_KEY is set,
 * and falls back to Groq when only GROQ_API_KEY is configured.
 */
export const createChatModel = () => {
  const geminiKey = process.env.GEMINI_API_KEY?.trim()

  if (geminiKey) {
    return new ChatGoogleGenerativeAI({
      apiKey: geminiKey,
      model: process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
    })
  }

  return new ChatGroq({
    apiKey: process.env.GROQ_API_KEY,
    model: process.env.GROQ_MODEL || 'openai/gpt-oss-120b',
  })
}

/**
 * Slices recent conversation history starting cleanly on a human turn
 * so Gemini/Groq never receive a mid-turn AIMessage or orphaned ToolMessage.
 */
export const getRecentMessages = (messages, limit = 8) => {
  if (!Array.isArray(messages) || messages.length === 0) return []

  let startIdx = Math.max(0, messages.length - limit)
  while (startIdx > 0 && messages[startIdx]._getType?.() !== 'human') {
    startIdx -= 1
  }
  while (
    startIdx < messages.length &&
    messages[startIdx]._getType?.() !== 'human'
  ) {
    startIdx += 1
  }
  return messages.slice(startIdx)
}

export default createChatModel
