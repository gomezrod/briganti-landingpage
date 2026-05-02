# 🚀 BRIGANTI Landing Page - Quick Start Guide

## ✅ What's Been Built

Your BRIGANTI music group landing page is **ready to run locally**! Here's what's included:

### Frontend (React 19 + Vite + Tailwind CSS)
- ✨ **Header** with navigation
- 🎵 **Hero Section** with band name and call-to-action
- 👥 **Bio Section** with band member showcase (placeholder images)
- 🔗 **Social Media Links** (Instagram, YouTube, Spotify, TikTok)
- 📧 **Contact Form** with email validation
- 🏳️ **Footer** with quick links and contact info
- 🌙 Dark mode support throughout

### Backend (Node.js + Express)
- 📨 **Contact Form API** endpoint (`POST /api/contact`)
- 💌 **Email Notifications** via Gmail (both to admin and user)
- ✅ **Input Validation** and HTML escaping for security
- 🔒 **CORS** configured for frontend requests
- 🏥 **Health Check** endpoint

---

## 🎯 Next Steps to Get Running

### 1. **Set Up Gmail for Contact Form**
   
   The contact form uses Gmail to send emails. Here's how to set it up:
   
   1. Go to [[Gmail](https://gmail.com)](https://gmail.com) and sign in
   2. Go to [Google Account Settings](https://myaccount.google.com/apppasswords)
   3. Select "Mail" and "Windows/Mac/Linux" 
   4. Google will generate a 16-character app-specific password
   5. Copy this password

### 2. **Configure Backend Environment**
   
   Edit the `.env` file in the `backend/` folder:
   
   ```env
   GMAIL_EMAIL=your-email@gmail.com
   GMAIL_PASSWORD=your-16-character-app-password
   PORT=5000
   NODE_ENV=development
   FRONTEND_URL=http://localhost:5173
   ```

### 3. **Start Both Servers**

   **Terminal 1 - Backend (Port 5000):**
   ```bash
   cd backend
   npm run dev
   # Output: Server running on port 5000
   ```

   **Terminal 2 - Frontend (Port 5173):**
   ```bash
   cd frontend
   npm run dev
   # Output: http://localhost:5173/
   ```

### 4. **Open in Browser**
   
   Visit **http://localhost:5173** in your browser

---

## 🧪 Testing the Contact Form

1. Fill out the contact form on the landing page
2. Submit and wait for response
3. Check:
   - ✅ Success message appears on the page
   - ✅ Email arrives in your Gmail inbox (check both Inbox and Spam folders)
   - ✅ You receive a confirmation email at the email address you provided

---

## 🎨 Customization Guide

### Update Band Information
Edit **`frontend/src/components/Bio.jsx`**:
- Replace member names, roles
- Update placeholder image URLs to real photos

### Change Social Media Links
Edit **`frontend/src/components/SocialLinks.jsx`**:
- Update URLs to your actual Instagram, YouTube, Spotify, TikTok profiles
- Modify icons/emojis if desired

### Styling
- All colors use Tailwind CSS classes
- Purple theme (can be changed by modifying `gradient` and `bg-purple-*` classes)
- Responsive design works on mobile, tablet, desktop

---

## 📁 Project Structure

```
briganti-landingpage/
├── frontend/                    # React SPA
│   ├── src/
│   │   ├── components/         # React components
│   │   │   ├── Header.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── Bio.jsx
│   │   │   ├── SocialLinks.jsx
│   │   │   ├── ContactForm.jsx
│   │   │   └── Footer.jsx
│   │   ├── App.jsx
│   │   ├── index.css           # Tailwind directives
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── backend/                     # Node.js API
│   ├── server.js               # Express app
│   ├── package.json
│   ├── .env                    # Your credentials (don't commit!)
│   └── .env.example            # Template
│
├── .gitignore                  # Excludes node_modules, .env
├── package.json                # Root package.json
└── README.md                   # Full documentation
```

---

## ❓ Common Issues & Solutions

### Contact form not sending emails?
- ✓ Check `.env` file has correct GMAIL_EMAIL and GMAIL_PASSWORD
- ✓ Verify app-specific password (not your regular Gmail password)
- ✓ Check Gmail didn't block the login (check your Gmail security alerts)
- ✓ Verify backend is running (`npm run dev` in backend folder)

### Frontend won't connect to backend?
- ✓ Ensure backend is running on port 5000
- ✓ Check browser console (DevTools) for CORS errors
- ✓ Verify `FRONTEND_URL` in backend `.env` matches your frontend URL

### Port already in use?
- Backend (5000): `Change PORT in .env`
- Frontend (5173): `Vite will automatically use next available port`

### Form validation failing?
- Name, email, and message all required
- Email must be valid format (xxx@example.com)
- Message can't be empty

---

## 🚀 Ready to Deploy?

When you're ready to go live:

1. **Frontend → Vercel** (easiest)
   - Push to GitHub
   - Connect repo to Vercel
   - Auto-deploys on push

2. **Backend → Heroku/Railway/Render.com**
   - Set environment variables in their dashboards
   - Update `FRONTEND_URL` to your live domain

See `README.md` for detailed deployment instructions.

---

## 📚 Files Overview

| File | Purpose |
|------|---------|
| [frontend/src/components/Header.jsx](../frontend/src/components/Header.jsx) | Navigation header with logo |
| [frontend/src/components/Hero.jsx](../frontend/src/components/Hero.jsx) | Main hero section with CTA buttons |
| [frontend/src/components/Bio.jsx](../frontend/src/components/Bio.jsx) | Band member showcase |
| [frontend/src/components/ContactForm.jsx](../frontend/src/components/ContactForm.jsx) | Contact form with email submission |
| [backend/server.js](../backend/server.js) | Express API with email handling |
| [backend/.env](../backend/.env) | Your Gmail credentials (keep secret!) |

---

## 💡 Tips

- Use VS Code for best experience (syntax highlighting, extensions)
- Install "Thunder Client" or "Postman" extension for testing API
- Use browser DevTools (F12) to debug form submissions
- Terminal will show backend logs for debugging

---

**You're all set! Start both servers and visit http://localhost:5173** 🎉

Need help? Check the [full README.md](../README.md) for detailed docs.
