"""
LLM Wrapper Module
Exposes a single function `ask_llm(prompt: str) -> str` used by all agents.
Easily switch between Groq, OpenAI, Gemini, or Claude by changing environment variables.
"""

import os
import json
from dotenv import load_dotenv

load_dotenv()

LLM_PROVIDER = os.getenv("LLM_PROVIDER", "groq").lower()

def _call_groq(prompt: str) -> str:
    api_key = os.getenv("GROQ_API_KEY", "").strip()
    model = os.getenv("GROQ_MODEL", "llama-3.3-70b-versatile")
    
    if not api_key:
        raise ValueError("GROQ_API_KEY is missing in environment variables. Please set it in ai_service/.env")
    
    try:
        from groq import Groq
        client = Groq(api_key=api_key)
        response = client.chat.completions.create(
            model=model,
            messages=[{"role": "user", "content": prompt}],
            temperature=0.1,
            response_format={"type": "json_object"}
        )
        return response.choices[0].message.content
    except ImportError:
        # Fallback to standard OpenAI client configured with Groq base URL
        from openai import OpenAI
        client = OpenAI(api_key=api_key, base_url="https://api.groq.com/openai/v1")
        response = client.chat.completions.create(
            model=model,
            messages=[{"role": "user", "content": prompt}],
            temperature=0.1,
            response_format={"type": "json_object"}
        )
        return response.choices[0].message.content

def _call_openai(prompt: str) -> str:
    api_key = os.getenv("OPENAI_API_KEY", "").strip()
    model = os.getenv("OPENAI_MODEL", "gpt-4o")
    if not api_key:
        raise ValueError("OPENAI_API_KEY is missing in environment variables.")
    from openai import OpenAI
    client = OpenAI(api_key=api_key)
    response = client.chat.completions.create(
        model=model,
        messages=[{"role": "user", "content": prompt}],
        temperature=0.1,
        response_format={"type": "json_object"}
    )
    return response.choices[0].message.content

def ask_llm(prompt: str) -> str:
    """
    Main LLM invocation entry point.
    Sends prompt to configured LLM Provider and returns raw response string (expected to be JSON).
    """
    if LLM_PROVIDER == "groq":
        return _call_groq(prompt)
    elif LLM_PROVIDER == "openai":
        return _call_openai(prompt)
    else:
        # Default fallback to groq
        return _call_groq(prompt)
