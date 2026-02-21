# AI Portfolio Light

A modern, minimal portfolio website showcasing AI/ML projects, skills, and achievements. Built with React and Vite for fast, responsive performance.

## Features

- **Projects Showcase**: Display AI/ML projects with detailed metrics, tech stack, and status
- **Skills Dashboard**: Animated skill bars and tools/frameworks overview
- **About Section**: Professional bio with key competencies
- **Stats Display**: Animated counters for key achievements
- **Responsive Design**: Clean, modern UI with smooth animations
- **Tab Navigation**: Easy-to-use tabbed interface for Projects, Skills, and About

## Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Inline CSS with modern gradients and glassmorphism effects
- **Animations**: Smooth transitions and count-up animations
- **Fonts**: Playfair Display, DM Sans, DM Mono from Google Fonts

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Saiiprasad12/ai-portfolio.git
   cd ai-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000` to see your portfolio

## Usage

### Development
```bash
npm start      # Start dev server (Vite)
npm run build  # Build for production
npm run preview # Preview production build
```

### Customization

Edit the following in `src/App.jsx`:

- **Projects**: Modify the `projects` array to add/remove your projects
- **Skills**: Update the `skills` array with your competencies
- **Tools**: Update the `tools` array with technologies you use
- **Stats**: Modify the `stats` array to display your key metrics
- **Bio**: Edit the hero section and about content
- **Links**: Update GitHub, LinkedIn, Twitter links in the nav and footer

### Color Customization

Each project has accent colors:
```javascript
accentColor: "#0EA5E9",    // Primary accent
bgAccent: "#F0F9FF",       // Light background
borderAccent: "#BAE6FD",   // Border color
```

Change these values to match your brand.

## Project Structure

```
ai-portfolio/
├── src/
│   ├── App.jsx           # Main portfolio component
│   ├── main.jsx          # React entry point
│   └── index.css         # Global styles
├── index.html            # HTML template
├── vite.config.js        # Vite configuration
├── package.json          # Project dependencies
└── README.md             # This file
```

## Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repo to [Vercel](https://vercel.com)
3. Vercel auto-detects Vite and deploys

### Netlify
1. Build: `npm run build`
2. Deploy the `dist/` folder to [Netlify](https://netlify.com)

### GitHub Pages
1. Update `vite.config.js` with your repo name
2. Build: `npm run build`
3. Deploy `dist/` folder

## Performance

- **Fast Build**: Vite provides instant HMR (Hot Module Replacement)
- **Optimized Bundle**: ~40KB gzipped
- **Smooth Animations**: 60fps CSS transitions and requestAnimationFrame
- **Google Fonts**: Optimized font loading

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled

## Customization Tips

1. **Update personal info**: Edit the hero section text and emoji
2. **Add project images**: Modify project cards to include images
3. **Change color scheme**: Update the accent colors throughout
4. **Add more sections**: Extend the tab navigation with new content
5. **Connect APIs**: Link project cards to GitHub repo URLs

## License

This project is open source. Feel free to use it as a template for your own portfolio.

## Author

**Your Name**
- GitHub: [@Saiiprasad12](https://github.com/Saiiprasad12)
- LinkedIn: [Your Profile]
- Email: your.email@example.com

## Contributing

Feel free to fork this project and customize it for your own portfolio!

---

**Built with React + Vite** ⚡
