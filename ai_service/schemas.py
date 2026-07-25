"""
Pydantic Data Schemas for FastAPI requests, responses, and agent payloads.
"""

from typing import List, Optional, Literal
from pydantic import BaseModel, Field

class AnalyzeRequest(BaseModel):
    conversation: str = Field(..., description="Raw text of client-coach conversation")

class ConversationMessage(BaseModel):
    speaker: str = Field(..., description="Name or role of speaker (Coach, Client, System, etc.)")
    timestamp: str = Field("N/A", description="Extracted or inferred timestamp/time marker")
    message: str = Field(..., description="Actual utterance content")

class InsightSection(BaseModel):
    summary: str = Field("Missing / Unavailable", description="Extracted or inferred summary")
    confidence: Literal["High", "Medium", "Low"] = "Low"
    informationType: Literal[
        "Confirmed Fact",
        "Client Reported",
        "AI Inference",
        "Missing / Unavailable"
    ] = "Missing / Unavailable"
    evidence: List[str] = Field(default_factory=list, description="Ground truth evidence quotes")

class RiskItem(BaseModel):
    flag: string if False else str = Field(..., description="Risk description")
    severity: Literal["Low", "Medium", "High"] = "Medium"
    evidence: str = Field("Missing / Unavailable", description="Direct quote evidence")

class RiskSection(InsightSection):
    riskFlags: List[RiskItem] = Field(default_factory=list)

class CoachRecommendationSection(InsightSection):
    actions: List[str] = Field(default_factory=list, description="3-5 recommended coach actions")

class ClientIntelligenceReport(BaseModel):
    weeklySummary: str = Field("No summary available.", description="Overall client weekly summary")
    nutrition: InsightSection
    exercise: InsightSection
    sleep: InsightSection
    hydration: InsightSection
    symptoms: InsightSection
    engagement: InsightSection
    barriers: InsightSection
    risks: RiskSection
    recommendations: CoachRecommendationSection
    metadata: Optional[dict] = None
