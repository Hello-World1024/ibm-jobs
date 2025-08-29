# Quantum Jobs Tracker 🔬⚛️

A modern, responsive dashboard that displays live quantum computing job opportunities from IBM Quantum. Built with cutting-edge web technologies and featuring a stunning quantum-themed design.

## 🚀 Live Demo

Visit the live dashboard: [Quantum Jobs Tracker](https://quantum-jobs-dashboard-5a7085cd.scout.site)

## ✨ Features

### 🎨 **Quantum-Themed Design**
- Glassmorphism UI with translucent cards and backdrop blur effects
- Animated quantum particles and gradients in the background
- Orbitron font for that futuristic quantum computing feel
- Rotating atom logo and smooth hover animations
- Purple/blue/indigo color scheme inspired by quantum physics

### 🔍 **Smart Job Discovery**
- **Real-time Search**: Find jobs by title, category, or location
- **Advanced Filtering**: Filter by job category (Research, Infrastructure & Technology, Product Management) and experience level
- **Live Statistics**: Track total positions, categories, and global locations
- **Responsive Grid**: Beautiful card-based layout that works on all devices

### 🔄 **Live Data Updates**
- Backend API scrapes IBM Quantum careers page
- 30-minute caching for optimal performance
- One-click refresh button to fetch latest data
- Last updated timestamp for transparency

### 📱 **Responsive Design**
- Mobile-first approach with touch-friendly interactions
- Adaptive grid layout (1-3 columns based on screen size)
- Optimized for desktop, tablet, and mobile viewing

## 🛠️ Technology Stack

### Frontend
- **React 19** - Latest version with modern hooks
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first styling with custom quantum theme
- **shadcn/ui** - Premium component library
- **Vite 6** - Lightning-fast build tool
- **Lucide React** - Beautiful icons

### Backend
- **Cloudflare Workers** - Edge-hosted API
- **Web Scraping** - Extracts job data from IBM careers
- **Intelligent Caching** - 30-minute cache duration
- **CORS Support** - Cross-origin request handling

### Design System
- **Custom CSS Variables** - Quantum-themed color palette
- **Google Fonts** - Inter, JetBrains Mono, and Orbitron
- **CSS Animations** - Smooth transitions and quantum effects
- **Responsive Breakpoints** - Mobile, tablet, desktop optimized

## 🏗️ Project Structure

```
quantum-jobs-dashboard/
├── src/
│   ├── App.tsx                 # Main dashboard component
│   ├── backend/
│   │   └── api.ts             # Cloudflare Workers API
│   ├── components/ui/         # shadcn/ui components
│   ├── index.css              # Quantum theme & animations
│   └── main.tsx              # React entry point
├── index.html                 # HTML template
├── package.json              # Dependencies
├── tailwind.config.js        # Tailwind configuration
└── vite.config.ts           # Vite build configuration
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm/yarn/bun

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd quantum-jobs-dashboard
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Start development server**
   ```bash
   bun run dev
   ```

4. **Build for production**
   ```bash
   bun run build
   ```

## 🔧 API Endpoints

### GET `/api/quantum-jobs`
Returns current quantum computing jobs from IBM.

**Response:**
```json
{
  "jobs": [
    {
      "id": "quantum-1",
      "title": "IBM Quantum Developer Advocate EMEA",
      "category": "Research",
      "level": "Professional",
      "location": "Multiple Cities",
      "url": "https://www.ibm.com/careers/job?id=quantum-advocate-emea",
      "scrapedAt": "2025-08-28T17:26:02.000Z"
    }
  ],
  "totalCount": 12,
  "lastUpdated": "2025-08-28T17:26:02.000Z"
}
```

### GET `/api/health`
Health check endpoint for monitoring.

## 🎯 Key Components

### Dashboard Statistics
- **Total Positions**: Current count of available quantum jobs
- **Categories**: Number of different job categories
- **Locations**: Global locations with opportunities

### Job Categories
- **Research**: Quantum algorithms, software, and theoretical research
- **Infrastructure & Technology**: Hardware, cloud platforms, and technical roles
- **Product Management**: Marketing, partnerships, and business development

### Search & Filtering
- Real-time search across job titles, categories, and locations
- Category filtering (Research, Infrastructure & Technology, Product Management)
- Experience level filtering (Professional, Senior Professional)

## 🎨 Design Features

### Quantum Animations
- Rotating atomic logos
- Pulsing glow effects on hover
- Particle background animations
- Smooth transitions and transforms

### Glassmorphism UI
- Translucent cards with backdrop blur
- Subtle borders and shadows
- Layered depth effects
- Premium visual hierarchy

### Typography
- **Orbitron**: Futuristic headings and labels
- **JetBrains Mono**: Technical data and timestamps  
- **Inter**: Clean body text and descriptions

## 🔄 Data Flow

1. **User visits dashboard** → Frontend loads
2. **React component mounts** → Calls `/api/quantum-jobs`
3. **API checks cache** → Returns cached data if fresh
4. **If cache expired** → Scrapes IBM careers page
5. **Data processed** → Returns structured job data
6. **Frontend updates** → Displays jobs in beautiful cards

## 🚀 Deployment

The application is deployed on Cloudflare Pages with:
- **Edge optimization** for global performance
- **Automatic HTTPS** and CDN distribution
- **Branch deployments** for testing
- **Zero-downtime deployments**

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **IBM Quantum** - For providing quantum computing career opportunities
- **shadcn/ui** - For the beautiful component library
- **Cloudflare** - For edge computing and deployment
- **Tailwind CSS** - For the utility-first styling approach
- **Scout** - For the amazing development platform

---

**Built with ⚛️ by Scout** - [scout.new](https://scout.new)

*Quantum computing is the future, and these careers will shape tomorrow's technology landscape.*