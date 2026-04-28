# Development Guide

## Project Architecture

### Frontend Architecture
- **Pages** - Top-level route components
- **Components** - Reusable UI components
- **Services** - API communication layer
- **Utils** - Helper functions

### Backend Architecture
- **Routes** - API endpoint definitions
- **Services** - Business logic
- **Models** - Database schemas
- **Schemas** - Request/response validation

## Adding New Features

### Adding a New API Endpoint

1. Create schema in `app/schemas/schemas.py`
2. Create route in `app/routes/` or existing route file
3. Add service logic in `app/services/`
4. Update frontend service in `frontend/src/services/`

Example:
```python
# Backend route
@router.post("/endpoint", response_model=ResponseSchema)
def create_endpoint(data: RequestSchema, db: Session = Depends(get_db)):
    # Logic here
    return response

# Frontend service
export const endpointCall = async (data) => {
  return api.post('/endpoint', data)
}

# Frontend usage
const response = await endpointCall(data)
```

### Adding a New Page

1. Create component in `frontend/src/pages/`
2. Add route in `App.jsx`
3. Add navigation link in `Navbar.jsx`

### Adding Database Models

1. Create model in `app/models/models.py`
2. Create schema in `app/schemas/schemas.py`
3. Create routes in `app/routes/`
4. Run migrations (if using migrations tool)

## Database Migrations

For production with PostgreSQL:

```bash
# Install alembic
pip install alembic

# Initialize migrations
alembic init migrations

# Create migration
alembic revision --autogenerate -m "description"

# Apply migration
alembic upgrade head
```

## Testing

### Backend Testing
```bash
pip install pytest pytest-asyncio
pytest tests/
```

### Frontend Testing
```bash
npm install --save-dev vitest @testing-library/react
npm run test
```

## Performance Optimization

### Backend
- Add caching for frequently accessed data
- Implement pagination for large queries
- Use async operations for I/O
- Compress API responses

### Frontend
- Code splitting with React Router
- Lazy load images
- Optimize bundle size
- Use React.memo for expensive components

## Security Checklist

- [ ] Change SECRET_KEY in production
- [ ] Use strong passwords for database
- [ ] Enable HTTPS in production
- [ ] Validate all file uploads
- [ ] Sanitize user inputs
- [ ] Implement rate limiting
- [ ] Use environment variables for secrets
- [ ] Keep dependencies updated

## Monitoring & Logging

### Backend Logging
```python
import logging
logger = logging.getLogger(__name__)
logger.info("Message")
logger.error("Error")
```

### Frontend Error Handling
```javascript
try {
  // Code
} catch (error) {
  console.error("Error:", error)
  toast.error("User friendly message")
}
```

## Useful Commands

### Backend
```bash
# Run with auto-reload
uvicorn app.main:app --reload

# Run tests
pytest -v

# Format code
black app/

# Lint code
flake8 app/
```

### Frontend
```bash
# Development
npm run dev

# Build for production
npm run build

# Preview build
npm run preview

# Lint
npm run lint
```

## Common Issues & Solutions

### Database is locked
- Close other connections
- Restart the backend

### OCR too slow
- Use smaller images
- Consider GPU support
- Reduce image resolution

### Memory issues
- Implement pagination
- Cache results
- Use database indexing

## Contributing Guidelines

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Create a pull request
5. Code review process

## Performance Metrics

Track these metrics:
- API response times
- OCR extraction time
- PDF export generation time
- Database query performance
- Frontend bundle size
- Page load time

## Future Enhancements

- [ ] Real-time collaboration
- [ ] Cloud storage integration
- [ ] Advanced search with Elasticsearch
- [ ] Mobile app (React Native)
- [ ] AI-powered tagging
- [ ] Batch processing
- [ ] API rate limiting
- [ ] Advanced analytics
- [ ] Multi-language support
- [ ] Drag-and-drop organization
