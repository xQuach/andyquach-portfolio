# Portfolio Website - Deployment Guide

## ✅ What's Been Built

Your modern portfolio website is complete with:

### **Design Style: Warm & Professional (Style B)**
- Cream/off-white background (#FAF7F0)
- Warm terracotta accents (#D4745B)
- Professional serif headings with clean sans-serif body text
- Responsive design (mobile, tablet, desktop)
- Card-based layout with subtle shadows

### **Sections Included:**
1. **Hero** - Your name, title (UK COO @ Kraken), tagline, and call-to-action buttons
2. **About** - Bio with key achievements pulled from your LinkedIn
3. **Experience** - Three cards for Kraken, YouLend, and Oliver Wyman with bullet points
4. **Education & Volunteering** - Cambridge credentials and Bishop Vesey's governance
5. **Contact** - Email, LinkedIn, Photography Portfolio links + "Open to work" message

### **Technical Stack:**
- Next.js 14 (React framework)
- TypeScript
- Tailwind CSS
- Optimized for SEO and performance
- Build successful ✅

---

## 📋 Next Steps

### **Step 1: Add Your Headshot** (Required)

The Hero section needs your LinkedIn profile photo:

1. Go to your LinkedIn profile
2. Click on your profile photo
3. Save/download the image
4. Rename it to `headshot.jpg`
5. Place it in: `portfolio-site/public/headshot.jpg`

**Specs:**
- Format: JPG or PNG
- Recommended: 400x400px or larger
- Must be square (1:1 aspect ratio)

---

### **Step 2: Test Locally** (Optional but recommended)

```bash
cd portfolio-site
npm run dev
```

Open http://localhost:3000 to preview your site.

Check:
- [ ] Headshot displays correctly
- [ ] All content is accurate
- [ ] Links work (email, LinkedIn, photography)
- [ ] Mobile responsive (resize browser)

---

### **Step 3: Deploy to Vercel** (Free hosting)

#### **Option A: GitHub + Vercel (Recommended)**

1. **Push to GitHub:**
   ```bash
   cd portfolio-site
   git init
   git add .
   git commit -m "Initial portfolio website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/portfolio-site.git
   git push -u origin main
   ```

2. **Connect to Vercel:**
   - Go to https://vercel.com
   - Sign in with GitHub
   - Click "Import Project"
   - Select your `portfolio-site` repo
   - Click "Deploy"
   - Vercel will auto-build and deploy

3. **You'll get a URL like:** `https://portfolio-site-abc123.vercel.app`

#### **Option B: Direct Vercel CLI**

```bash
cd portfolio-site
npx vercel
```

Follow prompts to deploy.

---

### **Step 4: Point Your Domain (andyquach.com)**

1. Go to Vercel dashboard
2. Click on your project
3. Go to "Settings" → "Domains"
4. Add custom domain: `andyquach.com`
5. Vercel will provide DNS instructions

You'll need to update your domain's DNS settings (where you bought andyquach.com):
- Add a `CNAME` record pointing to Vercel's servers
- OR update nameservers to Vercel's nameservers

**Current setup:** Your WordPress site is probably hosted somewhere else. You'll need to:
1. Export any WordPress content you want to keep
2. Update DNS to point to Vercel instead
3. The new site will replace the old WordPress site

---

## 🎨 Customization Guide

### **Update Content**

Edit files in `/components/`:

**Hero** (`components/Hero.tsx`):
- Line 14-15: Name
- Line 19-20: Title/company
- Line 23-24: Subtitle
- Line 28-30: Tagline

**About** (`components/About.tsx`):
- Lines 11-40: Bio and achievements

**Experience** (`components/Experience.tsx`):
- Lines 3-44: Update experiences array with your work history

**Education** (`components/Education.tsx`):
- Lines 12-24: Education details
- Lines 27-34: Volunteering
- Lines 37-42: Interests

**Contact** (`components/Contact.tsx`):
- Lines 10-14: Open to work message
- Lines 20-43: Contact links

### **Update Colors**

Edit `tailwind.config.ts`:

```typescript
colors: {
  cream: "#FAF7F0",      // Background
  warmGray: "#6B5E4F",    // Text
  terracotta: "#D4745B",  // Accent/buttons
  darkBrown: "#2C2416",   // Headings
}
```

### **Update Fonts** (Once deployed with internet)

When deployed to Vercel (with internet access), you can add Google Fonts back.

Edit `app/layout.tsx` - uncomment the Google Fonts import and add font variables.

See README.md for detailed instructions.

---

## 🚀 Performance & SEO

Your site is optimized for:
- ✅ Fast loading (static generation)
- ✅ SEO (metadata in layout.tsx)
- ✅ Mobile responsive
- ✅ Accessibility

**Metadata already configured:**
- Title: "Andy Quach | UK COO @ Kraken | Commercial & Product Leader"
- Description: Your tagline
- Keywords: Andy Quach, Kraken, FinTech, Commercial Strategy, etc.

---

## 📁 Project Structure

```
portfolio-site/
├── app/
│   ├── layout.tsx       # Root layout, SEO metadata
│   ├── page.tsx         # Homepage (combines all sections)
│   └── globals.css      # Global styles
├── components/
│   ├── Hero.tsx         # Hero with photo and CTA
│   ├── About.tsx        # About section
│   ├── Experience.tsx   # Work history cards
│   ├── Education.tsx    # Education + volunteering
│   └── Contact.tsx      # Contact + footer
├── public/
│   └── headshot.jpg     # ADD YOUR PHOTO HERE
└── ...config files
```

---

## 🆘 Troubleshooting

**Issue: Image not showing**
- Check file name is exactly `headshot.jpg` (lowercase)
- Check file is in `public/` folder
- Try rebuilding: `npm run build`

**Issue: Links not working**
- Check URLs in Contact.tsx (lines 20-43)
- Verify LinkedIn URL is correct

**Issue: Build fails**
- Run `npm install` again
- Check Node.js version (should be 18+)
- Check for TypeScript errors

---

## 📞 Support

Questions? Review these files:
- `README.md` - Development guide
- `DEPLOYMENT_GUIDE.md` - This file
- `public/HEADSHOT_README.txt` - Photo instructions

---

## ✅ Checklist

Before deploying:
- [ ] Add headshot.jpg to public/ folder
- [ ] Test locally (npm run dev)
- [ ] Review all content for accuracy
- [ ] Check all links work
- [ ] Test on mobile (browser responsive mode)
- [ ] Push to GitHub
- [ ] Deploy to Vercel
- [ ] Point andyquach.com domain

After deploying:
- [ ] Test live site
- [ ] Check SEO (Google "Andy Quach")
- [ ] Share with network
- [ ] Update LinkedIn with website link
