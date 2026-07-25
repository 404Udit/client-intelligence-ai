# Prompt Engineering Workflow & Prompt Guide

This document details the prompt engineering design, extraction rules, confidence scoring, and anti-hallucination guardrails across all 11 system agents.

---

## 🎯 Prompt Philosophy

Every prompt in `ai_service/prompts/` enforces strict principles:
1. **Single Responsibility**: Each prompt focuses on exactly one domain.
2. **Ground-Truth Evidence Requirement**: Insights must be backed by exact verbatim quotes from the client dialogue.
3. **Structured Taxonomy**: Every finding must include:
   - `summary` (Clean textual synthesis)
   - `confidence` ("High" | "Medium" | "Low")
   - `informationType` ("Confirmed Fact" | "Client Reported" | "AI Inference" | "Missing / Unavailable")
   - `evidence` (Array of exact quote strings)
4. **Anti-Hallucination Fallback**: If information is absent in the source conversation, agents MUST return `"Missing / Unavailable"`.

---

## 🤖 Detailed Prompt Explanations

### 1. `conversation_parser.txt`
- **Goal**: Converts unstructured chat logs, emails, or call transcripts into structured JSON dialogue arrays `[ { speaker, timestamp, message } ]`.
- **Rules**: Preserves exact wording without altering meaning.

### 2. `nutrition.txt`
- **Goal**: Extracts reported food, meal timing, calorie targets, protein grams, skipped meals, and bingeing/overeating habits.
- **Evidence Rule**: Requires direct quotes mentioning foods or skipped meals.

### 3. `exercise.txt`
- **Goal**: Captures gym workouts, cardio, steps, walking, yoga, and physical activity frequency.
- **Evidence Rule**: Requires exact quotes referencing exercise duration or activity type.

### 4. `sleep.txt`
- **Goal**: Extracts sleep hours, bedtime/wake time consistency, insomnia symptoms, and night awakenings.
- **Evidence Rule**: Quotes stating sleep duration or morning fatigue.

### 5. `hydration.txt`
- **Goal**: Tracks water intake volume (liters/cups) and fluid habits.
- **Evidence Rule**: Quotes stating daily fluid intake.

### 6. `symptoms.txt`
- **Goal**: Identifies physical illness, soreness, pain, fatigue, anxiety, or stress symptoms.
- **Evidence Rule**: Direct quotes describing physical/mental state.

### 7. `engagement.txt`
- **Goal**: Infers client motivation, responsiveness, and follow-through.
- **Special Rule**: ALWAYS classified as `informationType: "AI Inference"` because engagement is an analytical interpretation.

### 8. `barrier.txt`
- **Goal**: Pinpoints obstacles like travel schedules, intense work hours, family duties, exams, or poor sleep disrupting progress.
- **Evidence Rule**: Quotations explicitly citing why goals were missed.

### 9. `risk.txt`
- **Goal**: Flags clinical or psychological safety concerns (extreme calorie restriction, drop-out signals, severe pain).
- **Output**: Generates `riskFlags` array with severity levels ("Low", "Medium", "High").

### 10. `coach.txt`
- **Goal**: Formulates 3 to 5 targeted coaching action steps for the next check-in.
- **Rule**: Every action step MUST explicitly reference findings extracted by previous agents.

### 11. `reviewer.txt`
- **Goal**: Final quality check & hallucination filter.
- **Scrubbing Rule**: Compares accumulated domain outputs against original raw text. Overrides unsupported assertions with `"Missing / Unavailable"`. Synthesizes overall `weeklySummary`.
