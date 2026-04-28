from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, status
from fastapi.responses import FileResponse, JSONResponse
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.models import User, Note, Flashcard
from app.schemas.schemas import NoteResponse, NoteDetailResponse, NoteUpdate, ExportTextResponse
from app.utils.dependencies import get_current_user
from app.utils.file_utils import save_upload_file, delete_upload_file, validate_image_file
from app.services.ocr_service import get_ocr_service
from app.services.text_processing_service import TextProcessingService
from app.services.export_service import ExportService
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/notes", tags=["notes"])

@router.post("/upload", response_model=NoteResponse)
async def upload_screenshot(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Upload and process a screenshot"""
    try:
        # Validate file
        if not validate_image_file(file.filename):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid file format. Allowed: jpg, jpeg, png, webp, bmp, tiff"
            )

        # Save file
        filepath = save_upload_file(file)

        # Extract text using OCR
        ocr_service = get_ocr_service()
        extracted_text = ocr_service.extract_text(filepath)

        if not extracted_text.strip():
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="No text found in image"
            )

        # Process text
        bullet_points = TextProcessingService.extract_bullet_points(extracted_text)
        summary = TextProcessingService.generate_summary(extracted_text)
        key_concepts = TextProcessingService.extract_key_concepts(extracted_text)

        # Create note in database
        db_note = Note(
            user_id=current_user.id,
            image_path=filepath,
            extracted_text=extracted_text,
            bullet_points=bullet_points,
            summary=summary,
            key_concepts=key_concepts,
            processing_status="completed"
        )
        db.add(db_note)
        db.commit()
        db.refresh(db_note)

        return NoteResponse.from_orm(db_note)

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error processing upload: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error processing screenshot"
        )

@router.get("", response_model=list[NoteResponse])
def get_notes(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get all notes for current user"""
    notes = db.query(Note).filter(Note.user_id == current_user.id).order_by(Note.created_at.desc()).all()
    return [NoteResponse.from_orm(note) for note in notes]

@router.get("/{note_id}", response_model=NoteDetailResponse)
def get_note(
    note_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get specific note details"""
    note = db.query(Note).filter(
        Note.id == note_id,
        Note.user_id == current_user.id
    ).first()

    if not note:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Note not found"
        )

    return NoteDetailResponse.from_orm(note)

@router.put("/{note_id}", response_model=NoteResponse)
def update_note(
    note_id: int,
    note_data: NoteUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Update note"""
    note = db.query(Note).filter(
        Note.id == note_id,
        Note.user_id == current_user.id
    ).first()

    if not note:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Note not found"
        )

    # Update fields
    if note_data.title is not None:
        note.title = note_data.title
    if note_data.bullet_points is not None:
        note.bullet_points = note_data.bullet_points
    if note_data.summary is not None:
        note.summary = note_data.summary
    if note_data.key_concepts is not None:
        note.key_concepts = note_data.key_concepts

    db.commit()
    db.refresh(note)

    return NoteResponse.from_orm(note)

@router.delete("/{note_id}")
def delete_note(
    note_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Delete note"""
    note = db.query(Note).filter(
        Note.id == note_id,
        Note.user_id == current_user.id
    ).first()

    if not note:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Note not found"
        )

    # Delete file
    delete_upload_file(note.image_path)

    # Delete note and associated flashcards
    db.delete(note)
    db.commit()

    return {"message": "Note deleted successfully"}

@router.get("/{note_id}/export/pdf")
def export_pdf(
    note_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Export note as PDF"""
    note = db.query(Note).filter(
        Note.id == note_id,
        Note.user_id == current_user.id
    ).first()

    if not note:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Note not found"
        )

    try:
        note_data = {
            "title": note.title or "Untitled Note",
            "extracted_text": note.extracted_text,
            "bullet_points": note.bullet_points,
            "summary": note.summary,
            "key_concepts": note.key_concepts
        }

        pdf_buffer = ExportService.export_to_pdf(note_data)

        return FileResponse(
            pdf_buffer,
            media_type="application/pdf",
            filename=f"{note.title or 'note'}.pdf"
        )
    except Exception as e:
        logger.error(f"Error exporting PDF: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error exporting to PDF"
        )

@router.get("/{note_id}/export/txt", response_model=ExportTextResponse)
def export_text(
    note_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Export note as text"""
    note = db.query(Note).filter(
        Note.id == note_id,
        Note.user_id == current_user.id
    ).first()

    if not note:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Note not found"
        )

    try:
        note_data = {
            "title": note.title or "Untitled Note",
            "extracted_text": note.extracted_text,
            "bullet_points": note.bullet_points,
            "summary": note.summary,
            "key_concepts": note.key_concepts
        }

        text = ExportService.export_to_text(note_data)
        return {"text": text}

    except Exception as e:
        logger.error(f"Error exporting text: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error exporting to text"
        )

@router.post("/{note_id}/flashcards")
def create_flashcards(
    note_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Create flashcards from note"""
    note = db.query(Note).filter(
        Note.id == note_id,
        Note.user_id == current_user.id
    ).first()

    if not note:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Note not found"
        )

    try:
        # Generate flashcards
        flashcard_data = TextProcessingService.generate_flashcards(
            note.extracted_text,
            note.bullet_points
        )

        # Create flashcard objects
        for card_data in flashcard_data:
            flashcard = Flashcard(
                note_id=note.id,
                question=card_data["question"],
                answer=card_data["answer"]
            )
            db.add(flashcard)

        db.commit()

        return {
            "message": "Flashcards created successfully",
            "count": len(flashcard_data)
        }

    except Exception as e:
        logger.error(f"Error creating flashcards: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error creating flashcards"
        )
