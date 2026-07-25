"""
Barrier Agent
Identifies lifestyle, environmental, or psychological barriers preventing client progress.
"""

from agents.base_agent import BaseAgent

class BarrierAgent(BaseAgent):
    """
    Identifies key barriers (travel, busy work, low motivation, exams, etc.)
    """

    def __init__(self):
        super().__init__("barrier.txt")

    def extract(self, conversation_context: str) -> dict:
        return self.run(conversation_context)
