from fastapi import APIRouter, File, UploadFile, Form, HTTPException
from typing import Optional
from models.schemas import AnalysisResponse, MetricsModel, AnalysisModel, ResumeMatchModel, ErrorResponse, AdaptiveModel
from services.speech_service import speech_service
from services.resume_service import resume_service
from services.scoring_service import scoring_service
from services.adaptive_service import evaluate_and_adapt, initialize_session_data
from utils.validators import validate_audio_file, validate_resume_pdf
from utils.helpers import get_logger
import os
import shutil
import uuid

logger = get_logger("routes")
router = APIRouter()

UPLOAD_DIR = "temp_uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/analyze", response_model=AnalysisResponse, responses={500: {"model": ErrorResponse}, 400: {"model": ErrorResponse}})
async def analyze_interview(
    audio: UploadFile = File(...),
    resume: Optional[UploadFile] = File(None),
    role: str = Form("Software Engineer"),
    current_question: str = Form(""),
    difficulty: str = Form("easy")
):
    logger.info(f"Received /analyze request for role: {role}")
    
    # 1. Validation
    validate_audio_file(audio)
    validate_resume_pdf(resume)
    
    # 2. Save Files Temporarily using unique IDs to prevent concurrent overwrites
    req_id = str(uuid.uuid4())
    audio_path = os.path.join(UPLOAD_DIR, f"{req_id}_audio_{audio.filename}")
    resume_path = os.path.join(UPLOAD_DIR, f"{req_id}_resume_{resume.filename}") if resume else None
    
    try:
        with open(audio_path, "wb") as buffer:
            shutil.copyfileobj(audio.file, buffer)
            
        if resume:
            with open(resume_path, "wb") as buffer:
                shutil.copyfileobj(resume.file, buffer)
                
        # 3. Speech Service
        speech_result = speech_service.analyze_audio(audio_path)
        
        # 4. Resume Service
        resume_result = None
        if resume_path:
            resume_result = resume_service.analyze_resume(resume_path, role)
            
        # Fallback default score if no resume provided
        skill_match_score = resume_result["skill_match_score"] if resume_result else 50.0
            
        # 5. Scoring Server Orchestration
        scoring_result = scoring_service.execute_scoring(
            transcript=speech_result["transcript"],
            wpm=speech_result["wpm"],
            filler_rate=speech_result["filler_rate"],
            skill_match_score=skill_match_score
        )
        
        # 6. Assemble Output matching User's strict JSON structure
        metrics = MetricsModel(
            wpm=speech_result["wpm"],
            filler_count=speech_result["filler_count"],
            filler_rate=speech_result["filler_rate"],
            confidence_score=scoring_result["confidence_score"]
        )
        
        analysis = AnalysisModel(
            semantic_score=scoring_result["semantic_score"],
            star_score=scoring_result["star_score"],
            readiness_score=scoring_result["readiness_score"]
        )
        
        resume_match = None
        if resume_result:
            resume_match = ResumeMatchModel(
                skills=resume_result["skills"],
                skill_match_score=resume_result["skill_match_score"]
            )
            
        # 6. Adaptive Logic Generation
        adaptive_data = evaluate_and_adapt(
            domain=role, 
            semantic_score=scoring_result["semantic_score"], 
            current_difficulty=difficulty
        )
        adaptive_model = AdaptiveModel(**adaptive_data)
            
        logger.info("Successfully completed AI integration pipeline.")
        return AnalysisResponse(
            transcript=speech_result["transcript"],
            metrics=metrics,
            analysis=analysis,
            adaptive=adaptive_model,
            resume=resume_match
        )
        
    except HTTPException as he:
        # Re-raise known exceptions
        raise he
    except Exception as e:
        logger.error(f"Analysis route logic failed: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Internal AI Engine Logic Error: {str(e)}")
    finally:
        # Ultimate cleanup guarantee
        if os.path.exists(audio_path): 
            try: os.remove(audio_path)
            except: pass
        if resume_path and os.path.exists(resume_path): 
            try: os.remove(resume_path)
            except: pass


@router.post("/analyze-resume")
async def analyze_resume_endpoint(
    resume: UploadFile = File(...),
    role: str = Form("Software Engineer")
):
    validate_resume_pdf(resume)
    req_id = str(uuid.uuid4())
    resume_path = os.path.join(UPLOAD_DIR, f"{req_id}_resonly_{resume.filename}")
    try:
        with open(resume_path, "wb") as buffer:
            shutil.copyfileobj(resume.file, buffer)
            
        result = resume_service.analyze_resume(resume_path, role)
        return {
            "text": result.get("text", "Text extraction omitted."),
            "skills": ", ".join(result["skills"]),
            "score": result["skill_match_score"]
        }
    except Exception as e:
        logger.error(f"Resume route logic failed: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Internal AI Logic Error: {str(e)}")
    finally:
        if os.path.exists(resume_path):
            try: os.remove(resume_path)
            except: pass
@router.post("/initialize-session")
async def initialize_session(domain: str = Form(...)):
    """
    Called when a student starts a new interview session.
    Returns the first domain-specific question.
    """
    logger.info(f"Initializing session for domain: {domain}")
    try:
        session_data = initialize_session_data(domain)
        return session_data
    except Exception as e:
        logger.error(f"Session initialization failed: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to initialize AI session.")
