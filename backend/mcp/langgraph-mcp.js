import path from 'path'
import { fileURLToPath } from 'url'
import { MultiServerMCPClient } from '@langchain/mcp-adapters'

// 1. Resolve ES Module __dirname and __filename paths
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// 2. Construct absolute file path to server.js
const serverPath = path.join(__dirname, 'server.js')

let cachedClient = null
let cachedTools = null

/**
 * Initializes the MCP client adapter, connects to server.js
 * via STDIO transport, and fetches all registered tools
 * for binding to LangGraph agents.
 *
 * @returns {Promise<Array>} List of LangChain-compatible tools
 */
export const getMcpTools = async () => {
  if (cachedTools && cachedTools.length > 0) {
    return cachedTools
  }

  try {
    // 3. Instantiate MultiServerMCPClient connected to local server.js
    cachedClient = new MultiServerMCPClient({
      mcpServers: {
        automate: {
          transport: 'stdio', // Standard input/output process transport
          command: process.execPath, // Node.js execution binary path
          args: [serverPath], // Path to MCP server script
        },
      },
    })

    // 4. Retrieve converted LangChain tools from the MCP server
    cachedTools = await cachedClient.getTools()

    return cachedTools
  } catch (error) {
    console.error('Error fetching MCP tools:', error)
    cachedClient = null
    cachedTools = null
    return []
  }
}

export default getMcpTools