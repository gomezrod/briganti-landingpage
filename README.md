# BRIGANTI - Music Group Landing Page

A modern, responsive landing page for the BRIGANTI music group built with React, Vite, Tailwind CSS, and Node.js/Express.

## Features

- ✨ Modern, responsive design with dark mode support
- 🎵 Band member showcase with photos and roles
- 📧 Contact form with email notifications via Gmail
- 🔗 Social media integration
- ⚡ Fast frontend with Vite
- 🎯 Backend API for form submissions
- 🎨 Tailwind CSS for styling
- 📱 Mobile-first responsive design

## Project Structure

```
briganti-landingpage/
├── frontend/                  # React SPA (Vite)
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── App.jsx
│   │   └── index.css         # Tailwind styles
│   ├── package.json
│   └── vite.config.js
├── backend/                   # Node.js/Express API
│   ├── server.js             # Express server
│   ├── package.json
│   └── .env.example          # Environment variables template
└── README.md
```

## Prerequisites

- Node.js v16+ and npm/yarn
- Gmail account with app-specific password for contact form emails

## Setup Instructions

### 1. Generate Gmail App Password

1. Go to [Google Account Settings](https://myaccount.google.com/apppasswords)
2. Select "Mail" and "Windows/Mac/Linux"
3. Google will generate a 16-character password
4. Copy this password for later use

### 2. Backend Setup

```bash
cd backend
npm install

# Create .env file from template
cp .env.example .env

# Open .env and fill in:
# - GMAIL_EMAIL=your-email@gmail.com
# - GMAIL_PASSWORD=the-16-character-app-password
# - FRONTEND_URL=http://localhost:5173 (for local development)
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

### 4. Run the Project Locally

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Backend will run on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Frontend will run on `http://localhost:5173`

Visit `http://localhost:5173` in your browser.

## How It Works

### Contact Form Flow

1. User fills out the contact form on the landing page
2. Frontend sends POST request to `http://localhost:5000/api/contact`
3. Backend validates the data
4. If valid, sends two emails:
   - **Admin Email**: Contact form submission to your Gmail
   - **User Email**: Confirmation email to the user
5. Response sent back to frontend with success/error message
6. User sees feedback on the page

### Form Validation

- All fields required (name, email, message)
- Email format validation
- HTML escaping to prevent injection attacks

## Environment Variables

### Backend (.env)

```env
GMAIL_EMAIL=your-email@gmail.com
GMAIL_PASSWORD=your-app-specific-password
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

**Important**: Never commit `.env` file to git. Use `.env.example` as template.

## Customization

### Update Band Information

Edit [frontend/src/components/Bio.jsx](frontend/src/components/Bio.jsx):
- Update band member names and roles
- Replace placeholder images with actual photos

### Update Social Links

Edit [frontend/src/components/SocialLinks.jsx](frontend/src/components/SocialLinks.jsx):
- Add/remove social media platforms
- Update URLs to your actual profiles

### Styling

All styles use Tailwind CSS classes. To customize:
- Edit Tailwind config: [frontend/tailwind.config.js](frontend/tailwind.config.js)
- Modify component CSS classes directly in JSX files
- Global styles in [frontend/src/index.css](frontend/src/index.css)

## Deployment

### Frontend (Vercel)

1. Push code to GitHub
2. Connect repository to [Vercel](https://vercel.com)
3. Set build command: `npm run build`
4. Deploy

### Backend Options

**Option A: Vercel Serverless Functions** (easiest for Vercel)
- Refactor `server.js` as Vercel Function
- Add `vercel.json` configuration

**Option B: Heroku/Railway** (traditional Node.js hosting)
- Push backend to Heroku or Railway
- Set environment variables in their dashboards
- Update `FRONTEND_URL` in backend env vars

**Option C: Self-hosted** (VPS, Docker, etc.)
- Deploy backend to your own server
- Configure environment variables
- Set up email security

## Common Issues

**Contact form not sending emails?**
- Verify Gmail credentials in `.env`
- Check that you created an app-specific password (not regular password)
- Ensure "Less secure app access" is not blocking (should be with app password)

**CORS errors?**
- Verify `FRONTEND_URL` in backend `.env` matches your frontend URL
- Check browser console for exact error

**Vite frontend not connecting to backend?**
- Ensure backend is running on `http://localhost:5000`
- Check frontend ContactForm.jsx for correct API endpoint

## Next Steps

- Add tour/events listing page
- Implement music player with Spotify embed
- Add blog/news section
- Create admin panel for content updates
- Set up analytics and SEO
- Add testimonials/reviews section

## Support

For questions or issues, check:
- Frontend logs in browser console
- Backend logs in terminal
- Email configuration in .env file

---

Made with ❤️ for BRIGANTI
