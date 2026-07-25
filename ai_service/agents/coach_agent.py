"""
Coach Recommendation Agent
Generates 3 to 5 personalized, evidence-grounded next action steps for health coach check-in.
"""

from agents.base_agent import BaseAgent

class CoachRecommendationAgent(BaseAgent):
    """
    Generates actionable coaching recommendations based on extracted intelligence.
    """

    def __init__(self):
        super().__init__("coach.txt")

    def extract(self, combined_context: str) -> dict:
        return self.run(combined_context)
