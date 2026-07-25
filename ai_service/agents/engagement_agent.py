"""
Engagement Agent
Infers client engagement level (High, Medium, Low) based on participation and follow-through.
Always classified as 'AI Inference'.
"""

from agents.base_agent import BaseAgent

class EngagementAgent(BaseAgent):
    """
    Infers client engagement level.
    """

    def __init__(self):
        super().__init__("engagement.txt")

    def extract(self, conversation_context: str) -> dict:
        result = self.run(conversation_context)
        if isinstance(result, dict):
            result["informationType"] = "AI Inference"
        return result
