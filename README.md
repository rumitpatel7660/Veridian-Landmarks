# Veridian Landmarks — Luxury Real Estate Website

A premium, cinematic luxury real-estate website built with HTML5, Tailwind CSS, and Vanilla JavaScript. Designed to communicate trust, sophistication, and architectural excellence — comparable to internationally recognized developers.

![Veridian Landmarks](https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80)

## Features

- **Cinematic hero** with slow zoom animation and gradient overlay
- **Animated statistics** with intersection observer counters
- **Featured projects** with hover elevation, gold accents, and image zoom
- **Architectural storytelling** with alternating layouts and glassmorphism
- **Masonry gallery** with full-screen lightbox
- **Testimonial slider** with auto-play
- **Form validation** on contact and inquiry forms
- **Sticky navigation** — transparent on hero, solid on scroll
- **Premium micro-interactions** — fade, parallax, scroll progress bar
- **Floating WhatsApp**, sticky inquiry button, back-to-top
- **Property quick inquiry modal**
- **Fully responsive** — 320px to 1920px
- **SEO optimized** — meta tags, Open Graph, structured data
- **Single config file** for easy client customization

## Project Structure

```
/
├── index.html              # Homepage (all sections)
├── about.html              # Company story & values
├── projects.html           # Full project portfolio
├── project-details.html    # Dynamic project detail page
├── contact.html            # Contact form & info
│
├── components/
│   ├── navbar.html         # Reusable navigation
│   └── footer.html         # Reusable footer + modals
│
├── assets/
│   ├── images/             # Logo & local images
│   ├── videos/             # Hero video (optional)
│   ├── css/
│   │   └── style.css       # Design system & components
│   └── js/
│       ├── config.js       # ⭐ CLIENT CUSTOMIZATION PANEL
│       ├── components.js   # Navbar/footer loader
│       ├── animations.js   # Scroll animations & sliders
│       └── main.js         # Forms, modals, dynamic content
│
└── README.md
```

## Quick Start

This site uses `fetch()` to load reusable navbar and footer components. **You must serve it through a local web server** (opening `index.html` directly via `file://` will not load components).

### Option 1: VS Code Live Server
1. Install the **Live Server** extension
2. Right-click `index.html` → **Open with Live Server**

### Option 2: Python
```bash
# Python 3
python -m http.server 8080

# Then open http://localhost:8080
```

### Option 3: Node.js
```bash
npx serve .
```

## Client Customization

**All content is controlled from a single file:**

```
assets/js/config.js
```

Edit `SITE_CONFIG` to update:

| Setting | Key |
|---------|-----|
| Company name & tagline | `company` |
| Phone, email, WhatsApp | `contact` |
| Social media links | `social` |
| SEO meta data | `seo` |
| Hero section | `hero` |
| Statistics counters | `stats` |
| Featured projects | `featuredProjects` |
| Architectural story | `architecturalStory` |
| Why invest cards | `whyInvest` |
| Gallery images | `gallery` |
| Testimonials | `testimonials` |
| Project details | `projectDetails` |
| Navigation links | `navLinks` |

### Example: Change Company Name
```javascript
company: {
  name: "Your Company Name",
  logoText: "Your",
  logoSubtext: "Brand",
  // ...
}
```

### Example: Add a New Project
```javascript
featuredProjects: [
  {
    id: "new-project",
    name: "Project Name",
    location: "City, State",
    type: "Luxury Residences",
    area: "2,000 – 5,000 sq.ft.",
    price: "₹10 Cr onwards",
    image: "assets/images/project.jpg",
    featured: true,
  },
  // ...
]
```

Also add matching entry in `projectDetails` for the detail page.

### Example: Replace Hero Video
Place your video at `assets/videos/hero.mp4` and update:
```javascript
hero: {
  video: "assets/videos/hero.mp4",
  image: "assets/images/hero-poster.jpg", // fallback poster
}
```

## Design System

### Colors (CSS Custom Properties)
```css
--black: #0D0D0D
--charcoal: #171717
--gold: #C7A15A
--gold-light: #D9B36C
--white: #FFFFFF
--gray: #F5F5F5
--glass: rgba(255,255,255,0.08)
```

### Typography
- **Headings:** Playfair Display, Cormorant Garamond
- **Body:** Inter, Poppins

## Pages

| Page | URL | Description |
|------|-----|-------------|
| Home | `index.html` | Full cinematic experience with all sections |
| About | `about.html` | Company legacy, mission, vision, values |
| Projects | `projects.html` | Complete project portfolio |
| Project Details | `project-details.html?id=azure-heights` | Dynamic project page |
| Contact | `contact.html` | Full contact form with validation |

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance Tips

1. Replace Unsplash URLs with optimized local WebP images
2. Add a compressed hero video under 5MB for best LCP
3. Use `loading="lazy"` on below-fold images (already implemented)
4. Host fonts locally for production

## License

This project is provided as a premium website template. Customize freely for your luxury real estate brand.

---

**Veridian Landmarks** — Building Tomorrow's Landmarks
