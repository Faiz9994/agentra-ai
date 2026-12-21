# Agentra

**Your AI. Your Agents. Your Workspace.**

Agentra is a full-stack AI agent workspace that allows users to create, customize, manage, and interact with intelligent AI agents.

Unlike a traditional chatbot, Agentra lets users build specialized agents with custom instructions, knowledge bases, and tool permissions. Powered by LangGraph and the Model Context Protocol (MCP), agents can reason, use external tools, and execute tasks through conversational interactions.

---

## Features

- **Google Authentication:** Secure Google Sign-In using Firebase Authentication, Firebase Admin SDK, and HTTP-only JWT cookies.
- **Custom AI Agent Builder:** Create and manage personalized AI agents with custom names, system instructions, knowledge bases, and tool permissions.
- **Dual Chat Modes:**
  - **Default Assistant:** Stateful general-purpose AI assistant powered by LangGraph.
  - **Custom Agent Chat:** Dedicated LangGraph workflows for individual agents with tool-calling capabilities and persistent conversation checkpoints.
- **MCP Integration:** Model Context Protocol integration with a local STDIO server that exposes web search functionality.
- **Web Search:** Search the web using Tavily through MCP tools.
- **Multiple LLM Providers:** Google Gemini as the primary provider with Groq as a fallback.
- **Conversation Memory:** Maintain conversational context using LangGraph checkpointing.
- **Modern Interface:** Responsive React interface with Tailwind CSS, light/dark themes, Markdown rendering, and interactive UI components.

---

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React 19, Vite |
| Styling | Tailwind CSS v4, Base UI |
| State Management | Redux Toolkit |
| Routing | React Router |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Authentication | Firebase, Firebase Admin, JWT |
| AI Orchestration | LangChain, LangGraph |
| LLM Providers | Google Gemini, Groq |
| Tool Integration | Model Context Protocol (MCP) |
| Web Search | Tavily |
| HTTP Client | Axios |

---

## Project Structure

```text
ai-agents/
│
├── backend/
│   ├── config/           # Database and Firebase configuration
│   ├── controllers/      # Authentication, agent and chat logic
│   ├── middleware/       # Authentication middleware
│   ├── models/           # MongoDB schemas
│   ├── routes/           # API routes
│   ├── mcp/              # MCP server and client integration
│   ├── utils/            # LLM factory and LangGraph workflows
│   └── index.js          # Backend entry point
│
├── frontend/
│   ├── public/           # Static assets
│   └── src/
│       ├── components/   # Reusable UI components
│       ├── features/     # API integration and services
│       ├── hooks/        # Custom React hooks
│       ├── pages/        # Application pages
│       └── redux/        # Redux store and slices
│
└── README.md
```

---

## Getting Started

### Prerequisites

Make sure you have the following installed or configured:

- Node.js (v20 or later recommended)
- npm
- MongoDB database
- Firebase project with Google Authentication enabled
- Google Gemini API key and/or Groq API key
- Tavily API key for web search

### 1. Clone the Repository

```bash
git clone https://github.com/Faiz9994/agentra-ai.git
cd agentra-ai
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory:

```env
PORT=8000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

GEMINI_API_KEY=your_gemini_api_key
GROQ_API_KEY=your_groq_api_key
TAVILY_API_KEY=your_tavily_api_key
```

Configure your Firebase Admin SDK credentials using a securely stored service account JSON file. Do not commit this file to GitHub.

Start the backend:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:8000
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend` directory:

```env
VITE_FIREBASE_API_KEY=your_firebase_web_api_key
VITE_SERVER_URL=http://localhost:8000
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/login` | Authenticate user and set JWT cookie |
| GET | `/api/auth/logout` | Log out user |
| GET | `/api/auth/me` | Get authenticated user |

### AI Agents

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/agent/create` | Create a custom agent |
| GET | `/api/agent/all` | Get user's agents |
| GET | `/api/agent/:id` | Get a specific agent |
| DELETE | `/api/agent/:id` | Delete an agent |

### Chat

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/chat/chat` | Chat with the default assistant |
| POST | `/api/chat/agent-chat` | Chat with a custom AI agent |

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend server status |

---

## Environment Variables

The application requires API credentials and service configuration to operate.

| Variable | Location | Purpose |
|---|---|---|
| `MONGODB_URI` | Backend | MongoDB connection |
| `JWT_SECRET` | Backend | JWT authentication |
| `GEMINI_API_KEY` | Backend | Gemini API access |
| `GROQ_API_KEY` | Backend | Groq API access |
| `TAVILY_API_KEY` | Backend | Web search |
| `VITE_FIREBASE_API_KEY` | Frontend | Firebase authentication |
| `VITE_SERVER_URL` | Frontend | Backend API URL |

---

## Security

- Authentication tokens are stored in HTTP-only cookies.
- Firebase ID tokens are verified on the backend.
- Protected API routes require authentication.
- API keys and service account credentials should remain outside version control.
- Configure production CORS, cookie security, and environment variables before deployment.

---

## Future Improvements

- Additional MCP tools and integrations.
- More LLM provider options.
- Advanced agent workflows and planning.
- Agent execution history and monitoring.
- File uploads and document-based knowledge retrieval.
- Deployment and production scalability improvements.

---

## Author

**Mohammad Faiz**

B.Tech Computer Science & Engineering

GitHub: [@Faiz9994](https://github.com/Faiz9994)

---

*Agentra — From intelligent conversations to intelligent actions.*