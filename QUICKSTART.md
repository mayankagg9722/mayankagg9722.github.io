# 🚀 Quick Start Guide

## Immediate Setup (5 minutes)

### 1. Install Dependencies
```bash
cd d:\personal\portfolio
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The portfolio will be available at `http://localhost:5174` (or the next available port)

### 3. Build for Production
```bash
npm run build
```

Output will be in the `dist/` folder. Use `npm run preview` to check the prerendered
homepage before deployment. `npm run dev` renders the homepage in the browser.

## 🎨 Customization Priority

### STEP 1: Update Personal Info (10 minutes)

- `src/components/HeroPro.jsx`: name, role, introduction, portrait and résumé.
- `src/config/seo.config.js`: shared social profiles and contact email.
- `src/components/ContactPro.jsx`: mentorship and contact links.
- `index.html`: page title, social preview and linked profile metadata.

### STEP 2: Customize Projects (20 minutes)

- `src/components/ExperiencePro.jsx`: selected engineering contributions and public references.
- `src/components/ProjectsPro.jsx`: independent projects and expandable details.
- `src/components/ArticlesPro.jsx`: featured writing and article link.

### STEP 3: Update Skills & Experience (15 minutes)

- `src/components/SkillsPro.jsx`: focus areas and links to relevant work.
- `src/components/ExperiencePro.jsx`: role timeline and technology stack.
- `src/components/AboutPro.jsx` and `AwardsPro.jsx`: community work and recognition.

### STEP 4: Branding (5 minutes)

Use the dark and light theme variables in `src/index.css`. Keep the portrait
and 1200 × 630 homepage social preview in `public/` in sync with the profile.

## 🚢 Deployment Options

### Vercel (Recommended - 2 minutes)
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Click "Deploy"
5. Done! ✅

### Netlify
```bash
npm run build
# Drag dist/ folder to netlify.com/drop
```

### GitHub Pages
```bash
npm install gh-pages --save-dev
# Add to package.json scripts:
"deploy": "npm run build && gh-pages -d dist"
# Then run:
npm run deploy
```

## 📱 Testing Checklist

- [ ] All personal info updated
- [ ] Projects showcase your best work
- [ ] Focus areas and technology stack reflect expertise
- [ ] Email, profile and mentoring links work
- [ ] Dark/light mode toggle smooth
- [ ] Mobile responsive (test on phone)
- [ ] All links work
- [ ] Fast load time (< 3s)

## 🎯 Next Steps

1. **Gather Content**: Collect project details, metrics, screenshots
2. **Take Screenshots**: Capture before/after comparisons
3. **Write Impact Stories**: Quantify achievements (%, $, time saved)
4. **Test Everything**: Check all interactions work smoothly
5. **Get Feedback**: Share with 2-3 people before public launch
6. **SEO Optimize**: Update meta tags in `index.html`
7. **Analytics**: Check the [privacy notice](public/privacy.html) and [verify GA4, Umami and the shared opt-out](SEO_GUIDE.md#google-analytics-4-and-umami) after deployment
8. **Share**: Post on LinkedIn, Twitter, Reddit

## 🆘 Common Issues

### Port Already in Use
```bash
# Kill the process or the app will use next available port automatically
```

### Prerender issues
If the homepage build reports a missing `window` or `document`, move browser-only
logic into an event handler or effect. Verify that `dist/index.html` contains the profile.

## 💡 Pro Tips

1. **Content First**: Write all content before customizing design
2. **Real Metrics**: Use actual numbers (X% improvement, $Y saved)
3. **Visual Hierarchy**: Most important projects first
4. **Mobile Testing**: 50%+ traffic will be mobile
5. **Fast Hosting**: Vercel/Netlify have global CDN
6. **Regular Updates**: Add new projects quarterly
7. **A/B Test CTAs**: Try different call-to-action phrases
8. **Analytics Matter**: Track what sections get most engagement

## 📞 Support

For questions or issues:
- Check README.md for detailed docs
- Review component comments in code
- Test in different browsers
- Verify all dependencies installed

---

**Time Investment Summary:**
- Initial Setup: 5 min
- Content Customization: 45 min
- Testing & Polish: 30 min
- Deployment: 5 min
- **Total: ~90 minutes to a premium live portfolio**

---

Good luck building something amazing! 🚀
