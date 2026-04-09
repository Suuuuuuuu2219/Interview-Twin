from sqlalchemy.orm import Session
import models, schemas, auth
from sqlalchemy import func

def get_user(db: Session, user_id: int):
    return db.query(models.User).filter(models.User.id == user_id).first()

def get_user_by_email(db: Session, email: str):
    return db.query(models.User).filter(models.User.email == email).first()

def get_users(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.User).offset(skip).limit(limit).all()

def create_user(db: Session, user: schemas.UserCreate):
    hashed_password = auth.get_password_hash(user.password)
    db_user = models.User(email=user.email, name=user.name, role=user.role, password_hash=hashed_password)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def create_interview_session(db: Session, user_id: int, audio_path: str = None):
    db_session = models.InterviewSession(user_id=user_id, audio_path=audio_path)
    db.add(db_session)
    db.commit()
    db.refresh(db_session)
    return db_session

def save_analysis_result(db: Session, session_id: int, result_data: schemas.AnalysisResultBase):
    db_result = models.AnalysisResult(
        session_id=session_id,
        score=result_data.score,
        confidence=result_data.confidence,
        filler_count=result_data.filler_count,
        wpm=result_data.wpm,
        risk_flag=result_data.risk_flag
    )
    db.add(db_result)
    db.commit()
    db.refresh(db_result)
    return db_result

def get_student_sessions(db: Session, user_id: int):
    return db.query(models.InterviewSession).filter(models.InterviewSession.user_id == user_id).all()

def save_resume_data(db: Session, user_id: int, resume_data: schemas.ResumeDataCreate):
    db_resume = models.ResumeData(
        user_id=user_id,
        extracted_text=resume_data.extracted_text,
        skills=resume_data.skills,
        skill_score=resume_data.skill_score
    )
    db.add(db_resume)
    db.commit()
    db.refresh(db_resume)
    return db_resume

def get_batch_analytics(db: Session):
    total_students = db.query(models.User).filter(models.User.role == "student").count()
    avg_score = db.query(func.avg(models.AnalysisResult.score)).scalar() or 0
    high_risk_count = db.query(models.AnalysisResult).filter(models.AnalysisResult.risk_flag == "Yes").count()

    # Get recent results
    recent_results = db.query(models.AnalysisResult).order_by(models.AnalysisResult.id.desc()).limit(10).all()

    return {
        "total_students": total_students,
        "avg_score": round(avg_score, 2),
        "high_risk_count": high_risk_count,
        "recent_results_count": len(recent_results)
    }
