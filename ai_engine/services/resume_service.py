import pdfplumber
import os
from utils.helpers import get_logger

logger = get_logger("resume_service")

class ResumeService:
    def __init__(self):
        self.predefined_skills = [
            "python", "java", "sql", "react", "machine learning", 
            "communication", "problem solving", "fastapi", "docker", "aws", "git"
        ]
        logger.info("ResumeService initialized.")

    def analyze_resume(self, pdf_path: str, role: str) -> dict:
        """
        Extracts text from PDF matching skills against the target role.
        """
        logger.info(f"Extracting text from PDF: {pdf_path}")
        try:
            text = self._extract_text(pdf_path)
            if not text:
                return {"skills": [], "skill_match_score": 0.0}
            
            detected_skills = self._extract_skills(text)
            match_score = self._calculate_role_match(detected_skills, role)
            
            return {
                "skills": detected_skills,
                "skill_match_score": match_score,
                "text": text
            }
        except Exception as e:
            logger.error(f"Resume parsing failed: {str(e)}")
            raise e

    def _extract_text(self, pdf_path: str) -> str:
        text_content = []
        with pdfplumber.open(pdf_path) as pdf:
            for page in pdf.pages:
                page_text = page.extract_text()
                if page_text:
                    text_content.append(page_text)
                    
        return " ".join(text_content).lower()

    def _extract_skills(self, text: str) -> list:
        # Naive exact matching for keywords
        found_skills = []
        for skill in self.predefined_skills:
            if skill in text:
                found_skills.append(skill.title())
        return found_skills

    def _calculate_role_match(self, detected_skills: list, role: str) -> float:
        """
        Matches extracted skills against expected role heuristics.
        Returns a bounded 0-100 score.
        """
        if not detected_skills:
            return 0.0
            
        role_lower = role.lower()
        core_skills_needed = 0
        score = 0
        
        # Heavy weighting if the role contains technical keywords
        if "engineer" in role_lower or "developer" in role_lower:
            core_skills_needed = 4
        elif "analyst" in role_lower or "data" in role_lower:
            core_skills_needed = 3
        else:
            core_skills_needed = 2
            
        # A simple realistic formula
        raw_score = (len(detected_skills) / core_skills_needed) * 75
        
        # Add a bonus if 'Communication' or 'Problem Solving' is present
        bonus = 0
        if "Communication" in detected_skills: bonus += 12.5
        if "Problem Solving" in detected_skills: bonus += 12.5
        
        final_score = min(100.0, raw_score + bonus)
        return round(final_score, 2)

resume_service = ResumeService()
