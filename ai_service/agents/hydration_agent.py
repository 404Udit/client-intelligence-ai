"""
Hydration Agent
Extracts daily water intake, hydration habits, and fluid balance.
"""

from agents.base_agent import BaseAgent

class HydrationAgent(BaseAgent):
    """
    Extracts hydration habits and quotes.
    """

    def __init__(self):
        super().__init__("hydration.txt")

    def extract(self, conversation_context: str) -> dict:
        return self.run(conversation_context)
