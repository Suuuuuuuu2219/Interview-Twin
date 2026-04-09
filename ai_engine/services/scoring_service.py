from sentence_transformers import SentenceTransformer, util
import sys
from utils.helpers import get_logger

logger = get_logger("scoring_service")

class ScoringService:
    def __init__(self):
        logger.info("Loading SentenceTransformer model 'all-MiniLM-L6-v2'...")
        try:
            # Very lightweight model optimized for CPU
            self.model = SentenceTransformer('all-MiniLM-L6-v2') 
            logger.info("SentenceTransformer loaded successfully.")
        except Exception as e:
            logger.error(f"Failed to load Semantic Model: {str(e)}")
            self.model = None

    def execute_scoring(self, transcript: str, wpm: float, filler_rate: float, skill_match_score: float) -> dict:
        """
        Orchestrates Semantic scoring, STAR scoring, Confidence scoring, and Final Readiness aggregation.
        """
        logger.info("Starting composite scoring logic.")
        try:
            semantic_score = self._compute_semantic_score(transcript)
            star_score = self._detect_star(transcript)
            confidence_score = self._compute_confidence(wpm, filler_rate)
            
            # Combine into Readiness Score
            # Weights: Semantic (30%), STAR (30%), Confidence (20%), Skill (20%)
            weighted_semantic = semantic_score * 0.30
            weighted_star = star_score * 0.30
            weighted_confidence = confidence_score * 0.20
            weighted_skills = skill_match_score * 0.20
            
            readiness = weighted_semantic + weighted_star + weighted_confidence + weighted_skills
            
            return {
                "semantic_score": round(semantic_score, 2),
                "star_score": round(star_score, 2),
                "confidence_score": round(confidence_score, 2),
                "readiness_score": min(100.0, round(readiness, 2))
            }
        except Exception as e:
            logger.error(f"Scoring logic failed: {str(e)}")
            raise e

    def _compute_semantic_score(self, transcript: str) -> float:
        if not self.model or not transcript.strip():
            return 50.0 # Graceful fallback
            
        reference_answer = "I approached the problem systematically. First, I analyzed the context and gathered requirements. Then I executed a clear action plan, which resulted in a successful outcome and improved performance."
        
        try:
            emb1 = self.model.encode(transcript, convert_to_tensor=True)
            emb2 = self.model.encode(reference_answer, convert_to_tensor=True)
            
            # Cosine similarity returns highly stable tensor 
            cosine_sim = util.pytorch_cos_sim(emb1, emb2).item()
            
            # Bound strictly to 0-100 mapped from 0-1
            mapped_sim = max(0.0, min(100.0, cosine_sim * 100))
            return round(mapped_sim, 2)
        except Exception as e:
            logger.error(f"Semantic encoding error: {str(e)}")
            return 50.0

    def _detect_star(self, transcript: str) -> float:
        transcript_lower = transcript.lower()
        
        # Keywords tailored to heuristics
        s_keywords = ["situation", "context", "when", "during", "faced with"]
        t_keywords = ["task", "goal", "had to", "needed to", "objective"]
        a_keywords = ["action", "led", "developed", "built", "created", "i did", "we did"]
        r_keywords = ["result", "outcome", "improved", "increased", "decreased", "ended up"]
        
        score = 0
        if any(w in transcript_lower for w in s_keywords): score += 25
        if any(w in transcript_lower for w in t_keywords): score += 25
        if any(w in transcript_lower for w in a_keywords): score += 25
        if any(w in transcript_lower for w in r_keywords): score += 25
        
        return float(score)

    def _compute_confidence(self, wpm: float, filler_rate: float) -> float:
        """
        Bounded, stable computation based strictly on pacing and filler usage.
        """
        base_score = 100.0
        
        # Filler penalty: e.g. 5% filler rate (0.05) -> 0.05 * 500 = 25 pt deduction
        penalty_filler = min(50.0, filler_rate * 500)
        
        # WPM penalty: ideal range 100 - 160
        penalty_wpm = 0.0
        if wpm < 100:
            penalty_wpm = (100 - wpm) / 2
        elif wpm > 160:
            penalty_wpm = (wpm - 160) / 2
            
        final_score = base_score - penalty_filler - penalty_wpm
        
        return max(0.0, min(100.0, final_score))

scoring_service = ScoringService()
