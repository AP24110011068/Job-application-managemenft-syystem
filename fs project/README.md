# TalentFlow ATS - Job Application Management SaaS

Professional MERN-style job application management SaaS based on the supplied Word document and the full-stack prerequisites PDF.

## What is included

- Static polished prototype that opens directly from `index.html`
- MERN-ready frontend scaffold in `frontend/`
- Express MVC backend scaffold in `backend/`
- Recruiter, Hiring Manager, and Candidate role switcher
- Hiring dashboard metrics
- Candidate pipeline stages: Applied, Interview, Offer, Hired
- Resume parsing preview with extracted profile fields
- Interview schedule and feedback queue
- Open jobs table
- Hiring analytics
- MERN service architecture and MongoDB collections
- Project diagrams extracted from the supplied Word document
- Responsive layout with small motion effects
- JWT authentication, bcrypt password hashing, protected routes, role authorization
- CRUD routes for jobs, candidates, interviews, and feedback
- Axios service, React Router pages, auth context, and toast-ready error handling

## File structure

- `index.html` - application shell and script loading
- `javascript.js` - editable product data, candidates, metrics, jobs, services
- `react.jsx` - React components and interface logic
- `style.css` - design system, layout, responsiveness, animations
- `docx_media/` - diagrams extracted from the Word document
- `frontend/` - Vite React app structure from the PDF requirements
- `backend/` - Node.js + Express MVC API structure
- `.env.example` - environment variables required for MongoDB and JWT

## How to run the static prototype

Open `index.html` in a browser.

This prototype uses React and Babel from CDN for a simple no-build preview.

## How to run the MERN version

Install dependencies first:

```bash
npm install
npm install --prefix frontend
npm install --prefix backend
```

Create environment files:

```bash
copy .env.example backend\.env
```

Then edit `backend/.env` with your MongoDB URI and JWT secret.

Start both apps:

```bash
npm run dev
```

Frontend: `http://localhost:5173`

Backend: `http://localhost:5000/api/health`

## Suggested upgrade path

1. Install dependencies when network access is available.
2. Connect MongoDB Atlas or local MongoDB in `backend/.env`.
3. Replace demo fallback data with live API data in the React pages.
4. Add file upload with Multer or Cloudinary for actual resume upload.
5. Replace the mock parser with a real resume parsing service.
6. Add pagination, search, dark mode, and deployment on Vercel + Render.
