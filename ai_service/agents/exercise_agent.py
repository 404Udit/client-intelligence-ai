"""
Exercise Agent
Extracts workouts, gym sessions, walking, steps, running, and physical activity.
"""

from agents.base_agent import BaseAgent

class ExerciseAgent(BaseAgent):
    """
    Extracts physical activity metrics and quotes.
    """

    def __init__(self):
        super().__init__("exercise.txt")

    def extract(self, conversation_context: str) -> dict:
        return self.run(conversation_context)
