# Portfolio Deployment Guide

This guide will help you deploy your portfolio website to various hosting platforms.

## 🚀 Deployment Options

### 1. Vercel (Recommended)

Vercel offers the easiest deployment experience for React/Vite projects:

**Steps:**
1. Create a Vercel account at [vercel.com](https://vercel.com)
2. Install Vercel CLI: `npm install -g vercel`
3. In your project directory, run: `vercel`
4. Follow the prompts to link your project
5. Your site will be deployed automatically!

**Automatic Deployments:**
- Push to GitHub repository
- Connect repository to Vercel
- Automatic deployments on every push to main branch

### 2. Netlify

Another excellent option with continuous deployment:

**Steps:**
1. Create account at [netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Connect your GitHub repository
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click "Deploy site"

**Features:**
- Automatic HTTPS
- Custom domains
- Form handling
- Serverless functions

### 3. GitHub Pages

Free hosting directly from your GitHub repository:

**Steps:**
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json:
   ```json
   "homepage": "https://yourusername.github.io/repository-name",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Update `vite.config.ts`:
   ```typescript
   export default defineConfig({
     base: '/repository-name/',
     // ... rest of config
   })
   ```
4. Run: `npm run deploy`

### 4. Cloudflare Pages

Fast global CDN with unlimited bandwidth:

**Steps:**
1. Create account at [pages.cloudflare.com](https://pages.cloudflare.com)
2. Connect GitHub repository
3. Configure build:
   - Build command: `npm run build`
   - Build output: `dist`
4. Deploy

## ⚙️ Environment Variables

If your site uses environment variables, make sure to set them in your deployment platform:

**Vercel:**
- Go to Project Settings → Environment Variables
- Add your variables

**Netlify:**
- Go to Site settings → Build & deploy → Environment
- Add your variables

**Required Variables:**
- `VITE_SUPABASE_URL` (if using Supabase/Lovable Cloud)
- `VITE_SUPABASE_PUBLISHABLE_KEY` (if using Supabase/Lovable Cloud)

## 🔧 Build Optimization

Before deploying, ensure optimal performance:

1. **Optimize Images:**
   - Compress images using tools like TinyPNG
   - Use WebP format where possible
   - Lazy load images

2. **Code Splitting:**
   - Already configured in Vite
   - Reduces initial load time

3. **Minification:**
   - Automatic in production build
   - Run `npm run build` to test

## 📊 Performance Monitoring

After deployment, monitor performance:

- **Google Lighthouse:** Built into Chrome DevTools
- **GTmetrix:** [gtmetrix.com](https://gtmetrix.com)
- **WebPageTest:** [webpagetest.org](https://www.webpagetest.org)

**Target Scores:**
- Performance: 90+
- Accessibility: 90+
- Best Practices: 90+
- SEO: 90+

## 🌐 Custom Domain

### Vercel:
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records at your registrar

### Netlify:
1. Go to Domain settings
2. Add custom domain
3. Configure DNS or use Netlify DNS

### Recommended DNS Settings:
```
Type: A
Name: @
Value: [Platform IP]

Type: CNAME
Name: www
Value: [Platform URL]
```

## 🔒 SSL/HTTPS

All platforms provide free SSL certificates automatically:
- Vercel: Automatic Let's Encrypt
- Netlify: Automatic Let's Encrypt
- Cloudflare: Automatic SSL
- GitHub Pages: Supports HTTPS

## 📧 Contact Form Configuration

The contact form uses **client-side only** validation. To make it functional:

### Option 1: Formspree (Easiest)
1. Sign up at [formspree.io](https://formspree.io)
2. Create a form endpoint
3. Update Contact component to use endpoint

### Option 2: EmailJS
1. Sign up at [emailjs.com](https://www.emailjs.com)
2. Create email service
3. Install: `npm install @emailjs/browser`
4. Configure in Contact component

### Option 3: Backend Service
Since you have Lovable Cloud enabled, you can use the edge function approach.

## 🤖 AI Chat Integration

The AI chat is already configured with Lovable AI. After deployment:
1. Ensure Lovable Cloud is active
2. AI chat will work automatically
3. Monitor usage in Lovable dashboard

## 🔄 Continuous Deployment

### GitHub Actions (Optional)
Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - run: npm run deploy
```

## 📱 Mobile Testing

Before going live, test on multiple devices:
- iOS Safari
- Android Chrome
- Different screen sizes
- Tablet views

Use browser DevTools device emulation for quick testing.

## 🎯 SEO Checklist

- ✅ Meta tags configured
- ✅ Sitemap generated
- ✅ robots.txt present
- ✅ Open Graph tags
- ✅ Schema markup (optional)
- ✅ Google Analytics (optional)
- ✅ Fast load times

## 🚨 Troubleshooting

**Build fails:**
- Check Node version (18+ recommended)
- Clear cache: `npm run build -- --force`
- Verify all dependencies installed

**404 on refresh:**
- Add `_redirects` file (Netlify) or `vercel.json` (Vercel)
- Configure SPA routing

**Slow loading:**
- Enable caching
- Optimize images
- Check CDN configuration

## 📞 Support

For deployment issues:
- Check platform-specific documentation
- Review build logs
- Contact platform support

---

Your portfolio is now ready to be deployed! Choose your preferred platform and follow the steps above. 🚀
