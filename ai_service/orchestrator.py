"""
Multi-Agent Orchestrator
Executes the multi-agent pipeline using Python's asyncio.gather() for parallel execution of domain agents.

Pipeline:
1. Parse Conversation (ConversationParserAgent)
2. Parallel Domain Extraction (Nutrition, Exercise, Sleep, Hydration, Symptoms via asyncio.gather)
3. Sequential Contextual Extraction (Engagement, Barrier, Risk, Coach Recommendations)
4. Final Review & Ground-Truth Verification (ReviewerAgent)
"""

import asyncio
import logging
import json
from datetime import datetime

from agents.conversation_parser import ConversationParserAgent
from agents.nutrition_agent import NutritionAgent
from agents.exercise_agent import ExerciseAgent
from agents.sleep_agent import SleepAgent
from agents.hydration_agent import HydrationAgent
from agents.symptoms_agent import SymptomsAgent
from agents.engagement_agent import EngagementAgent
from agents.barrier_agent import BarrierAgent
from agents.risk_agent import RiskAgent
from agents.coach_agent import CoachRecommendationAgent
from agents.reviewer_agent import ReviewerAgent

logger = logging.getLogger("MultiAgentOrchestrator")

class AgentOrchestrator:
    """
    Coordinates execution of all 11 agents in the multi-agent system.
    """

    def __init__(self):
        self.parser_agent = ConversationParserAgent()
        self.nutrition_agent = NutritionAgent()
        self.exercise_agent = ExerciseAgent()
        self.sleep_agent = SleepAgent()
        self.hydration_agent = HydrationAgent()
        self.symptoms_agent = SymptomsAgent()
        self.engagement_agent = EngagementAgent()
        self.barrier_agent = BarrierAgent()
        self.risk_agent = RiskAgent()
        self.coach_agent = CoachRecommendationAgent()
        self.reviewer_agent = ReviewerAgent()

    async def analyze_conversation(self, raw_text: str) -> dict:
        """
        Executes the full multi-agent pipeline on the raw conversation text.
        """
        logger.info("Starting Multi-Agent Pipeline Analysis...")

        # Step 1: Parse Conversation into structured messages
        parsed_messages = self.parser_agent.parse(raw_text)
        formatted_messages_str = json.dumps(parsed_messages, indent=2)

        # Step 2: Parallel Execution of Independent Domain Agents
        logger.info("Executing Stage 1 parallel domain agents via asyncio.gather()...")
        
        loop = asyncio.get_event_loop()
        nutrition_task = loop.run_in_executor(None, self.nutrition_agent.extract, formatted_messages_str)
        exercise_task = loop.run_in_executor(None, self.exercise_agent.extract, formatted_messages_str)
        sleep_task = loop.run_in_executor(None, self.sleep_agent.extract, formatted_messages_str)
        hydration_task = loop.run_in_executor(None, self.hydration_agent.extract, formatted_messages_str)
        symptoms_task = loop.run_in_executor(None, self.symptoms_agent.extract, formatted_messages_str)

        nutrition_res, exercise_res, sleep_res, hydration_res, symptoms_res = await asyncio.gather(
            nutrition_task, exercise_task, sleep_task, hydration_task, symptoms_task
        )

        stage1_findings = {
            "nutrition": nutrition_res,
            "exercise": exercise_res,
            "sleep": sleep_res,
            "hydration": hydration_res,
            "symptoms": symptoms_res
        }

        # Step 3: Sequential Processing (Contextual Agents relying on stage 1 findings)
        logger.info("Executing Stage 2 sequential agents (Engagement, Barriers, Risks, Recommendations)...")
        combined_stage1_context = f"PARSED CONVERSATION:\n{formatted_messages_str}\n\nDOMAIN FINDINGS:\n{json.dumps(stage1_findings, indent=2)}"

        engagement_res = self.engagement_agent.extract(combined_stage1_context)
        barrier_res = self.barrier_agent.extract(combined_stage1_context)
        risk_res = self.risk_agent.extract(combined_stage1_context)

        stage2_context = f"{combined_stage1_context}\n\nRISKS & BARRIERS:\n{json.dumps({'barriers': barrier_res, 'risks': risk_res}, indent=2)}"
        coach_res = self.coach_agent.extract(stage2_context)

        all_findings = {
            **stage1_findings,
            "engagement": engagement_res,
            "barriers": barrier_res,
            "risks": risk_res,
            "recommendations": coach_res
        }

        # Step 4: Final Review & Ground-Truth Verification
        logger.info("Executing Stage 3 Reviewer Agent for validation & hallucination scrubbing...")
        final_report = self.reviewer_agent.review(raw_text, all_findings)

        # Attach execution metadata
        final_report["metadata"] = {
            "parsedMessageCount": len(parsed_messages),
            "processedAt": datetime.utcnow().isoformat() + "Z",
            "llmModelUsed": "Groq / Llama 3.3 70B Versatile"
        }

        return final_report
