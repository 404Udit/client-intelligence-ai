# Assumptions, Limitations, and Future Roadmap

This document outlines key engineering assumptions, current design limitations, and future improvements.

---

## 📌 Key Assumptions

1. **Input Format**: Input conversations consist of sequential dialogue turns between a health coach and a client, or plain text notes.
2. **Groq API / LLM Availability**: The system assumes access to a valid LLM API key (`GROQ_API_KEY` or `OPENAI_API_KEY`).
3. **Information Grounding**: The client dialogue is treated as the primary source of truth. Unconfirmed inferences (like Engagement Level) are explicitly tagged as `"AI Inference"`.

---

## ⚠️ Current Limitations

1. **Stateless Processing**: Each analysis request processes a single conversation session. Historical multi-week trends across multiple check-ins are not currently stored in a persistent database.
2. **File Size Limits**: File uploads are capped at 10MB per document in Express `multer`.
3. **Single LLM Provider per Run**: All agents currently share the same configured LLM provider from `llm.py`.

---

## 🚀 Future Roadmap & Improvements

1. **Persistent Database**: Add PostgreSQL / Prisma to store past client reports and visualize longitudinal progress charts across weeks.
2. **Agent-Specific Model Routing**: Allow routing light tasks (like conversation parsing) to smaller/faster models (`llama-3.1-8b-instant`) while reserving larger models (`llama-3.3-70b-versatile` or `gpt-4o`) for complex reviewer scrubbing.
3. **RAG Integration**: Integrate vector database (Qdrant / Chroma) containing clinical nutrition guidelines to enrich Coach Recommendations with medical research citations.
