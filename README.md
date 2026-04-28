# 📸 Shot to Note - Screenshot to Structured Notes

A full-stack web application that converts screenshots containing text into clean, organized, structured notes using AI-powered OCR technology.

## 🚀 Features

- **📤 Screenshot Upload** - Upload any screenshot (lecture slides, notes, articles, code snippets)
- **🔍 Advanced OCR** - EasyOCR extracts text with high accuracy
- **📝 Smart Processing** - Converts text into:
  - Bullet points
  - Summaries
  - Key concepts
  - Flashcards for learning
- **🔐 Secure Authentication** - JWT tokens + Google OAuth support
- **💾 Note Management** - View, edit, and organize your notes
- **📥 Export Options** - Export notes as PDF or text files
- **📚 Flashcard System** - Auto-generated flashcards for revision
- **☁️ Cloud Storage** - All notes saved securely in database
- **📱 Responsive Design** - Works on desktop and mobile

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Axios** - HTTP client
- **Vite** - Build tool

### Backend
- **FastAPI** - Web framework
- **SQLAlchemy** - ORM
- **EasyOCR** - Text extraction
- **Pydantic** - Data validation
- **python-jose** - JWT authentication

### Database
- **SQLite** - Development database
- Easily upgradable to PostgreSQL for production

## 📋 Prerequisites

- Python 3.8+
- Node.js 16+
- npm or yarn

## 🚀 Quick Start

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload
```

Backend runs at: http://localhost:8000

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
# Update .env with API_BASE_URL and GOOGLE_CLIENT_ID
npm run dev
```

Frontend runs at: http://localhost:3000

## 📖 Project Structure

```
Shot to Note/
├── frontend/                 # React application
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   └── utils/          # Utility functions
│   ├── package.json
│   └── vite.config.js
│
├── backend/                  # FastAPI application
│   ├── app/
│   │   ├── main.py         # App entry point
│   │   ├── models/         # Database models
│   │   ├── routes/         # API endpoints
│   │   ├── services/       # Business logic
│   │   └── core/           # Config & security
│   ├── requirements.txt
│   └── .env.example
│
└── docs/                     # Documentation

```

## 🔧 Configuration

### Environment Variables

**Backend (.env)**
```
DATABASE_URL=sqlite:///./shot_to_note.db
SECRET_KEY=your-secret-key-change-in-production
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
ALLOWED_ORIGINS=["http://localhost:3000"]
```

**Frontend (.env)**
```
VITE_API_BASE_URL=http://localhost:8000
VITE_GOOGLE_CLIENT_ID=your_google_client_id
```

## 📚 API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login with email/password
- `POST /auth/google` - Google OAuth login
- `POST /auth/refresh` - Refresh access token

### Notes
- `POST /notes/upload` - Upload screenshot
- `GET /notes` - Get all notes
- `GET /notes/{id}` - Get note details
- `PUT /notes/{id}` - Update note
- `DELETE /notes/{id}` - Delete note
- `GET /notes/{id}/export/pdf` - Export as PDF
- `GET /notes/{id}/export/txt` - Export as text
- `POST /notes/{id}/flashcards` - Create flashcards

## 🎯 Key Features Explained

### OCR Processing
- Extracts text from images with high accuracy
- Supports multiple languages (configurable)
- Handles various image formats (JPG, PNG, WebP, BMP, TIFF)

### Smart Text Processing
- Automatically extracts key bullet points
- Generates concise summaries
- Identifies and highlights key concepts
- Creates flashcard questions and answers

### Export Functionality
- **PDF Export** - Professional formatted documents with full note content
- **Text Export** - Plain text files for easy sharing and editing

### User Authentication
- Email/password registration and login
- Google OAuth for seamless authentication
- JWT tokens with refresh capability
- Secure password hashing with bcrypt

## 🔐 Security Features

- JWT-based authentication
- CORS protection
- Password hashing with bcrypt
- Secure token refresh mechanism
- File upload validation
- Input validation with Pydantic

## 📱 Responsive Design

- Mobile-first approach
- Tailwind CSS for responsive layouts
- Works seamlessly on desktop, tablet, and mobile
- Touch-friendly interface

## 🚀 Deployment

### Backend Deployment (Heroku, Render, Railway)
```bash
# Set environment variables on hosting platform
# Push to git repository
git push heroku main  # For Heroku
```

### Frontend Deployment (Vercel, Netlify)
```bash
npm run build
# Deploy the dist/ folder
```

## 📝 License

MIT License - feel free to use this project for personal or commercial use.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For support or questions, please create an issue on GitHub.

## 🎓 Learning Resources

This project demonstrates:
- Full-stack web development
- FastAPI backend development
- React frontend development
- OCR technology integration
- JWT authentication
- Database design and ORM
- API design best practices
- File handling and processing
- PDF generation
- Export functionality

Happy learning! 🎉
