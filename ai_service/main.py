"""
FastAPI Server Entry Point for Python AI Service
Exposes REST endpoints for health check and multi-agent conversation analysis.
"""

import logging
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from schemas import AnalyzeRequest
from orchestrator import AgentOrchestrator

logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(name)s: %(message)s")
logger = logging.getLogger("AIServiceMain")

app = FastAPI(
    title="Client Intelligence AI Service",
    description="Python FastAPI Multi-Agent Pipeline for Health Coaching Analytics",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

orchestrator = AgentOrchestrator()

@app.get("/health", status_code=status.HTTP_200_OK)
def health_check():
    return {"status": "healthy", "service": "Python FastAPI Multi-Agent AI Service"}

@app.post("/analyze", status_code=status.HTTP_200_OK)
async def analyze_conversation(request: AnalyzeRequest):
    if not request.conversation or not request.conversation.strip():
        raise HTTPException(status_code=400, detail="Conversation text cannot be empty.")
    
    try:
        report = await orchestrator.analyze_conversation(request.conversation)
        return report
    except Exception as e:
        logger.error(f"Analysis failed: {str(e)}", exc_info=True)
        raise HTTPException(
            status_code=500,
            detail=f"AI Pipeline Execution Error: {str(e)}"
        )

if __name__ == "__main__":
    import uvicorn
    import os
    host = os.getenv("HOST", "0.0.0.0")
    port = int(os.getenv("PORT", 8000))
    uvicorn.run(app, host=host, port=port)
