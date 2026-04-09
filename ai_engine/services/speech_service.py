import os
import re
from faster_whisper import WhisperModel
import torch
from utils.helpers import get_logger

logger = get_logger("speech_service")

class SpeechService:
    def __init__(self):
        device = "cuda" if torch.cuda.is_available() else "cpu"
        compute_type = "float16" if device == "cuda" else "int8"
        
        logger.info(f"Initializing WhisperModel on {device} with compute {compute_type}...")
        try:
            self.model = WhisperModel("tiny", device=device, compute_type=compute_type) # Using 'tiny' or 'base' for memory safety and speed
            logger.info("WhisperModel loaded successfully.")
        except Exception as e:
            logger.error(f"Failed to load WhisperModel: {str(e)}")
            self.model = None
            
        self.fillers = ["um", "uh", "like", "you know", "basically"]

    def analyze_audio(self, audio_path: str) -> dict:
        """
        Transcribes the audio and calculates WPM and Filler Metrics.
        """
        if not self.model:
            raise RuntimeError("Whisper Model is not initialized.")
            
        logger.info(f"Transcribing audio file: {audio_path}")
        try:
            segments, info = self.model.transcribe(audio_path, beam_size=5)
            
            transcript_parts = []
            for segment in segments:
                transcript_parts.append(segment.text)
            
            full_transcript = " ".join(transcript_parts).strip()
            duration_s = info.duration
            
            return self._calculate_metrics(full_transcript, duration_s)
        except Exception as e:
            logger.error(f"Speech transcription failed: {str(e)}")
            raise e
            
    def _calculate_metrics(self, transcript: str, duration_s: float) -> dict:
        # Avoid division by zero
        duration_m = max(duration_s / 60.0, 0.01)
        
        words = re.findall(r'\w+', transcript)
        total_words = len(words)
        wpm = round(total_words / duration_m, 2)
        
        # Filler word detection
        transcript_lower = transcript.lower()
        filler_count = sum(transcript_lower.count(f) for f in self.fillers)
        filler_rate = round(filler_count / total_words, 3) if total_words > 0 else 0.0
        
        # Determine strict WPM quality bounds requested by user:
        # slow (<100) normal (100–160) fast (>160)
        if wpm < 100:
            wpm_quality = "slow"
        elif wpm <= 160:
            wpm_quality = "normal"
        else:
            wpm_quality = "fast"
            
        return {
            "transcript": transcript,
            "wpm": wpm,
            "wpm_quality": wpm_quality,
            "filler_count": filler_count,
            "filler_rate": filler_rate,
            "detected_fillers": self.fillers
        }

# Singleton instance
speech_service = SpeechService()
