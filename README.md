# AI-Powered Client Intelligence Analyzer

A modular, 3-tier GenAI microservice application designed to analyze health coaching conversations, extract ground-truth evidence, infer client engagement, identify safety risks, and generate personalized coach recommendations.

---

## 🏛️ Architecture Overview

The system strictly follows a decoupled 3-tier microservice architecture:

```
client/  (React + TypeScript + TailwindCSS)  →  UI Only
   │
   ▼ POST /api/analyze (Text or File upload: TXT, PDF, DOCX, MD)
server/  (Node.js Express API)                →  File Text Extraction & Proxy
   │
   ▼ POST /analyze
ai_service/ (Python FastAPI)                 →  11-Agent Pipeline & LLM Wrapper
   │
   ▼
Groq API / OpenAI / Gemini / Claude           →  LLM Reasoning
```

### Responsibility Separation
- **React Frontend**: UI rendering, drag-and-drop file upload, editable text preview, interactive dashboard, human review buttons (Approve, Edit, Reject).
- **Node.js Express**: Accepts uploaded documents (TXT, PDF, DOCX, MD), extracts plain text, proxies plain conversation text to Python service.
- **Python FastAPI**: Runs multi-agent pipeline using Python class agents, `asyncio.gather()` parallel processing, and structured JSON output generation.
- **LLM Wrapper (`llm.py`)**: Centralized LLM gateway. Defaults to **Groq API** (`llama-3.3-70b-versatile`), switchable to OpenAI, Gemini, or Claude by editing a single environment variable.

---

## 📂 Folder Structure

```
c:\udit\acads\Project_intern_3\
├── client/                     # React Frontend (Vite + TypeScript + Tailwind)
│   ├── src/
│   │   ├── components/         # Navbar, UploadSection, Dashboard, InsightCard
│   │   ├── services/           # Axios API client
│   │   ├── types/              # TypeScript report schema types
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
│
├── server/                     # Node.js Express Backend
│   ├── controllers/            # analyzeController.js
│   ├── parsers/                # fileParser.js (TXT, PDF, DOCX, MD text extraction)
│   ├── routes/                 # analyzeRoutes.js
│   ├── package.json
│   └── server.js
│
├── ai_service/                 # Python FastAPI AI Service
│   ├── agents/                 # 11 Agent python classes (Parser, Nutrition, Sleep, etc.)
│   ├── prompts/                # 11 System prompt text files
│   ├── llm.py                  # Single LLM wrapper for Groq/OpenAI/Gemini
│   ├── orchestrator.py         # Multi-agent orchestrator with asyncio.gather()
│   ├── schemas.py              # Pydantic data schemas
│   ├── main.py                 # FastAPI server entry point
│   ├── requirements.txt
│   └── .env
│
├── shared/
│   └── report_schema.ts        # Unified JSON schema definition
│
├── README.md                   # System documentation & execution guide
├── PROMPT_WORKFLOW.md          # Comprehensive prompt explanations
├── ARCHITECTURE.md             # Visual diagrams & data flow
├── FAILURE_CASES.md            # Failure scenarios & mitigations
└── ASSUMPTIONS.md              # Limitations & roadmap
```

---

## 🚀 How to Run locally

### Prerequisites
- Node.js (v18+) & `npm`
- Python 3.10+
- Groq API Key (Free to get at [console.groq.com](https://console.groq.com))

---

### Step 1: Start Python AI Service

```bash
cd ai_service
pip install -r requirements.txt

# Configure your Groq API Key in .env
# GROQ_API_KEY=gsk_your_free_groq_api_key

python main.py
# Running on http://localhost:8000
```

---

### Step 2: Start Node.js Express Server

```bash
cd server
npm install
npm run dev
# Running on http://localhost:5000
```

---

### Step 3: Start React Frontend

```bash
cd client
npm install
npm run dev
# Running on http://localhost:3000
```

Open `http://localhost:3000` in your browser.

---

## 🔄 How to Change LLM Provider

All LLM calls funnel through `ai_service/llm.py`.

To switch providers, update `ai_service/.env`:

### Switch to OpenAI:
```env
LLM_PROVIDER=openai
OPENAI_API_KEY=sk-your_openai_key
OPENAI_MODEL=gpt-4o
```

### Switch to Groq (Default):
```env
LLM_PROVIDER=groq
GROQ_API_KEY=gsk_your_groq_key
GROQ_MODEL=llama-3.3-70b-versatile
```

No agent code or frontend logic needs to change.

---

## ➕ How to Add a New Agent

1. Create a prompt file in `ai_service/prompts/new_agent.txt`.
2. Create an agent class in `ai_service/agents/new_agent.py` extending `BaseAgent`.
3. Register the agent in `ai_service/orchestrator.py`.
4. Include the output in `shared/report_schema.ts` and `client/src/components/Dashboard.tsx`.

---

## 🌐 API Endpoints

### Express Backend (`http://localhost:5000`)
- `POST /api/parse-file`: Upload TXT, PDF, DOCX, or MD file -> returns `{ text: string, filename: string }`.
- `POST /api/analyze`: Body `{ conversation: string }` -> proxies request to Python service and returns full report JSON.

### Python FastAPI Service (`http://localhost:8000`)
- `GET /health`: Returns service health status.
- `POST /analyze`: Body `{ conversation: string }` -> executes multi-agent pipeline and returns JSON report.
