"""
Sleep Agent
Extracts sleep duration, quality, bedtime, wake time, and insomnia issues.
"""

from agents.base_agent import BaseAgent

class SleepAgent(BaseAgent):
    """
    Extracts sleep insights and supporting evidence.
    """

    def __init__(self):
        super().__init__("sleep.txt")

    def extract(self, conversation_context: str) -> dict:
        return self.run(conversation_context)
