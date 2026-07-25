# System Architecture & Multi-Agent Flow

This document details the multi-tier microservice architecture, component data flow, and Python parallel agent orchestrator.

---

## 🏗️ 3-Tier System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    REACT FRONTEND (Client)                  │
│                     Vite + TypeScript + Tailwind            │
│  - Drag-and-drop file upload (TXT, PDF, DOCX, MD)           │
│  - Interactive text editor                                  │
│  - Intelligence Dashboard with Human Review Controls        │
└──────────────────────────────┬──────────────────────────────┘
                               │
                               │ HTTP POST /api/analyze
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                   EXPRESS API BACKEND (Server)              │
│                          Node.js                            │
│  - File text extraction (pdf-parse, mammoth, text decoder)  │
│  - Input validation & CORS management                        │
│  - Proxy to Python AI Service                               │
└──────────────────────────────┬──────────────────────────────┘
                               │
                               │ HTTP POST /analyze
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                  PYTHON FASTAPI AI SERVICE                  │
│                        ai_service/                          │
│  - Conversation Parser Agent                                │
│  - Stage 1: Parallel asyncio.gather() domain execution      │
│  - Stage 2: Sequential Contextual Agents (Barriers, Risks)  │
│  - Stage 3: Reviewer Agent (Scrubbing & Final JSON)         │
│  - Unified LLM Gateway (llm.py)                             │
└──────────────────────────────┬──────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                LLM PROVIDER (Groq / OpenAI)                 │
│                Llama 3.3 70B / GPT-4o                       │
└─────────────────────────────────────────────────────────────┘
```

---

## ⚡ Multi-Agent Pipeline Flow

```
                      Raw Conversation Text
                               │
                               ▼
                   [Conversation Parser Agent]
                               │
             Parsed Dialogue Array (speaker, timestamp, msg)
                               │
           ┌───────────────────┼───────────────────┐
           │                   │                   │
           ▼                   ▼                   ▼
    [Nutrition Agent]   [Exercise Agent]     [Sleep Agent]   ... (asyncio.gather)
           │                   │                   │
           └───────────────────┼───────────────────┘
                               │
                    Combined Domain Findings
                               │
            ┌──────────────────┴──────────────────┐
            ▼                                     ▼
    [Engagement Agent]                    [Barrier Agent]
            │                                     │
            └──────────────────┬──────────────────┘
                               │
                               ▼
                        [Risk Agent]
                               │
                               ▼
               [Coach Recommendation Agent]
                               │
                               ▼
                       [Reviewer Agent]
           (Validates evidence & scrubs hallucinations)
                               │
                               ▼
                       Final Report JSON
```

---

## ⏱️ Parallel Execution with `asyncio.gather()`

Independent extraction agents execute simultaneously in Python:

```python
# Stage 1: Run 5 independent domain agents in parallel
nutrition_res, exercise_res, sleep_res, hydration_res, symptoms_res = await asyncio.gather(
    nutrition_task,
    exercise_task,
    sleep_task,
    hydration_task,
    symptoms_task
)
```

This reduces overall pipeline latency from ~15 seconds to ~3 seconds when calling fast inference providers like Groq.
