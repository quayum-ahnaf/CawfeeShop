# Roast & Co. | Luxury Specialty Coffee Roaster Landing Page

An ultra-premium, conversion-focused single-page landing page designed for **Roast & Co.**, a luxury specialty coffee roaster. This project showcases a minimalist editorial design, high-end typography, glassmorphism, and fluid animations built entirely on vanilla web technologies.

## ✨ Features

- **Editorial Design System**: Luxurious dark theme using charcoal/obsidian surfaces, cream text, and metallic amber accents.
- **Glassmorphic Navigation**: A sticky header with a backdrop blur effect and a fully responsive mobile drawer navigation menu.
- **Interactive Roasting Process Tabs**: An interactive steps section that swaps active content, descriptions, and high-quality process images seamlessly.
- **Cinematic Video Story Modal**: A smooth overlay video player triggered from the Hero CTA, featuring backdrop-blur styling.
- **Micro-interactions & Product Cards**: Responsive product grid utilizing custom packaging assets with elevate-on-hover triggers and directional arrow reveals.
- **Calculated FAQ Accordions**: Smooth, height-animated FAQ drop-downs running on vanilla JavaScript.
- **Concierge Form**: Zero-border inputs with floating labels that change color on active/focus state, backed by a mock validation submission spinner and custom toast notifications.
- **Scroll Reveal animations**: Performance-optimized `IntersectionObserver` script that triggers fade and slide-up actions as elements enter the viewport.

## 🛠️ Technology Stack

- **Structure**: Semantic HTML5
- **Styling**: Vanilla CSS + Tailwind CSS (via CDN configuration)
- **Logics**: Vanilla JavaScript (ES6+)
- **Icons**: Lucide Icons
- **Fonts**: Cormorant Garamond (Serif) & Plus Jakarta Sans (Sans-serif)

## 📂 Project Structure

```text
├── assets/
│   ├── yirgacheffe.png   # Premium Yirgacheffe Bag Mockup
│   ├── mandheling.png    # Premium Mandheling Bag Mockup
│   └── geisha.png        # Premium Geisha Bag Mockup
├── index.html            # Markup & Tailwind CDN Config
├── styles.css            # Custom Styling & Animations
├── app.js                # Interactive Behaviors & Listeners
└── README.md             # Project Documentation
```

## 🚀 Local Run

Simply open `index.html` in any web browser, or launch a local server:
```bash
python -m http.server 8080
```
Then navigate to `http://localhost:8080`.
