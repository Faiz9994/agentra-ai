import path from 'path'
import { fileURLToPath } from 'url'
import { McpServer } from '@modelcontextprotocol/server'
import { StdioServerTransport } from '@modelcontextprotocol/server/stdio'
import { z } from 'zod'
import { TavilySearchAPIWrapper } from '@langchain/tavily'
import dotenv from 'dotenv'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
dotenv.config({ path: path.resolve(__dirname, '../.env'), quiet: true })

// 1. Initialize Tavily Web Search Client
const tvly = new TavilySearchAPIWrapper({
  tavilyApiKey: process.env.TAVILY_API_KEY,
})

// 2. Instantiate MCP Server Instance
const server = new McpServer({
  name: 'Automate AI',
  version: '1.0.0',
})

// 3. Register "web_search" Tool on the MCP Server
server.registerTool(
  'web_search',
  {
    description: 'Search the web for current information, tutorials, news',
    inputSchema: z.object({
      query: z.string().describe('The search query to look up on the web'),
    }),
  },
  async ({ query }) => {
    try {
      // Execute Tavily search query with compact payload to keep token usage low
      const searchResult = await tvly.rawResults({
        query,
        searchDepth: 'basic',
        maxResults: 3,
      })

      const compactResults = (searchResult?.results || []).map((item) => ({
        title: item.title,
        url: item.url,
        snippet:
          typeof item.content === 'string'
            ? item.content.slice(0, 350)
            : '',
      }))

      // Return concise MCP content format
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              compactResults.length > 0
                ? { query, results: compactResults }
                : searchResult
            ),
          },
        ],
      }
    } catch (error) {
      console.error('Web search tool execution error:', error)

      return {
        content: [
          {
            type: 'text',
            text: 'Web search failed',
          },
        ],
      }
    }
  }
)

// 4. Connect Transport & Start Server
const main = async () => {
  try {
    const transport = new StdioServerTransport()

    await server.connect(transport)

    // Log to stderr so stdout remains clean for MCP JSON-RPC frames
    console.error('MCP Server started successfully')
  } catch (error) {
    console.error('MCP Server Error:', error)
    process.exit(1)
  }
}

main()
