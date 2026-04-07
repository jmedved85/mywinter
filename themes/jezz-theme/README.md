# Jezz Theme - Winter CMS One-Page Theme

A modern, responsive one-page website theme built with **Winter CMS**, **Bootstrap 5**, and **vanilla JavaScript**. Features smooth animations, beautiful UI components, and a clean design.

## 🚀 Overview

This theme is a complete one-page website solution featuring:
- Modern, responsive design using Bootstrap 5
- Smooth scroll animations and transitions
- Modular structure with reusable partials
- Vanilla JavaScript (no jQuery dependency)
- SQLite database support
- Clean, semantic HTML structure

## 📁 File Structure

```
jezz-theme/
├── assets/
│   ├── css/
│   │   └── theme.css          # Custom styles and animations
│   └── js/
│       └── theme.js           # Vanilla JavaScript functionality
├── layouts/
│   └── default.htm            # Main layout template
├── pages/
│   └── home.htm               # Home page (combines all sections)
├── partials/
│   ├── site/
│   │   ├── header.htm        # Navigation header
│   │   └── footer.htm        # Footer with social links
│   └── sections/
│       ├── hero.htm          # Hero/landing section
│       ├── features.htm      # Features showcase (4 cards)
│       ├── portfolio.htm     # Portfolio grid (6 items)
│       └── contact.htm       # Contact form + info
└── theme.yaml                 # Theme configuration
```

## 🎨 Sections

### 1. Hero Section (`partials/sections/hero.htm`)
- Full-height landing area with gradient background
- Animated floating card with icon
- Call-to-action buttons
- Responsive two-column layout

### 2. Features Section (`partials/sections/features.htm`)
- 4 feature cards with icons
- Hover lift animations
- Gradient icon backgrounds
- Staggered fade-in animation
- Icons: Lightning (Fast), Phone (Responsive), Palette (Modern UI), Shield (Secure)

### 3. Portfolio Section (`partials/sections/portfolio.htm`)
- 6 portfolio items in responsive grid
- Color-coded categories
- Hover scale effects
- Placeholder icons for project types
- Call-to-action buttons on each card

### 4. Contact Section (`partials/sections/contact.htm`)
- Working contact form with validation
- 3 contact info cards (Address, Email, Phone)
- Form fields: Name, Email, Subject, Message
- Responsive layout

## 🎭 Layout & Partials

### Main Layout (`layouts/default.htm`)
The default layout includes:
- Bootstrap 5.3.0 CSS (CDN)
- Bootstrap Icons 1.11.0 (CDN)
- Custom theme.css
- Bootstrap 5 JS Bundle (CDN)
- Custom theme.js
- Winter CMS Snowboard framework
- Scroll spy for active navigation
- Meta tags for SEO

### Header (`partials/site/header.htm`)
- Fixed-top dark navbar
- Brand logo with rocket icon
- Responsive mobile menu
- Smooth scroll navigation links
- Active link highlighting

### Footer (`partials/site/footer.htm`)
- Dark theme footer
- Three-column layout (About, Quick Links, Social Media)
- Dynamic copyright year using Twig
- Social media icon links (Facebook, Twitter, Instagram, LinkedIn)

## ✨ Features & Functionality

### CSS Animations (theme.css)

1. **Fade-in on Scroll**
   - Elements with `.fade-in-up` class animate when scrolled into view
   - Uses CSS transitions triggered by JavaScript
   - Customizable delays with `data-delay` attribute

2. **Hover Effects**
   - `.hover-lift` - Cards lift up on hover with shadow
   - Feature icons rotate and scale
   - Portfolio images zoom on hover
   - Buttons translate up with shadow

3. **Floating Animation**
   - Hero card floats up and down continuously
   - Smooth infinite animation

4. **Navbar Effects**
   - Links have animated underline on hover
   - Active link indicator
   - Background blur on scroll

5. **Scroll-to-Top Button**
   - Appears after scrolling 300px
   - Smooth fade-in/fade-out
   - Hover lift effect

### JavaScript Features (theme.js)

1. **Smooth Scroll Navigation**
   - All anchor links scroll smoothly to sections
   - Accounts for fixed navbar offset (70px)
   - Auto-closes mobile menu after click

2. **Active Navigation on Scroll**
   - Highlights current section in navbar
   - Updates as user scrolls through page
   - Uses Intersection Observer API

3. **Fade-in Animation Observer**
   - Detects when elements enter viewport
   - Triggers animations with staggered delays
   - Optimized with Intersection Observer

4. **Scroll-to-Top Button**
   - Dynamically created button
   - Shows/hides based on scroll position
   - Smooth scroll to top on click

5. **Navbar Background on Scroll**
   - Changes navbar background opacity after 50px scroll
   - Adds backdrop blur effect
   - Smooth transitions

6. **Contact Form Handler**
   - Prevents default form submission
   - Validates form data
   - Shows loading state during submission
   - Displays success message
   - Resets form after submission
   - Console logs form data (ready for AJAX integration)

7. **Card Tilt Effect**
   - 3D tilt effect on hover for cards
   - Follows mouse movement
   - Perspective transform animation
   - Smooth reset on mouse leave

8. **Optional Parallax Effect**
   - Hero section parallax (commented out by default)
   - Can be enabled in init function

## 🛠️ Customization Guide

### Changing Colors

Edit CSS variables in `assets/css/theme.css`:
```css
:root {
    --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    --transition-smooth: all 0.3s ease;
}
```

Or use Bootstrap's color utilities:
- `.bg-primary`, `.bg-success`, `.bg-info`, etc.
- `.text-primary`, `.text-danger`, etc.

### Adding New Sections

1. Create partial in `partials/sections/new-section.htm`
2. Add content with proper markup
3. Include in `pages/home.htm`:
   ```twig
   {% partial 'sections/new-section' %}
   ```
4. Add navigation link in `partials/site/header.htm`

### Modifying Navigation

Edit `partials/site/header.htm`:
```html
<li class="nav-item">
    <a class="nav-link" href="#your-section">Your Section</a>
</li>
```

### Changing Layout

The layout uses Winter CMS Twig syntax:
- `{% page %}` - Renders page content
- `{% partial 'name' %}` - Includes partials
- `{% styles %}` - Injects registered styles
- `{% scripts %}` - Injects registered scripts
- `{% snowboard all %}` - Loads Winter's JS framework
- `{{ 'path'|theme }}` - Resolves theme asset paths

## 🔧 Technical Details

### Dependencies

**External (CDN):**
- Bootstrap 5.3.0 - CSS framework
- Bootstrap Icons 1.11.0 - Icon font
- No jQuery required!

**Winter CMS:**
- Snowboard framework (included)
- Twig templating engine

### Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- IE11 not supported (uses modern JS features)

### Performance
- Minimal external dependencies
- Optimized animations using CSS transforms
- Intersection Observer for efficient scroll detection
- No heavy libraries or frameworks

### SEO Features
- Semantic HTML5 structure
- Meta description support
- Proper heading hierarchy
- Alt text ready for images
- Responsive viewport meta tag

## 📱 Responsive Design

### Breakpoints (Bootstrap 5 default)
- **xs:** < 576px (Mobile portrait)
- **sm:** ≥ 576px (Mobile landscape)
- **md:** ≥ 768px (Tablets)
- **lg:** ≥ 992px (Desktop)
- **xl:** ≥ 1200px (Large desktop)
- **xxl:** ≥ 1400px (Extra large)

### Mobile Optimizations
- Collapsible hamburger menu
- Stacked layout on small screens
- Touch-friendly button sizes
- Adjusted font sizes for mobile
- Optimized padding and margins

## 🎯 Usage

### Setting as Active Theme

1. Navigate to Winter CMS backend
2. Go to **Settings → Frontend Theme**
3. Select **Jezz Theme**
4. Save settings

### Creating New Pages

Create a new file in `pages/` directory:

```twig
title = "About"
url = "/about"
layout = "default"
meta_description = "About us page"
==
<section class="py-5">
    <div class="container">
        <h1>About Us</h1>
        <p>Your content here...</p>
    </div>
</section>
```

### Adding Blog Posts (Future)

To add a blog, you can:
1. Install Winter CMS Blog plugin
2. Create `blog.htm` page
3. Use blog components in partials
4. Style with existing CSS classes

## 🔌 Integration Ready

The contact form is ready for backend integration:

```javascript
// In theme.js, replace the setTimeout in initContactForm() with:
fetch('/api/contact', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData)
})
.then(response => response.json())
.then(data => {
    // Handle success
})
.catch(error => {
    // Handle error
});
```

## 📝 Winter CMS Specifics

### Twig Extensions Used

- **Standard filters:** `|date`, `|default`
- **Winter filters:** `|theme` (resolve theme assets)
- **Winter tags:** `{% partial %}`, `{% page %}`, `{% styles %}`, `{% scripts %}`, `{% snowboard %}`

### Configuration Section

Every page and partial can have a configuration section (INI format) before the `==` separator:

```twig
title = "Page Title"
url = "/page-url"
layout = "default"
meta_description = "Description"
==
<!-- HTML content -->
```

## 🚀 Getting Started

1. **Install Winter CMS** with SQLite database
2. **Copy theme** to `themes/jezz-theme/`
3. **Create symlink** for theme assets:
   ```bash
   ln -s ../../themes/jezz-theme public/themes/jezz-theme
   # OR
   php artisan theme:sync
   ```
4. **Activate theme** in Winter CMS backend (Settings → Frontend Theme)
5. **Visit homepage** at `http://localhost:8080`
6. **Edit and refresh** - changes are instant, no compilation needed!

## 📄 File Descriptions

| File | Purpose |
|------|---------|
| `layouts/default.htm` | Main HTML structure, includes Bootstrap and assets |
| `pages/home.htm` | Home page - combines all section partials |
| `partials/site/header.htm` | Navigation bar with smooth scroll links |
| `partials/site/footer.htm` | Footer with social links and copyright |
| `partials/sections/hero.htm` | Hero section with CTA buttons |
| `partials/sections/features.htm` | Feature cards with icons |
| `partials/sections/portfolio.htm` | Portfolio grid with hover effects |
| `partials/sections/contact.htm` | Contact form and info cards |
| `assets/css/theme.css` | Custom styles, animations, responsive design |
| `assets/js/theme.js` | All interactive functionality |
| `theme.yaml` | Theme metadata and configuration |

## 🎨 Color Palette

The theme uses Bootstrap 5's default color scheme with custom gradients:

- **Primary:** Purple/Blue gradient (#667eea → #764ba2)
- **Success:** Green
- **Info:** Cyan
- **Warning:** Yellow/Orange
- **Danger:** Red
- **Dark:** Dark gray/black
- **Light:** Light gray

## 🔧 Development Workflow

### Asset Compilation

**This theme uses plain CSS and JavaScript - NO compilation required!**

Changes to `theme.css` or `theme.js` are **instant**:
1. Edit the file
2. Refresh browser (F5 or Ctrl+R)
3. Done! ✅

**Hard refresh if changes don't appear:**
- Windows/Linux: `Ctrl + F5`
- Mac: `Cmd + Shift + R`

### Theme Symlink Setup (Required Once)

Winter CMS serves theme assets from `public/themes/`. You need a symlink:

```bash
# Option 1: Manual symlink creation
ln -s ../../themes/jezz-theme public/themes/jezz-theme

# Option 2: Use Winter CMS command (syncs all themes)
php artisan theme:sync
```

**When do you need this?**
- ✅ **Once** when creating/activating a new theme
- ✅ **After** cloning the project on a new machine
- ❌ **Never** during regular development

**Verify symlink exists:**
```bash
ls -la public/themes/
# Should show: jezz-theme -> ../../themes/jezz-theme
```

### Asset Compilation (Optional)

If you want to use SASS, minification, or asset bundling:

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Compile once:**
   ```bash
   npm run dev
   ```

3. **Watch for changes:**
   ```bash
   npm run watch
   ```

4. **Production build:**
   ```bash
   npm run production
   ```

But for this theme, **plain CSS/JS is recommended** - no compilation needed!

## ⚡ Performance Tips

1. **Reduce animations on mobile** - Add media queries to disable heavy animations
2. **Lazy load images** - Add loading="lazy" to portfolio images when using real images
3. **Minify assets** - Minify CSS and JS for production
4. **Use local Bootstrap** - Download and serve Bootstrap locally instead of CDN
5. **Enable caching** - Configure Winter CMS caching in production

## 🔍 Debugging

### JavaScript Console

Enable JavaScript console logging by checking the browser console. The theme logs:
- "Jezz Theme initialized" on load
- Form data on contact form submission

### Common Issues

**Problem: Assets return 404 (theme.js or theme.css not loading)**

**Solution:** Missing symlink in `public/themes/`
```bash
# Check if symlink exists
ls -la public/themes/jezz-theme

# If not, create it:
ln -s ../../themes/jezz-theme public/themes/jezz-theme
# OR
php artisan theme:sync
```

**Problem: Changes to CSS/JS not appearing**

**Solution:** Browser cache
- Hard refresh: `Ctrl + F5` (Windows/Linux) or `Cmd + Shift + R` (Mac)
- Clear browser cache
- Check DevTools Console for errors

**Problem: Animations not working**

**Solution:** Verify JavaScript loaded
- Open DevTools Console
- Should see "Jezz Theme initialized"
- If not, check browser console for errors
- Verify `theme.js` loaded in Network tab

**Problem: Styles not applied**

**Solution:** Check CSS loaded
- Open DevTools Network tab
- Look for `theme.css` - should be 200 OK
- Verify symlink exists (see first issue above)

## 📚 Resources

- [Winter CMS Documentation](https://wintercms.com/docs)
- [Bootstrap 5 Documentation](https://getbootstrap.com/docs/5.3)
- [Bootstrap Icons](https://icons.getbootstrap.com)
- [Twig Documentation](https://twig.symfony.com/doc/3.x/)

## 🤝 Contributing

To customize or extend this theme:

1. Edit partials for content changes
2. Modify `theme.css` for styling changes
3. Update `theme.js` for functionality changes
4. Test on multiple devices and browsers
5. Clear Winter CMS cache when making changes

## 📄 License

This theme is created for use with Winter CMS. Modify and use as needed for your projects.

## ✅ Checklist for Production

- [ ] Replace placeholder content with real content
- [ ] Add real portfolio images
- [ ] Update contact information (email, phone, address)
- [ ] Configure contact form backend
- [ ] Add favicon
- [ ] Test on all major browsers
- [ ] Test responsive design on real devices
- [ ] Optimize images
- [ ] Minify CSS and JavaScript
- [ ] Enable caching
- [ ] Set up analytics
- [ ] Configure SEO meta tags
- [ ] Add social media links
- [ ] Test form validation
- [ ] Add 404 page
- [ ] Configure SSL certificate

---

**Created with ❤️ for Winter CMS**

Version: 1.0.0  
Last Updated: April 7, 2026
