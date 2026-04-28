# Installation & Setup Guide

## Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn
- Git

## Step-by-Step Installation

### 1. Clone the Repository
```bash
git clone <repository-url>
cd "Shot to Note"
```

### 2. Backend Setup

#### 2.1 Create Virtual Environment
```bash
cd backend
python -m venv venv

# On Windows:
venv\Scripts\activate

# On macOS/Linux:
source venv/bin/activate
```

#### 2.2 Install Dependencies
```bash
pip install -r requirements.txt
```

**Note**: EasyOCR will download models on first run (~200MB)

#### 2.3 Configuration
```bash
cp .env.example .env
```

Edit `.env` and update:
- `SECRET_KEY` - Generate a secure random key
- `GOOGLE_CLIENT_ID` - (Optional) Add your Google OAuth credentials
- `DATABASE_URL` - For production, use PostgreSQL

#### 2.4 Run Backend
```bash
uvicorn app.main:app --reload
```

Backend will be available at: **http://localhost:8000**
API documentation: **http://localhost:8000/docs**

### 3. Frontend Setup

#### 3.1 Navigate to Frontend Directory
```bash
cd ../frontend
```

#### 3.2 Install Dependencies
```bash
npm install
```

#### 3.3 Configuration
```bash
cp .env.example .env
```

Edit `.env` and update:
- `VITE_API_BASE_URL=http://localhost:8000`
- `VITE_GOOGLE_CLIENT_ID` - (Optional) Your Google OAuth Client ID

#### 3.4 Run Frontend
```bash
npm run dev
```

Frontend will be available at: **http://localhost:3000**

## Accessing the Application

1. Open http://localhost:3000 in your browser
2. Sign up with email/password or Google OAuth
3. Upload a screenshot
4. View extracted notes
5. Export as PDF or text

## Docker Setup (Optional)

### Using Docker Compose
```bash
docker-compose up
```

This will start both backend and frontend services.

### Backend only
```bash
docker build -f Dockerfile.backend -t shot-to-note-backend .
docker run -p 8000:8000 shot-to-note-backend
```

## Troubleshooting

### Backend Issues

**ModuleNotFoundError: No module named 'easyocr'**
```bash
pip install easyocr
```

**CUDA/GPU Issues with EasyOCR**
- The app runs on CPU by default
- For GPU support, install: `pip install torch torchvision`

**Database Issues**
```bash
# Reset database
rm shot_to_note.db
# Restart backend
```

### Frontend Issues

**Port 3000 already in use**
```bash
npm run dev -- --port 3001
```

**CORS errors**
- Ensure backend is running on http://localhost:8000
- Check ALLOWED_ORIGINS in backend .env

**Google OAuth not working**
- Verify GOOGLE_CLIENT_ID is correct
- Check OAuth redirect URIs in Google Console

## Production Deployment

### Backend (Heroku/Render/Railway)
1. Update `.env` with production values
2. Use PostgreSQL: `postgresql://user:pass@host:port/dbname`
3. Deploy your code
4. Set environment variables on hosting platform

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy the dist/ folder
```

## Next Steps

1. Explore the codebase
2. Customize styling with Tailwind
3. Add more OCR languages
4. Integrate with cloud storage (AWS S3, etc.)
5. Add user profile features
6. Implement search functionality

## Support

For issues or questions:
1. Check the README.md
2. Review API documentation at http://localhost:8000/docs
3. Check backend logs for errors
4. Open an issue on GitHub

Happy coding! 🚀
