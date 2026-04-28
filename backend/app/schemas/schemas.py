from pydantic import BaseModel, EmailStr
from typing import List, Optional
from datetime import datetime

# User Schemas
class UserRegister(BaseModel):
    email: EmailStr
    password: str
    name: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserBase(BaseModel):
    email: str
    name: str

class UserResponse(UserBase):
    id: int
    is_oauth: bool
    created_at: datetime

    class Config:
        from_attributes = True

class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    user: UserResponse

class RefreshTokenRequest(BaseModel):
    refresh_token: str

class GoogleAuthRequest(BaseModel):
    credential: str

# Note Schemas
class NoteCreate(BaseModel):
    title: Optional[str] = None

class NoteUpdate(BaseModel):
    title: Optional[str] = None
    bullet_points: Optional[List[str]] = None
    summary: Optional[str] = None
    key_concepts: Optional[List[str]] = None

class NoteResponse(BaseModel):
    id: int
    title: Optional[str]
    image_path: str
    extracted_text: str
    bullet_points: List[str]
    summary: Optional[str]
    key_concepts: List[str]
    processing_status: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class FlashcardBase(BaseModel):
    question: str
    answer: str

class FlashcardResponse(FlashcardBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

class NoteDetailResponse(NoteResponse):
    flashcards: Optional[List[FlashcardResponse]] = []

# Export Schemas
class ExportTextResponse(BaseModel):
    text: str

class ExportPDFResponse(BaseModel):
    filename: str
