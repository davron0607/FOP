# Deployment Guide

This guide provides detailed instructions for deploying the Project Management SaaS application to various hosting platforms.

## Pre-deployment Checklist

- [ ] All dependencies installed and tested locally
- [ ] Production build creates successfully (`npm run build`)
- [ ] Environment variables configured (if needed)
- [ ] Integration API keys secured
- [ ] Performance optimizations applied

## Deployment Options

### 1. Vercel (Recommended for React Apps)

**Automatic Deployment:**
1. Push your code to GitHub/GitLab/Bitbucket
2. Visit [vercel.com](https://vercel.com) and sign up
3. Click "New Project" and import your repository
4. Configure build settings:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Click "Deploy"

**Manual Deployment:**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from project directory
vercel

# Follow prompts to configure deployment
```

**Custom Domain:**
1. Go to your project dashboard on Vercel
2. Navigate to Settings > Domains
3. Add your custom domain
4. Configure DNS records as instructed

### 2. Netlify

**Drag & Drop Deployment:**
1. Run `npm run build` locally
2. Visit [netlify.com](https://netlify.com) and sign up
3. Drag the `dist` folder to the deployment area

**Git Integration:**
1. Connect your repository to Netlify
2. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: 18 (in Environment variables)
3. Click "Deploy site"

**Environment Variables:**
1. Go to Site settings > Environment variables
2. Add any required variables
3. Redeploy the site

### 3. AWS S3 + CloudFront

**S3 Setup:**
```bash
# Install AWS CLI
npm install -g aws-cli

# Configure AWS credentials
aws configure

# Create S3 bucket
aws s3 mb s3://your-app-name --region us-east-1

# Enable static website hosting
aws s3 website s3://your-app-name --index-document index.html --error-document index.html
```

**Deploy to S3:**
```bash
# Build the application
npm run build

# Sync files to S3
aws s3 sync dist/ s3://your-app-name --delete
```

**CloudFront Setup:**
1. Create CloudFront distribution
2. Set S3 bucket as origin
3. Configure custom error pages (404 → /index.html)
4. Enable compression
5. Set up custom domain and SSL certificate

### 4. DigitalOcean App Platform

1. Create account at [DigitalOcean](https://digitalocean.com)
2. Go to Apps section and click "Create App"
3. Connect your repository
4. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Choose plan and deploy

### 5. GitHub Pages

**Setup:**
```bash
# Install gh-pages package
npm install --save-dev gh-pages

# Add to package.json scripts
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

**Deploy:**
```bash
npm run deploy
```

**Configuration:**
1. Go to repository Settings > Pages
2. Select "gh-pages" branch as source
3. Custom domain configuration (optional)

### 6. Firebase Hosting

**Setup:**
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase in project
firebase init hosting
```

**Configuration (firebase.json):**
```json
{
  "hosting": {
    "public": "dist",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```

**Deploy:**
```bash
npm run build
firebase deploy
```

## Environment Configuration

### Production Environment Variables

Create `.env.production` file:
```env
VITE_API_URL=https://your-api-domain.com
VITE_APP_ENV=production
VITE_ANALYTICS_ID=your-analytics-id
```

### Security Considerations

1. **API Keys**: Never expose sensitive API keys in frontend code
2. **HTTPS**: Always use HTTPS in production
3. **CSP Headers**: Configure Content Security Policy
4. **CORS**: Set up proper CORS policies for APIs

## Performance Optimizations

### Build Optimizations
```bash
# Analyze bundle size
npm run build -- --analyze

# Enable gzip compression (server-level)
# Configure in hosting platform settings
```

### Caching Strategy
- Static assets: Cache for 1 year
- HTML files: Cache for 1 hour
- API responses: Cache based on data freshness

### CDN Configuration
- Enable compression (gzip/brotli)
- Set up proper cache headers
- Configure geographic distribution

## Monitoring & Analytics

### Error Tracking (Sentry)
```bash
npm install @sentry/react @sentry/tracing
```

Add to main.tsx:
```typescript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  environment: "production",
});
```

### Analytics (Google Analytics)
```bash
npm install gtag
```

### Performance Monitoring
- Set up Core Web Vitals tracking
- Monitor bundle size changes
- Track user interactions and errors

## Troubleshooting

### Common Issues

**Build Fails:**
- Check Node.js version (18+)
- Clear node_modules and reinstall
- Check for TypeScript errors

**Routing Issues (404 on refresh):**
- Configure server to serve index.html for all routes
- Set up proper rewrites/redirects

**Environment Variables Not Working:**
- Ensure variables start with `VITE_`
- Check deployment platform configuration
- Verify build process includes env vars

**Performance Issues:**
- Enable compression
- Optimize images and assets
- Implement code splitting
- Use CDN for static assets

### Debug Commands
```bash
# Check build output
npm run build && ls -la dist/

# Test production build locally
npm run preview

# Check bundle size
npm run build -- --analyze
```

## Maintenance

### Regular Updates
- Update dependencies monthly
- Monitor security vulnerabilities
- Review and update environment variables
- Check hosting platform updates

### Backup Strategy
- Regular code backups (Git)
- Database backups (if applicable)
- Configuration backups
- Asset backups

### Monitoring Checklist
- [ ] Uptime monitoring
- [ ] Error rate tracking
- [ ] Performance metrics
- [ ] Security scanning
- [ ] SSL certificate renewal

## Support

For deployment issues:
1. Check platform-specific documentation
2. Review error logs and build outputs
3. Test locally with production build
4. Contact platform support if needed

Remember to test thoroughly in a staging environment before deploying to production!