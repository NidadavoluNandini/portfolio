# Deployment Guide for Nandini's Portfolio

This guide walks through deploying the full-stack portfolio to production.

## Frontend Deployment (Vercel)

### Prerequisites
- Vercel account ([vercel.com](https://vercel.com))
- GitHub account with your code pushed

### Steps

1. **Connect GitHub Repository**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your portfolio repository
   - Select `client` as the root directory

2. **Build Settings**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

3. **Environment Variables**
   - Add `VITE_API_URL`: Your deployed backend URL (e.g., `https://api.yourdomain.com`)

4. **Deploy**
   - Click Deploy and wait for build to complete
   - Your site will be live at a Vercel URL

5. **Custom Domain (Optional)**
   - Settings → Domains
   - Add your custom domain (e.g., `nandini.dev`)

## Backend Deployment (Render)

### Prerequisites
- Render account ([render.com](https://render.com))
- GitHub account with code pushed

### Steps

1. **Create New Web Service**
   - Go to [render.com/dashboard](https://render.com/dashboard)
   - New → Web Service
   - Connect your GitHub repository

2. **Build & Start Commands**
   - Root Directory: `server`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment: Node

3. **Environment Variables**
   - Add from your `.env` file:
     ```
     MONGODB_URI=<your-mongodb-connection-string>
     EMAIL_USER=<your-gmail>
     EMAIL_PASS=<your-gmail-app-password>
     NOTIFY_EMAIL=<where-to-send-emails>
     ```

4. **Deploy**
   - Create Web Service
   - Build and deploy automatically

5. **Get Backend URL**
   - Copy the service URL (e.g., `https://portfolio-api.onrender.com`)
   - Use this as `VITE_API_URL` in Vercel

## Database Setup (MongoDB Atlas)

### Steps

1. **Create Account & Project**
   - Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
   - Create account, create free cluster (M0)

2. **Create Database User**
   - Go to Database Access
   - Add Database User (create username/password)
   - Grant read/write to any database

3. **Allow IP Access**
   - Go to Network Access
   - Add IP Address → Allow From Anywhere (`0.0.0.0/0`)

4. **Get Connection String**
   - Click Clusters → Connect
   - Copy connection string
   - Replace `<username>` and `<password>` with your database user credentials
   - Replace `<dbname>` with `portfolio`

5. **Set MONGODB_URI**
   - Format: `mongodb+srv://username:password@cluster.mongodb.net/portfolio?retryWrites=true&w=majority`
   - Add to Render environment variables

## Email Setup (Gmail)

### Generate App Password

1. Enable 2-Factor Authentication on your Gmail account
2. Go to myaccount.google.com/apppasswords
3. Select Mail and Windows Computer
4. Copy generated 16-character password
5. Use as `EMAIL_PASS` in environment variables

## CORS Setup

Your backend already has CORS enabled for all origins. For production security, update `server/server.js`:

```javascript
app.use(cors({
  origin: 'https://yourdomain.com',
  credentials: true
}))
```

## Testing Deployment

1. **Frontend**: Visit your Vercel URL
2. **Contact Form**: Fill form and submit
3. **Check Email**: Should receive contact message at `NOTIFY_EMAIL`
4. **Project Links**: Click project cards to open modal and view Live Demo/GitHub links

## Troubleshooting

### Email Not Sending
- Check `EMAIL_USER` and `EMAIL_PASS` in Render environment
- Verify Gmail app password is correct
- Check inbox for blocked security alerts from Google

### CORS Errors
- Frontend is on Vercel (e.g., https://portfolio.vercel.app)
- Backend is on Render (e.g., https://api.onrender.com)
- Make sure `VITE_API_URL` in frontend matches backend URL

### MongoDB Connection Issues
- Verify connection string format
- Check Network Access allows your IP
- Ensure database user has correct permissions

## Production Checklist

- [ ] Frontend deployed to Vercel
- [ ] Backend deployed to Render
- [ ] MongoDB Atlas cluster created
- [ ] Email credentials configured
- [ ] CORS updated for your domain
- [ ] Contact form tested end-to-end
- [ ] Resume PDF downloadable
- [ ] Project links working
- [ ] Custom domain configured
- [ ] SSL certificate active

## Support

For issues with:
- **Vercel**: [vercel.com/support](https://vercel.com/support)
- **Render**: [render.com/docs](https://render.com/docs)
- **MongoDB**: [mongodb.com/support](https://mongodb.com/support)
