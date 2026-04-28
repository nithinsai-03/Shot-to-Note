import os
from datetime import datetime
from app.core.config import settings
import logging

logger = logging.getLogger(__name__)

def save_upload_file(file) -> str:
    """Save uploaded file and return path"""
    try:
        # Create uploads directory if it doesn't exist
        os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
        
        # Generate unique filename
        timestamp = datetime.utcnow().strftime("%Y%m%d_%H%M%S_%f")
        filename = f"{timestamp}_{file.filename}"
        filepath = os.path.join(settings.UPLOAD_DIR, filename)
        
        # Save file
        with open(filepath, "wb") as f:
            f.write(file.file.read())
        
        return filepath
    except Exception as e:
        logger.error(f"Error saving file: {e}")
        raise Exception(f"File save failed: {str(e)}")

def delete_upload_file(filepath: str) -> bool:
    """Delete uploaded file"""
    try:
        if os.path.exists(filepath):
            os.remove(filepath)
            return True
        return False
    except Exception as e:
        logger.error(f"Error deleting file: {e}")
        return False

def validate_image_file(filename: str) -> bool:
    """Validate if file is an allowed image"""
    if not filename:
        return False
    
    ext = filename.rsplit('.', 1)[1].lower() if '.' in filename else ''
    return ext in settings.ALLOWED_EXTENSIONS
