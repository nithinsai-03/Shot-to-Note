import easyocr
from typing import List
import logging

logger = logging.getLogger(__name__)

class OCRService:
    def __init__(self, languages: List[str] = ["en"]):
        self.reader = easyocr.Reader(languages, gpu=False)
        self.languages = languages

    def extract_text(self, image_path: str) -> str:
        """Extract text from image using EasyOCR"""
        try:
            results = self.reader.readtext(image_path)
            
            # Extract text from results
            extracted_text = "\n".join([text[1] for text in results])
            
            return extracted_text
        except Exception as e:
            logger.error(f"Error extracting text from {image_path}: {e}")
            raise Exception(f"OCR extraction failed: {str(e)}")

# Global OCR service instance
ocr_service = None

def get_ocr_service():
    global ocr_service
    if ocr_service is None:
        ocr_service = OCRService()
    return ocr_service
