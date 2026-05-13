# TalentFlow ATS - Complete Setup Guide

## 🚀 Quick Start - Getting Everything Connected

### Prerequisites
- Node.js (v16+)
- MongoDB (local or MongoDB Atlas)
- npm or yarn
- VS Code (recommended)

---

## 📋 Step 1: MongoDB Compass Connection

### For Local MongoDB:
1. Download and install MongoDB Community Edition
2. Start MongoDB service:
   ```bash
   # Windows
   net start MongoDB
   
   # macOS
   brew services start mongodb-community
   
   # Linux
   sudo systemctl start mongod
   ```
3. Open MongoDB Compass
4. Connect with URI: `mongodb://localhost:27017`

### For MongoDB Atlas (Cloud):
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string (looks like: `mongodb+srv://user:password@cluster.mongodb.net/dbname?retryWrites=true`)
4. Open MongoDB Compass → New Connection → Paste URI → Connect

---

## 🔧 Step 2: Backend Setup

### 2.1 Install Dependencies
```bash
cd backend
npm install
```

### 2.2 Configure Environment (.env)
The `.env` file has been created at `backend/.env` with:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/talentflow
CLIENT_URL=http://localhost:5173
JWT_SECRET=your-secret-key-change-in-production
```

**For MongoDB Atlas**, update `MONGO_URI`:
```env
MONGO_URI=mongodb+srv://your_username:your_password@cluster.mongodb.net/talentflow?retryWrites=true&w=majority
```

### 2.3 Start Backend Server
```bash
cd backend
npm run dev
```

Expected output:
```
API running on port 5000
MongoDB connected: localhost
```

---

## 💻 Step 3: Frontend Setup

### 3.1 Install Dependencies
```bash
cd frontend
npm install
```

### 3.2 Configure Environment (.env)
The `.env` file has been created at `frontend/.env` with:

```env
VITE_API_URL=http://localhost:5000/api
```

### 3.3 Start Frontend Dev Server
```bash
cd frontend
npm run dev
```

Expected output:
```
VITE v6.x.x  ready in XXX ms

➜  Local:   http://localhost:5173/
```

---

## ✅ Step 4: Verification Checklist

### Backend Health Check
```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "ok",
  "service": "TalentFlow ATS API"
}
```

### Frontend Connection Test
1. Open browser: http://localhost:5173
2. Try to register or login
3. Should see form validation
4. Check browser console (F12) for any errors

### MongoDB Compass Check
1. Open MongoDB Compass
2. You should see `talentflow` database
3. Collections will appear after first data insertion

---

## 🎨 Theme Information

Your application now has a **modern Sky Blue theme** with:

### Color Palette
- **Primary:** Sky Blue (#0284c7)
- **Secondary:** Purple (#8b5cf6)
- **Accent:** Green (#84cc16)
- **Backgrounds:** Clean whites and light grays

### Key UI Changes
- ✨ Modern gradient buttons
- 🎯 Sleek sidebar navigation
- 💳 Card-based layout design
- 🌊 Smooth transitions and hover effects
- 🌓 Light/Dark mode ready

### Component Updates
- **Login/Register:** Modern auth cards with gradient headers
- **Sidebar:** Collapsible navigation with icons
- **Layout:** Clean workspace with topbar
- **Tables:** Professional data presentation
- **Badges:** Status indicators with color coding

---

## 🗂️ Project Structure

```
Job application management system/
├── backend/
│   ├── .env (configured)
│   ├── server.js
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── middleware/
├── frontend/
│   ├── .env (configured)
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── styles.css (updated theme)
│   │   ├── components/
│   │   │   └── Layout.jsx (modern design)
│   │   ├── pages/
│   │   ├── services/
│   │   │   └── api.js
│   │   └── context/
│   │       └── AuthContext.jsx
│   └── tailwind.config.js (updated colors)
├── style.css (updated modern theme)
└── package.json
```

---

## 🔐 Security Considerations

### Before Production:
1. ✅ Change `JWT_SECRET` in backend/.env
2. ✅ Set `MONGO_URI` to production MongoDB
3. ✅ Update `CLIENT_URL` in backend/.env
4. ✅ Update `VITE_API_URL` in frontend/.env
5. ✅ Enable CORS properly for your domain
6. ✅ Use HTTPS in production

---

## 🐛 Troubleshooting

### MongoDB Connection Issues
```
Error: MongoDB connection failed: getaddrinfo ENOTFOUND localhost

Solution:
- Ensure MongoDB is running
- Check MONGO_URI spelling
- For Atlas: ensure IP is whitelisted (0.0.0.0/0 for testing)
```

### Frontend Can't Connect to Backend
```
Error: Network Error or CORS error in console

Solution:
- Check backend is running on port 5000
- Verify VITE_API_URL in frontend/.env
- Check CORS settings in backend/server.js
- Restart both servers after changing .env
```

### Port Already in Use
```
Error: listen EADDRINUSE :::5000

Solution:
# Find process using port 5000
netstat -tulpn | grep :5000

# Kill the process
kill -9 <PID>

# Or change PORT in backend/.env
```

---

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Create new user
- `POST /api/auth/login` - Login user
- `GET /api/health` - Server health check

### Jobs
- `GET /api/jobs` - List all jobs
- `POST /api/jobs` - Create new job
- `PUT /api/jobs/:id` - Update job
- `DELETE /api/jobs/:id` - Delete job

### Candidates
- `GET /api/candidates` - List all candidates
- `POST /api/candidates` - Add new candidate
- `PUT /api/candidates/:id` - Update candidate
- `DELETE /api/candidates/:id` - Delete candidate

### Interviews
- `GET /api/interviews` - List interviews
- `POST /api/interviews` - Schedule interview
- `PUT /api/interviews/:id` - Update interview
- `DELETE /api/interviews/:id` - Cancel interview

### Feedback
- `GET /api/feedback` - Get feedback
- `POST /api/feedback` - Submit feedback
- `PUT /api/feedback/:id` - Update feedback

### Analytics
- `GET /api/analytics/dashboard` - Dashboard stats
- `GET /api/analytics/reports` - Generate reports

---

## 🚀 Next Steps

1. **Test Authentication Flow:**
   - Register a new account
   - Verify data saved in MongoDB Compass
   - Login with created credentials

2. **Test API Integration:**
   - Create a job
   - Add candidates
   - Schedule interviews
   - Check data in MongoDB Compass

3. **Customize Theme:**
   - Edit `frontend/tailwind.config.js` for colors
   - Modify `style.css` for component styles
   - Update component styles in `.jsx` files

4. **Deployment:**
   - Deploy backend to Heroku, Vercel, or your server
   - Deploy frontend to Vercel, Netlify, or your host
   - Update environment variables on hosting platforms

---

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section
2. Verify all environment variables are set
3. Ensure all services (MongoDB, Backend, Frontend) are running
4. Check browser console for frontend errors
5. Check terminal for backend errors

---

## 📝 Version Info
- Backend: Express.js with MongoDB & Mongoose
- Frontend: React 18 with Vite & Tailwind CSS
- Theme: Modern Sky Blue Design
- Last Updated: 2024

Happy coding! 🎉
