# Production Deployment Checklist

Before deploying DramaPlay to production, ensure all items on this checklist are completed.

## Pre-Deployment

### Code Quality
- [ ] All console.log statements removed (except errors)
- [ ] No `any` types in TypeScript
- [ ] Code lint check passes: `npm run lint`
- [ ] Build completes without errors: `npm run build`
- [ ] No security vulnerabilities: `npm audit`

### Testing
- [ ] All key features tested manually
- [ ] Tested on Chrome, Firefox, Safari, and Edge
- [ ] Tested on mobile (iOS and Android)
- [ ] Responsive design verified (mobile, tablet, desktop)
- [ ] Accessibility checks passed

### Configuration
- [ ] Environment variables configured correctly
- [ ] Firebase project created and configured
- [ ] Firebase security rules reviewed and set
- [ ] Database indexes created if needed
- [ ] Storage bucket permissions configured

### Performance
- [ ] Lighthouse score > 80
- [ ] Images optimized
- [ ] Code splitting implemented (Vite chunks)
- [ ] CDN configured (if applicable)
- [ ] Cache headers configured

### Security
- [ ] HTTPS enabled
- [ ] Secrets not in repository (use .env.local)
- [ ] Firebase rules restrict unauthorized access
- [ ] SQL injection prevention (if using backend)
- [ ] CORS properly configured
- [ ] Rate limiting implemented (if applicable)

### Analytics & Monitoring
- [ ] Error tracking configured (Sentry, etc.)
- [ ] Analytics setup (Google Analytics, Mixpanel)
- [ ] Performance monitoring enabled
- [ ] Logging configured

## Deployment Steps

### Firebase Hosting

```bash
# 1. Build the project
npm run build

# 2. Install Firebase CLI (if not already installed)
npm install -g firebase-tools

# 3. Login to Firebase
firebase login

# 4. Initialize Firebase project (if first time)
firebase init hosting

# 5. Deploy
firebase deploy
```

### Vercel

```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Deploy
vercel --prod

# or connect GitHub repo directly at vercel.com
```

### Netlify

```bash
# 1. Install Netlify CLI
npm i -g netlify-cli

# 2. Deploy
netlify deploy --prod

# or connect GitHub repo directly at netlify.com
```

### Custom Server (Node.js)

```bash
# 1. Build
npm run build

# 2. Copy dist folder to server
scp -r dist/* user@server:/var/www/dramaplay

# 3. Configure web server (nginx/apache)
# 4. Set up SSL certificate (Let's Encrypt)
# 5. Configure domain DNS
```

## Post-Deployment

### Verification
- [ ] Website loads without errors
- [ ] All pages accessible
- [ ] Firebase data syncing correctly
- [ ] Admin panel working
- [ ] Admin login functioning
- [ ] Watchlist features working
- [ ] Search functionality working
- [ ] Theme switching working
- [ ] Video player working

### Monitoring
- [ ] Check error logs for issues
- [ ] Monitor firebase usage
- [ ] Monitor server performance
- [ ] Check analytics data incoming
- [ ] Monitor user feedback

### Documentation
- [ ] Update deployment status
- [ ] Document configuration used
- [ ] Create runbook for common issues
- [ ] Document rollback procedure

## Ongoing Maintenance

### Weekly
- [ ] Check error logs
- [ ] Monitor Firebase usage/costs
- [ ] Check performance metrics

### Monthly
- [ ] Update dependencies: `npm update`
- [ ] Security audit: `npm audit`
- [ ] Performance review
- [ ] User feedback analysis

### Quarterly
- [ ] Major version updates
- [ ] Security penetration testing
- [ ] Performance optimization
- [ ] Feature review

## Troubleshooting

### Firebase Connection Issues
- Verify API keys in environment variables
- Check Firebase security rules
- Ensure Firebase project is active
- Check network connectivity

### Performance Issues
- Run Lighthouse audit
- Check code splitting in bundle
- Optimize images
- Enable caching

### Deployment Failures
- Check build logs
- Verify environment variables
- Check disk space on server
- Review deployment provider docs

## Rollback Procedure

### Firebase Hosting
```bash
# View previous deployments
firebase hosting:releases

# Rollback to previous version
firebase hosting:clone source-version production
```

### Vercel
- Go to Deployments tab
- Click on previous deployment
- Click "Promote to Production"

### Netlify
- Go to Deploys
- Click on previous deploy
- Click "Publish deploy"

## Support & Emergency Contact

- **Email:** abirintheloop@gmail.com
- **WhatsApp:** +880 130 408 2304
- **Portfolio:** https://toiral-development.web.app

---

**Last Updated:** March 27, 2024
**Maintained By:** Md. Nafis Fuad Abir
