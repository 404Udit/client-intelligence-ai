# System Failure Cases & Mitigations

This document outlines three key failure scenarios, their root causes, and how the multi-agent system mitigates them.

---

## 💥 Failure Scenario 1: Hallucinated Insights Without Dialogue Evidence

### Problem:
An LLM might invent details not present in the input text (e.g. claiming a client slept 8 hours when sleep was never mentioned in the chat log).

### Mitigation Strategy:
1. **Prompt Guardrails**: Every domain agent prompt explicitly forbids hallucination and requires exact verbatim quote evidence in an `evidence` string array.
2. **Reviewer Agent Scrubbing**: The final `ReviewerAgent` receives both the original raw text and accumulated findings. If evidence is empty or missing, the Reviewer overrides the section:
   - Sets `summary` to `"Missing / Unavailable"`
   - Sets `confidence` to `"Low"`
   - Sets `informationType` to `"Missing / Unavailable"`
   - Sets `evidence` to `[]`

---

## 💥 Failure Scenario 2: Malformed or Non-Dialogue Text Uploads

### Problem:
A user uploads an invalid file or a plain text document containing notes or recipes rather than a health coaching conversation.

### Mitigation Strategy:
1. **Robust Conversation Parser**: `ConversationParserAgent` parses non-standard dialogue gracefully without throwing runtime exceptions.
2. **Fallback Parsing**: If speaker tags are missing, it wraps text as a single speaker utterance (`{"speaker": "User", "timestamp": "N/A", "message": raw_text}`) and passes it forward.
3. **Information Type Classification**: Unmentioned domains are safely marked `"Missing / Unavailable"` without crashing the pipeline.

---

## 💥 Failure Scenario 3: LLM API Timeout or Rate Limit Errors

### Problem:
The LLM API (Groq or OpenAI) hits rate limits or experiences network latency during multi-agent processing.

### Mitigation Strategy:
1. **BaseAgent Exception Handler**: If an LLM call fails, `BaseAgent` catches the exception and returns a default safe JSON fallback instead of raising a 500 error.
2. **Timeout Settings**: Express controller sets a 2-minute request timeout for `/api/analyze` to handle heavy multi-agent workloads.
3. **Decoupled Architecture**: Frontend displays clear error alerts (`Analysis Request Error`) with retry options.
