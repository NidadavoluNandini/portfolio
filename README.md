# Nandini Nidadavolu — Premium Futuristic Portfolio

A full-stack, production-ready portfolio website built with cutting-edge technologies. Features 3D animations, glassmorphism UI, futuristic design, and a complete backend with contact management.

## Features

### Frontend (React + Vite)
- **3D Animations & Tilt Effects**: Framer Motion-powered 3D cards with mouse tracking
- **Glassmorphism UI**: Premium glass-effect cards with backdrop blur
- **Smooth Interactions**: Scroll-spy navigation, animated sections, hover effects
- **Responsive Design**: Mobile-first, fully responsive across all devices
- **Dark Futuristic Theme**: Neon glows, purple gradients, cyberpunk aesthetics
- **Project Modal Viewer**: Click projects to view detailed case studies
- **Interactive Terminal**: Command-driven interface for portfolio exploration
- **Particles Background**: Floating animated particles for visual depth
- **Custom Cursor**: Glowing cursor effects
- **Resume Download**: Easy resume access from navbar

### Backend (Express + MongoDB)
- **Contact API**: `POST /api/contact` with validation and error handling
- **Email Notifications**: Nodemailer integration for contact form submissions
- **MongoDB Persistence**: Store all contact messages
- **CORS Enabled**: Ready for production deployment
- **MVC Architecture**: Clean, scalable folder structure

### Sections Included
- Hero with typing effect and 3D profile card
- About with animated cards
- Skills with skill badges and categories
- Projects with live demo and GitHub links
- Experience timeline
- Achievements showcase
- Certifications grid
- Interactive terminal
- Contact form
- Footer with social links

## Tech Stack

**Frontend:**
- React 18 + Vite
- Tailwind CSS (with custom theme)
- Framer Motion (3D animations)
- Lucide React (icons)
- Axios (API calls)

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- Nodemailer (email)
- Express Validator (input validation)

**Deployment:**
- Frontend → Vercel
- Backend → Render
- Database → MongoDB Atlas

## Quick Start

### Development (Local)

```bash
# Frontend
cd client
npm install
npm run dev
# Opens at http://localhost:3000

# Backend (in another terminal)
cd server
npm install
# Configure .env (copy from .env.example)
npm run dev
# Runs at http://localhost:5000
```

### Environment Setup

**Server (.env)**
```
MONGODB_URI=your_mongodb_atlas_connection_string
EMAIL_USER=your@gmail.com
EMAIL_PASS=your_gmail_app_password
NOTIFY_EMAIL=where@to.send
PORT=5000
```

For Gmail app password: https://myaccount.google.com/apppasswords (requires 2FA)

## Project Structure

```
portfolio/
├── client/
│   ├── src/
│   │   ├── components/       # Reusable React components
│   │   ├── pages/            # Page components (Home, etc.)
│   │   ├── hooks/            # Custom hooks (useTypewriter)
│   │   ├── data/             # Static portfolio data
│   │   ├── assets/           # Images and SVGs
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/               # Static files (resume.pdf)
│   ├── vite.config.js
│   └── tailwind.config.cjs
├── server/
│   ├── config/               # Database connection
│   ├── controllers/          # Business logic (contactController)
│   ├── models/               # Mongoose schemas (Contact)
│   ├── routes/               # API endpoints (contact routes)
│   ├── middleware/           # Custom middleware
│   ├── server.js             # Entry point
│   └── .env.example
└── DEPLOYMENT.md             # Production deployment guide
```

## Available Scripts

**Client:**
- `npm run dev` - Start dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

**Server:**
- `npm run dev` - Start with nodemon
- `npm start` - Start production

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete step-by-step production deployment instructions:
- Vercel (frontend)
- Render (backend)
- MongoDB Atlas (database)
- Gmail app passwords (email)

## Customization

### Update Portfolio Data
Edit `/client/src/data/portfolio.js` to:
- Add/modify projects with live and GitHub links
- Update skills, experiences, achievements
- Customize terminal commands

### Update Colors & Theme
Edit `/client/tailwind.config.cjs` and `/client/src/index.css` for:
- Color palette (neon, glow)
- Typography (fonts)
- Gradient effects

### Update Social Links
Edit `/client/src/components/Footer.jsx` to add your social media URLs

## Performance Optimizations

- Lazy loading sections
- Optimized Framer Motion animations
- CSS transforms for smooth 60fps
- Image optimization (SVG profile)
- Code splitting via Vite
- Production minification

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

© 2024 Nandini Nidadavolu. All rights reserved.

## Support & Questions

For deployment issues, see [DEPLOYMENT.md](./DEPLOYMENT.md)

For code issues, check:
- Frontend: `client/README.md` (if exists)
- Backend: `server/README.md`
