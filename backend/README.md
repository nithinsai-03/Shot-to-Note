# Backend - Shot to Note

## Setup

1. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update environment variables in `.env`

5. Run the application:
```bash
uvicorn app.main:app --reload
```

The backend will run at `http://localhost:8000`
API documentation available at `http://localhost:8000/docs`

## Project Structure

- `app/main.py` - FastAPI application setup
- `app/models/` - SQLAlchemy models
- `app/schemas/` - Pydantic schemas
- `app/routes/` - API endpoints
- `app/services/` - Business logic
- `app/utils/` - Utility functions
- `app/core/` - Configuration and security

## Features

- User authentication (JWT + Google OAuth)
- Screenshot upload and OCR processing
- Text extraction to structured notes
- PDF and text export
- Flashcard generation
- Note management (CRUD)

## Dependencies

- **FastAPI** - Web framework
- **SQLAlchemy** - ORM
- **EasyOCR** - Text extraction
- **Pydantic** - Data validation
- **python-jose** - JWT handling
- **reportlab** - PDF generation
- **python-multipart** - File upload handling
