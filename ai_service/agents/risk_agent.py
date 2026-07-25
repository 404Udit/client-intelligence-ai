"""
Risk Agent
Identifies clinical safety concerns, drop-out signals, and severe symptoms requiring attention.
"""

from agents.base_agent import BaseAgent

class RiskAgent(BaseAgent):
    """
    Generates risk flags and severity assessments.
    """

    def __init__(self):
        super().__init__("risk.txt")

    def extract(self, conversation_context: str) -> dict:
        return self.run(conversation_context)
