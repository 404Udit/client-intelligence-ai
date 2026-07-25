"""
Nutrition Agent
Extracts meals, calories, protein, skipped meals, and diet habits.
"""

from agents.base_agent import BaseAgent

class NutritionAgent(BaseAgent):
    """
    Extracts nutrition findings from parsed conversation context.
    """

    def __init__(self):
        super().__init__("nutrition.txt")

    def extract(self, conversation_context: str) -> dict:
        return self.run(conversation_context)
