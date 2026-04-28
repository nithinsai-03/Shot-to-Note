# Frontend - Shot to Note

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

3. Update environment variables in `.env`

4. Start development server:
```bash
npm run dev
```

The frontend will run at `http://localhost:3000`

## Build

```bash
npm run build
```

## Project Structure

- `src/components/` - Reusable React components
- `src/pages/` - Page components for routing
- `src/services/` - API service calls
- `src/utils/` - Utility functions
- `src/index.css` - Global styles

## Dependencies

- **React 18** - UI library
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Axios** - HTTP client
- **React OAuth** - Google authentication
- **jsPDF** - PDF generation
- **Lucide React** - Icons
- **React Toastify** - Notifications
