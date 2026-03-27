# DramaPlay Deployment Guide

Complete step-by-step guide to deploy DramaPlay to various hosting platforms.

---

## 📋 Prerequisites

- Project cloned locally
- All dependencies installed: `npm install`
- `.env.local` file configured with Firebase credentials
- Build tested: `npm run build`

---

## 🔥 Firebase Hosting (Recommended)

Firebase Hosting is the recommended platform for DramaPlay due to tight Firebase integration.

### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click **"Create a project"**
3. Enter project name: `dramaplay`
4. Accept terms and create project
5. Wait for project to be created

### Step 2: Set Up Hosting

1. In Firebase Console, click **"Hosting"** (left sidebar)
2. Click **"Get Started"**
3. Follow the setup wizard

### Step 3: Install Firebase CLI

```bash
# Install globally
npm install -g firebase-tools

# Verify installation
firebase --version
```

### Step 4: Login to Firebase

```bash
firebase login
```

This will open your browser to authenticate with Google.

### Step 5: Initialize Firebase Hosting

```bash
cd /path/to/dramaplay

# Initialize Firebase
firebase init hosting

# When prompted:
# ? What do you want to use as your public directory? dist
# ? Configure as a single-page app (rewrite all urls to index.html)? Yes
# ? Set up automatic builds and deploys with GitHub? (optional)
```

### Step 6: Build and Deploy

```bash
# Build for production
npm run build

# Deploy to Firebase
firebase deploy

# Or deploy only hosting
firebase deploy --only hosting
```

### Step 7: Access Your Application

After deployment completes, you'll see a URL like:
```
https://dramaplay-xxxxx.web.app
```

Visit this URL to see your live application.

### Step 8: Set Up Custom Domain (Optional)

1. In Firebase Console, go to **Hosting**
2. Click **"Connect domain"**
3. Enter your domain
4. Follow DNS instructions
5. Wait for SSL certificate generation

### Firebase CLI Commands

```bash
# View deployments
firebase hosting:releases

# View real-time logs
firebase functions:log

# Deploy with message
firebase deploy --message "Version 1.0.0"

# Rollback
firebase hosting:clone source:version production
```

---

## ✉️ Vercel Deployment

Vercel provides excellent Next.js and React support with automatic CI/CD.

### Method 1: GitHub Integration (Recommended)

1. Push your code to GitHub
2. Go to [Vercel.com](https://vercel.com)
3. Click **"New Project"**
4. Select your GitHub repository
5. Configure:
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Add environment variables from `.env.local`
7. Click **"Deploy"**

### Method 2: Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Environment Variables in Vercel

1. Go to Project Settings
2. Select **"Environment Variables"**
3. Add each variable:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - etc.

### Access Your Application

Your app will be available at:
```
https://dramaplay.vercel.app
```

---

## 🚀 Netlify Deployment

Netlify provides seamless static hosting with great developer experience.

### Method 1: GitHub Integration (Recommended)

1. Push your code to GitHub
2. Go to [Netlify.com](https://netlify.com)
3. Click **"New site from Git"**
4. Select your GitHub repository
5. Configure:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Add environment variables
7. Click **"Deploy site"**

### Method 2: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

### Environment Variables in Netlify

1. Go to Site Settings → General
2. Scroll to **"Build & deploy"**
3. Click **"Environment"**
4. Add variables

---

## 🖥️ Custom Server Deployment (VPS/Dedicated)

For providers like Linode, DigitalOcean, AWS, Heroku, etc.

### Prerequisites

- Ubuntu/Debian server (or similar)
- Node.js 16+
- Nginx or Apache installed
- SSL certificate (Let's Encrypt free)

### Step 1: Prepare Server

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Verify installation
node --version
npm --version
```

### Step 2: Set Up Application Directory

```bash
# Create app directory
sudo mkdir -p /var/www/dramaplay
cd /var/www/dramaplay

# Set permissions
sudo chown $(whoami):$(whoami) /var/www/dramaplay
```

### Step 3: Clone and Build

```bash
# Clone repository
git clone https://github.com/abira1/dramaplay.git .

# Install dependencies
npm install

# Create .env.local with production values
nano .env.local
# Add your Firebase credentials

# Build for production
npm run build
```

### Step 4: Set Up Nginx

Create `/etc/nginx/sites-available/dramaplay`:

```nginx
server {
    listen 80;
    server_name yourdomain.com;
    
    # Redirect HTTP to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com;
    
    # SSL certificates from Let's Encrypt
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    
    # Security headers
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    
    root /var/www/dramaplay/dist;
    index index.html;
    
    # Gzip compression
    gzip on;
    gzip_types text/plain text/css text/javascript application/javascript;
    
    # SPA routing
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

Enable the site:
```bash
sudo ln -s /etc/nginx/sites-available/dramaplay /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Step 5: Set Up SSL with Let's Encrypt

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx -y

# Generate SSL certificate
sudo certbot certonly --nginx -d yourdomain.com

# Auto-renewal
sudo systemctl enable certbot.timer
```

### Step 6: Set Up Process Manager (PM2)

```bash
# Install PM2
sudo npm install -g pm2

# Create ecosystem config in /var/www/dramaplay/ecosystem.config.js
```

Create `ecosystem.config.js`:

```javascript
module.exports = {
  apps: [{
    name: 'dramaplay',
    script: 'npm',
    args: 'run preview',
    instances: 1,
    exec_mode: 'cluster',
    watch: false
  }]
};
```

Start with PM2:
```bash
cd /var/www/dramaplay
pm2 start ecosystem.config.js
pm2 startup
pm2 save
```

### Step 7: Monitor Logs

```bash
# View logs
pm2 logs dramaplay

# Monitor processes
pm2 monit
```

---

## 🚨 Troubleshooting

### Build Fails

```bash
# Clear cache
rm -rf node_modules dist
npm install
npm run build

# Check for errors
npm run lint
```

### Firebase Connection Issues

1. Verify `.env.local` has correct values
2. Check Firebase project is active
3. Test Firebase security rules:
   ```bash
   firebase emulators:start
   ```

### 404 on page refresh

Make sure your hosting provider's routing is set to serve `index.html` for all routes (SPA configuration).

### Slow Performance

```bash
# Analyze bundle
npm run build -- --analyze

# Optimize images
# Use tools like ImageOptim or TinyPNG
```

---

## 📊 Post-Deployment Monitoring

### Firebase Console

- Monitor usage and costs
- Check error logs
- Review real-time database activity

### Performance

- Use Lighthouse: DevTools → Lighthouse
- Monitor Core Web Vitals
- Check Page Speed Insights

### Uptime Monitoring

Use services like:
- [UptimeRobot](https://uptimerobot.com) - Free
- [Pingdom](https://www.pingdom.com) - Paid

---

## 🔄 Continuous Deployment (CI/CD)

### GitHub Actions (Recommended)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Firebase

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm install
      
      - name: Build
        run: npm run build
      
      - name: Deploy to Firebase
        uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          repoToken: ${{ secrets.GITHUB_TOKEN }}
          firebaseServiceAccount: ${{ secrets.FIREBASE_SERVICE_ACCOUNT }}
          channelId: live
          projectId: dramaplay
```

---

## 📞 Support

- **Email:** abirintheloop@gmail.com
- **WhatsApp:** +880 130 408 2304
- **Portfolio:** https://toiral-development.web.app

---

**Last Updated:** March 27, 2024  
**Maintained By:** Md. Nafis Fuad Abir
