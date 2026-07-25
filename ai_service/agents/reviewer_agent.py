"""
Reviewer Agent
Final QA & ground-truth reviewer agent.
Validates outputs from previous agents, strips ungrounded hallucinations, and generates final JSON report.
"""

from agents.base_agent import BaseAgent

class ReviewerAgent(BaseAgent):
    """
    Validates evidence, confidence, and informationType across all domain findings.
    Synthesizes weekly client summary and outputs final report.
    """

    def __init__(self):
        super().__init__("reviewer.txt")

    def review(self, raw_conversation: str, all_findings: dict) -> dict:
        combined_payload = f"RAW CONVERSATION:\n{raw_conversation}\n\nACCUMULATED FINDINGS:\n{all_findings}"
        return self.run(combined_payload)
