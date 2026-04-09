from fastapi import UploadFile, HTTPException
import os

MAX_FILE_SIZE = 10 * 1024 * 1024  # 10 MB

def validate_audio_file(file: UploadFile):
    """
    Validates that the uploaded audio file is under 10MB and is a valid format.
    """
    if file.size and file.size > MAX_FILE_SIZE:
        raise HTTPException(status_code=400, detail="Audio file exceeds 10MB limit.")
        
    allowed_extensions = {'.mp3', '.wav', '.m4a', '.ogg', '.flac', '.webm'}
    ext = os.path.splitext(file.filename)[1].lower()
    content_type = file.content_type or ""
    
    if not content_type.startswith("audio/") and not content_type.startswith("video/") and ext not in allowed_extensions:
        raise HTTPException(status_code=400, detail="Invalid audio format. Please provide mp3, wav, m4a, or webm.")
    
    return True

def validate_resume_pdf(file: UploadFile):
    """
    Validates that the optionally uploaded resume is a PDF and under 10MB.
    """
    if not file:
        return True # Optional
        
    if file.size and file.size > MAX_FILE_SIZE:
        raise HTTPException(status_code=400, detail="Resume file exceeds 10MB limit.")
        
    if file.content_type != "application/pdf" and not file.filename.lower().endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Resume must be a PDF file.")
        
    return True
