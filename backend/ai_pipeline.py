import os
from typing import List
from faster_whisper import WhisperModel
from sentence_transformers import SentenceTransformer, util
import pdfplumber
import re

# Initialize Models
# Setting device to cpu for generic compatibility. Adjust to "cuda" if gpu available.
print("Loading Whisper Model...")
whisper_model = WhisperModel("tiny", device="cpu", compute_type="int8")

print("Loading Sentence Transformer...")
sentence_model = SentenceTransformer('all-MiniLM-L6-v2')

# Resume Parsing
def extract_text_from_pdf(filepath: str) -> str:
    text = ""
    try:
        with pdfplumber.open(filepath) as pdf:
            for page in pdf.pages:
                page_text = page.extract_text()
                if page_text:
                    text += page_text + "\n"
    except Exception as e:
        print(f"Error parsing PDF: {e}")
    return text

def parse_resume(filepath: str):
    text = extract_text_from_pdf(filepath)
    # Simple regex-based skill extraction for demonstration
    common_skills = ["python", "java", "c++", "react", "javascript", "machine learning", "sql", "aws", "docker", "fastapi"]
    found_skills = []
    text_lower = text.lower()
    for skill in common_skills:
        if re.search(r'\b' + re.escape(skill) + r'\b', text_lower):
            found_skills.append(skill)
    
    score = len(found_skills) * 10
    score = min(score, 100)
    
    return {
        "text": text,
        "skills": ",".join(found_skills),
        "score": score
    }

# Audio Analysis
def analyze_audio(filepath: str, expected_answer: str = ""):
    segments, info = whisper_model.transcribe(filepath, beam_size=5)
    
    transcription = ""
    for segment in segments:
        transcription += segment.text + " "
    
    transcription = transcription.strip()
    
    # Heuristics
    words = transcription.split()
    word_count = len(words)
    duration = info.duration # length of audio in seconds
    
    wpm = (word_count / duration) * 60 if duration > 0 else 0
    
    # Filler words
    fillers = ["um", "uh", "like", "you know", "so", "actually", "basically"]
    filler_count = 0
    trans_lower = transcription.lower()
    for filler in fillers:
        filler_count += trans_lower.count(filler)
        
    # STAR detection
    star_keywords = ["situation", "task", "action", "result", "goal", "achieved", "led to", "implemented"]
    star_score = sum([1 for kw in star_keywords if kw in trans_lower])
    
    # Semantic Similarity
    semantic_score = 0
    if expected_answer:
        emb1 = sentence_model.encode(transcription)
        emb2 = sentence_model.encode(expected_answer)
        semantic_score = float(util.cos_sim(emb1, emb2)[0][0]) * 100
        semantic_score = max(0, min(100, semantic_score))
    else:
        semantic_score = 75 # default semantic score if no reference

    # Confidence heuristic based on WPM (optimal 130-160) and fewer filler words
    confidence = 100 - (filler_count * 5)
    if wpm < 100 or wpm > 180:
        confidence -= 20
    confidence = max(0, min(100, confidence))
    
    # Placement Readiness Score
    overall_score = (confidence * 0.4) + (semantic_score * 0.4) + (min(star_score * 10, 20))
    overall_score = max(0, min(100, overall_score))
    
    risk_flag = "Yes" if overall_score < 50 else "No"
    
    return {
        "transcription": transcription,
        "wpm": round(wpm, 2),
        "filler_count": filler_count,
        "confidence": round(confidence, 2),
        "score": round(overall_score, 2),
        "risk_flag": risk_flag
    }
