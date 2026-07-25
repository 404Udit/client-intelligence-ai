"""
Base Agent Class
Provides utility for loading system prompts and calling the LLM wrapper.
"""

import os
import json
import logging
from llm import ask_llm

logger = logging.getLogger("BaseAgent")

class BaseAgent:
    """
    Base Agent class that every domain agent inherits from.
    Reads system prompt from ai_service/prompts/<prompt_filename>.
    """

    def __init__(self, prompt_filename: str):
        self.prompt_filename = prompt_filename
        self.system_prompt = self._load_prompt(prompt_filename)

    def _load_prompt(self, filename: str) -> str:
        prompt_dir = os.path.join(os.path.dirname(os.path.dirname(__file__)), "prompts")
        file_path = os.path.join(prompt_dir, filename)
        if not os.path.exists(file_path):
            logger.warning(f"Prompt file {filename} not found at {file_path}. Using fallback.")
            return "You are an AI assistant. Return response as valid JSON."
        with open(file_path, "r", encoding="utf-8") as f:
            return f.read()

    def run(self, user_content: str) -> dict:
        """
        Constructs prompt, queries LLM, and parses JSON output.
        """
        full_prompt = f"{self.system_prompt}\n\n--- INPUT DATA ---\n{user_content}\n\nRespond ONLY in JSON format."
        try:
            raw_response = ask_llm(full_prompt)
            # Clean up response markdown if wrapped in ```json ... ```
            cleaned = raw_response.strip()
            if cleaned.startswith("```json"):
                cleaned = cleaned[7:]
            elif cleaned.startswith("```"):
                cleaned = cleaned[3:]
            if cleaned.endswith("```"):
                cleaned = cleaned[:-3]
            cleaned = cleaned.strip()
            
            return json.loads(cleaned)
        except Exception as e:
            logger.error(f"Error in {self.__class__.__name__}: {e}")
            return {
                "summary": "Missing / Unavailable",
                "confidence": "Low",
                "informationType": "Missing / Unavailable",
                "evidence": []
            }
