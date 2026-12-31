# SEO Optimization Guide

## Overview
This portfolio has been optimized for search engines with comprehensive SEO best practices implemented.

## SEO Features Implemented

### 1. **Meta Tags & Open Graph**
- ✅ Comprehensive title and description
- ✅ Open Graph tags for social media sharing (Facebook, LinkedIn)
- ✅ Twitter Card tags for Twitter/X sharing
- ✅ Proper keyword optimization
- ✅ Author and language meta tags
- ✅ Robots meta tag for crawler instructions

### 2. **Structured Data (Schema.org)**
The homepage links three JSON-LD entities by `@id`:
- **ProfilePage**: The portfolio, with Mayank as its main entity
- **Person**: The engineering profile, employer and public accounts
- **WebSite**: The site and its author

The Vite production build prerenders the React homepage before publishing. Check
`npm run preview` with JavaScript disabled: the heading, work, article link and résumé
should be present. Keep browser-only APIs out of component render functions so the
build can render the same tree in Node. React hydrates this markup on page load.

The [Azure SRE Agent article](public/articles/azure-sre-agent.html) includes static
`BlogPosting` JSON-LD. Keep the headline aligned with the visible heading and the author URL
with the portfolio. Use the simplified 1200 x 630 social image for Open Graph and X, and
the 16:9, 4:3 and square artwork for search. The homepage uses the square artwork.
Update the article card in `src/components/ArticlesPro.jsx`. List canonical pages,
not section fragments, in the sitemap.

### 3. **Technical SEO**
- ✅ `robots.txt` - Crawler instructions
- ✅ `sitemap.xml` - Site structure for search engines
- ✅ Canonical URLs - Prevents duplicate content issues
- ✅ Semantic HTML5 - Proper use of `<main>`, `<section>`, `<article>`
- ✅ ARIA labels for accessibility
- ✅ Optimized image alt text
- ✅ Performance optimization (code splitting, minification)

### 4. **Performance Optimizations**
- ✅ Vite build optimizations
- ✅ Code splitting for faster load times
- ✅ Terser minification
- ✅ Vendor chunk separation
- ✅ Prerendered homepage and preloaded WebP portrait
- ✅ Font preconnect hints

### 5. **Image Optimization**
- ✅ Descriptive alt text with keywords
- ✅ Width and height attributes
- ✅ Lazy loading where appropriate
- ✅ Proper image formats (SVG, JPG)

## SEO Checklist

### Pre-Deployment
- [ ] Update `sitemap.xml` lastmod dates
- [ ] On first publication, add the actual publication date to the article's byline,
  `datePublished` in JSON-LD and `article:published_time` in Open Graph. Use ISO 8601
  for metadata. Don't use a draft or build date as the publication date.
- [ ] Keep the visible update date, `dateModified`, `article:modified_time` and the article's
  sitemap `lastmod` consistent with the latest substantive edit.
- [ ] Verify all social media links in structured data
- [ ] Verify that **Copy skill template** matches the [sample skill](public/articles/backup-investigation.md)
  and that the [evaluation checklist](public/articles/incident-evaluation-checklist.md) downloads.
- [ ] Test Open Graph tags using [Facebook Debugger](https://developers.facebook.com/tools/debug/)
- [ ] Test Twitter Cards using [Twitter Card Validator](https://cards-dev.twitter.com/validator)
- [ ] Validate structured data using [Google Rich Results Test](https://search.google.com/test/rich-results)

### Post-Deployment
- [ ] Check that the public article and its cover image return HTTP 200. Use [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) to refresh any cached preview. Check LinkedIn, X (Twitter) and **Copy link** beside the byline and at the end of the article. Local previews do not open the composers.
- [ ] Submit sitemap to Google Search Console: `https://search.google.com/search-console`
- [ ] Submit sitemap to Bing Webmaster Tools: `https://www.bing.com/webmasters`
- [ ] Verify robots.txt is accessible: `https://mayankagg9722.github.io/robots.txt`
- [ ] Verify sitemap is accessible: `https://mayankagg9722.github.io/sitemap.xml`
- [ ] Check mobile-friendliness: [Google Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)
- [ ] Check page speed: [PageSpeed Insights](https://pagespeed.web.dev/)
- [ ] Monitor Core Web Vitals in Search Console

## Key SEO URLs

### Files
- **Robots.txt**: `/public/robots.txt`
- **Sitemap**: `/public/sitemap.xml`
- **SEO Utility**: `/src/utils/seo.js`

### Important Sections
- Home: `/#home`
- Articles: `/#articles`
- Azure SRE Agent: `/articles/azure-sre-agent.html`
- Selected work: `/#work`
- About and community: `/#about`
- Experience: `/#experience`
- Projects: `/#projects`
- Skills: `/#skills`
- Awards: `/#awards`
- Contact: `/#contact`

## Keywords Targeted

**Primary Keywords:**
- Mayank Aggarwal
- Senior Software Engineer
- Microsoft Engineer

**Secondary Keywords:**
- Agentic AI and engineering workflows
- Azure SRE Agent
- Cloud resilience
- Azure Cosmos DB
- Kubernetes Expert
- Cloud Infrastructure
- Distributed Systems
- Azure Kubernetes Service (AKS)
- Cloud Architecture
- DevOps
- System Design
- Data Protection
- Microservices

## Social Media Optimization

### Open Graph Preview
- **Title**: Mayank Aggarwal | Senior Software Engineer at Microsoft
- **Description**: Selected engineering work and writing on agentic AI, cloud resilience and distributed systems.
- **Image**: `public/portfolio-social.png` (1200 × 630)

### Twitter Card Preview
- **Card Type**: Summary Large Image
- **Optimized for**: LinkedIn, Twitter/X, Facebook, Discord

## Monitoring & Analytics

### Recommended Tools
1. **Google Search Console** - Monitor search performance
2. **Google Analytics 4 and Umami** - Compare visitors, views and engagement on the homepage and articles.
3. **Bing Webmaster Tools** - Bing search performance
4. **PageSpeed Insights** - Performance monitoring
5. **Lighthouse** - Overall site quality audit

### Key Metrics to Track
- Organic search traffic
- Keyword rankings
- Click-through rates (CTR)
- Core Web Vitals scores
- Page load times
- Mobile usability

### Google Search Console

1. After publication, check that the canonical article and cover image both return HTTP 200.
2. In [Search Console](https://search.google.com/search-console), use the verified
   `https://mayankagg9722.github.io/` property. If verification is needed, use Google's
   HTML file or meta tag method rather than relying on the analytics script.
3. Submit `https://mayankagg9722.github.io/sitemap.xml`. Inspect the article's canonical
   URL with **URL Inspection**, test the live page and request indexing if needed.
4. In **Performance > Search results**, filter by the exact article URL. Compare clicks,
   impressions, click-through rate, average position and queries over time. These metrics
   describe Google Search, not LinkedIn referrals or total site traffic.

### Google Analytics 4 and Umami

The homepage and articles use [one shared loader](public/analytics.js) on
`https://mayankagg9722.github.io`. GA4 (with cookies) and Umami Cloud (cookieless) are on
by default without a banner. Neither runs in previews or on the [privacy page](public/privacy.html).
Do not use this default where prior consent is required.

- **Privacy & Analytics** in either footer opens the shared opt-out. **Turn off both**
  clears this site's GA4 cookies and disables collection across open tabs. Prior declines
  are honored. Clearing site data restores the default; unreadable preferences disable tracking.
- Include `<script defer src="/analytics.js"></script>` once in each article's `<head>`
  and link the footer to `/privacy.html`. Do not embed additional vendor tags.
- Verify **Reports > Realtime** in [Google Analytics](https://analytics.google.com/) and
  [Umami Cloud](https://cloud.umami.is/). Compare the reports separately, not as a sum.
  Opt-outs, browser blocking and different visitor definitions affect counts.
- Both receive `article_scroll_50`, `article_scroll_90` and `article_scroll_100` once per
  page load when those depths are reached. A jump to an anchor can also reach a threshold;
  these are not proof of reading. `illustration_expand`, `copy_link_click`, `linkedin_share_click`,
  `twitter_share_click`, `skill_copy_click`, `skill_download_click`, `checklist_download_click`,
  `resume_download_click` and `topmate_click` record interactions, not completed shares or downloads.
- For a date range, open **Reports > Engagement > Pages and screens**. Select **Page path and screen class**
  to compare `/` and `/articles/azure-sre-agent.html`. **Active users** counts distinct active users;
  **Views** includes repeat visits. Use the report total for the whole site, not the sum of page users.
- Use **Content group** to compare `Portfolio` and `Articles`. For campaign links, use non-personal
  `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` or `utm_term` values. The configured page
  URL omits other query parameters and fragments.

Before publishing, review the privacy notice, Google Analytics property settings and any
consent requirements for the audience.

## Best Practices

### Content Updates
- Update sitemap.xml `<lastmod>` when content changes
- Keep meta descriptions under 160 characters
- Keep title tags under 60 characters
- Use natural keyword placement (avoid keyword stuffing)

### Performance
- Keep JavaScript bundle sizes optimized
- Use lazy loading for below-fold images
- Minimize render-blocking resources
- Optimize Core Web Vitals (LCP, FID, CLS)

### Accessibility = SEO
- Use semantic HTML
- Provide descriptive alt text
- Ensure keyboard navigation
- Maintain proper heading hierarchy
- Use ARIA labels appropriately

## Future Enhancements

### Potential Additions
1. **Blog Section** - Regular content for SEO
2. **Case Studies** - Detailed project write-ups
3. **RSS Feed** - Content syndication
4. **AMP Pages** - Mobile optimization
5. **PWA Features** - Installable web app
6. **Breadcrumbs** - Improved navigation
7. **FAQ Schema** - Rich snippets opportunity

## Testing Commands

```bash
# Build for production
npm run build

# Preview production build
npm run preview

# Deploy to GitHub Pages
npm run deploy
```

## Resources

- [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Schema.org Documentation](https://schema.org/)
- [Web.dev SEO Guide](https://web.dev/lighthouse-seo/)
- [Moz Beginner's Guide to SEO](https://moz.com/beginners-guide-to-seo)

---

**Last Updated**: November 24, 2025
