from typing import List, Dict
import re
import logging

logger = logging.getLogger(__name__)

class TextProcessingService:
    """Service for processing extracted text into structured notes"""

    @staticmethod
    def extract_bullet_points(text: str, max_points: int = 10) -> List[str]:
        """Extract key bullet points from text"""
        try:
            lines = text.strip().split('\n')
            bullet_points = []
            
            for line in lines:
                line = line.strip()
                if len(line) > 10 and len(line) < 200:  # Filter reasonable length lines
                    # Remove special characters but keep the meaning
                    cleaned = re.sub(r'[^a-zA-Z0-9\s\.\,\-\:\/]', '', line)
                    if cleaned and len(cleaned) > 5:
                        bullet_points.append(cleaned)
                
                if len(bullet_points) >= max_points:
                    break
            
            return bullet_points
        except Exception as e:
            logger.error(f"Error extracting bullet points: {e}")
            return []

    @staticmethod
    def generate_summary(text: str, max_sentences: int = 3) -> str:
        """Generate a summary from extracted text"""
        try:
            # Split into sentences
            sentences = re.split(r'[.!?]+', text)
            sentences = [s.strip() for s in sentences if len(s.strip()) > 10]
            
            # Take first few significant sentences
            summary_sentences = sentences[:max_sentences]
            summary = '. '.join(summary_sentences)
            
            if summary and not summary.endswith('.'):
                summary += '.'
            
            return summary if summary else text[:200]
        except Exception as e:
            logger.error(f"Error generating summary: {e}")
            return text[:200]

    @staticmethod
    def extract_key_concepts(text: str, max_concepts: int = 10) -> List[str]:
        """Extract key concepts/terms from text"""
        try:
            # Find capitalized words and common terms
            words = re.findall(r'\b[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*\b', text)
            
            # Remove duplicates and limit
            concepts = list(set(words))[:max_concepts]
            
            return concepts if concepts else []
        except Exception as e:
            logger.error(f"Error extracting key concepts: {e}")
            return []

    @staticmethod
    def generate_flashcards(text: str, bullet_points: List[str], max_cards: int = 5) -> List[Dict[str, str]]:
        """Generate flashcard questions and answers"""
        try:
            flashcards = []
            
            # Use bullet points to create flashcards
            for i, point in enumerate(bullet_points[:max_cards]):
                if len(point) > 10:
                    flashcards.append({
                        "question": f"What is {point.lower().split()[0]}?",
                        "answer": point
                    })
            
            return flashcards
        except Exception as e:
            logger.error(f"Error generating flashcards: {e}")
            return []
