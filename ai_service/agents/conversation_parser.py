"""
Conversation Parser Agent
Parses raw conversation text into structured dialogue messages (speaker, timestamp, message).
"""

import json
from agents.base_agent import BaseAgent

class ConversationParserAgent(BaseAgent):
    """
    Parses unstructured text into a list of message objects.
    Shared with all downstream agents.
    """

    def __init__(self):
        super().__init__("conversation_parser.txt")

    def parse(self, raw_conversation: str) -> list:
        result = self.run(raw_conversation)
        if isinstance(result, dict) and "messages" in result:
            return result["messages"]
        elif isinstance(result, list):
            return result
        return [{"speaker": "User", "timestamp": "N/A", "message": raw_conversation}]
