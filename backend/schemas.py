from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class UserBase(BaseModel):
    email: str
    name: str

class UserCreate(UserBase):
    password: str
    role: str # "student" or "faculty"

class UserResponse(UserBase):
    id: int
    role: str

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str
    role: str

class TokenData(BaseModel):
    email: Optional[str] = None

class InterviewSessionCreate(BaseModel):
    # Depending on how logic sits, creating a session may just need user token
    pass

class AnalysisResultBase(BaseModel):
    score: float
    confidence: float
    filler_count: int
    wpm: float
    risk_flag: Optional[str] = None

class InterviewSessionResponse(BaseModel):
    id: int
    user_id: int
    audio_path: Optional[str]
    transcription: Optional[str]
    created_at: datetime
    result: Optional[AnalysisResultBase] = None

    class Config:
        from_attributes = True

class ResumeDataCreate(BaseModel):
    extracted_text: str
    skills: str
    skill_score: float

class ResumeDataResponse(BaseModel):
    id: int
    extracted_text: str
    skills: str
    skill_score: float

    class Config:
        from_attributes = True
