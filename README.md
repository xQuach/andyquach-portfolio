# Andy Quach Portfolio Website

Modern, responsive portfolio website built with Next.js 14, TypeScript, and Tailwind CSS.

## Design Style

**Style B: Warm & Professional**
- Cream/off-white background (#FAF7F0)
- Warm terracotta accents (#D4745B)
- Serif headings (Playfair Display), sans-serif body (Inter)
- Card-based layout with subtle shadows

## Setup

1. Install dependencies:
```bash
npm install
```

2. Add headshot image:
   - Place your LinkedIn headshot as `public/headshot.jpg`
   - Recommended size: 400x400px or larger (square)

3. Run development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Build for Production

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push to GitHub
2. Connect GitHub repo to Vercel
3. Vercel will auto-deploy on every push to main
4. Configure custom domain (andyquach.com) in Vercel dashboard

## Customization

### Update Content
Edit component files in `/components`:
- `Hero.tsx` - Name, title, tagline
- `About.tsx` - Bio and achievements
- `Experience.tsx` - Work history
- `Education.tsx` - Education and volunteering
- `Contact.tsx` - Contact info and links

### Update Colors
Edit `tailwind.config.ts` to change color palette:
- `cream` - Background color
- `warmGray` - Text color
- `terracotta` - Accent color
- `darkBrown` - Headings

### Update Fonts
Edit `app/layout.tsx` to change fonts (using Google Fonts).

## Project Structure

```
portfolio-site/
├── app/
│   ├── layout.tsx       # Root layout with fonts and metadata
│   ├── page.tsx         # Home page (combines all sections)
│   └── globals.css      # Global styles and Tailwind imports
├── components/
│   ├── Hero.tsx         # Hero section with photo and CTA
│   ├── About.tsx        # About section
│   ├── Experience.tsx   # Work experience cards
│   ├── Education.tsx    # Education and volunteering
│   └── Contact.tsx      # Contact section and footer
├── public/
│   └── headshot.jpg     # Profile photo (add this)
└── ...config files
```

## Next Steps

1. Add your LinkedIn headshot as `public/headshot.jpg`
2. Review all content and customize as needed
3. Test locally (`npm run dev`)
4. Deploy to Vercel
5. Point andyquach.com to Vercel deployment
