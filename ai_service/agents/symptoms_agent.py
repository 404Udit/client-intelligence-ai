"""
Symptoms Agent
Extracts reported illness, fatigue, pain, stress, mood, and energy levels.
"""

from agents.base_agent import BaseAgent

class SymptomsAgent(BaseAgent):
    """
    Extracts physical symptoms and mental wellbeing notes.
    """

    def __init__(self):
        super().__init__("symptoms.txt")

    def extract(self, conversation_context: str) -> dict:
        return self.run(conversation_context)
