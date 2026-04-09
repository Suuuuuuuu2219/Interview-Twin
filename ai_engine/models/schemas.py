from pydantic import BaseModel
from typing import Optional, List

class MetricsModel(BaseModel):
    wpm: float
    filler_count: int
    filler_rate: float
    confidence_score: float

class AnalysisModel(BaseModel):
    semantic_score: float
    star_score: float
    readiness_score: float

class ResumeMatchModel(BaseModel):
    skills: List[str]
    skill_match_score: float

class AdaptiveModel(BaseModel):
    feedback: str
    difficulty: str
    next_question: str
    category: str

class AnalysisResponse(BaseModel):
    transcript: str
    metrics: MetricsModel
    analysis: AnalysisModel
    adaptive: Optional[AdaptiveModel] = None
    resume: Optional[ResumeMatchModel] = None

class ErrorResponse(BaseModel):
    error: str
    details: Optional[str] = None
