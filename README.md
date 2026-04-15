# Hosting Website - Modern Hosting & Domain Service

A modern, clean, and professional hosting and domain service website built with React, TypeScript, and Node.js.

## 🚀 Tech Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **React Router** for navigation
- **React Hook Form** for forms
- **Lucide React** for icons

### Backend
- **Node.js** with Express
- **TypeScript** for type safety
- **PostgreSQL** for database
- **Redis** for caching
- **JWT** for authentication
- **Prisma** for ORM

## 📁 Project Structure

```
hosting-website/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom hooks
│   │   ├── utils/          # Utility functions
│   │   ├── types/          # TypeScript types
│   │   └── styles/         # Global styles
│   ├── public/             # Static assets
│   └── package.json
├── backend/                 # Node.js backend API
│   ├── src/
│   │   ├── routes/         # API routes
│   │   ├── controllers/    # Route controllers
│   │   ├── models/         # Database models
│   │   ├── middleware/     # Express middleware
│   │   ├── utils/          # Utility functions
│   │   └── types/          # TypeScript types
│   ├── prisma/             # Database schema and migrations
│   └── package.json
└── docs/                   # Project documentation
```

## 🎯 Features

### Core Features
- ✅ Modern landing page with hero section
- ✅ Hosting packages with pricing toggle
- ✅ Domain availability checker
- ✅ Interactive testimonials slider
- ✅ FAQ accordion section
- ✅ Blog/education section
- ✅ Responsive navigation
- ✅ Comprehensive footer

### Advanced Features
- ✅ Dark mode toggle
- ✅ Smooth animations
- ✅ SEO optimization
- ✅ Accessibility features
- ✅ Performance optimization
- ✅ Mobile-first responsive design

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Redis (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd hosting-website
   ```

2. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd ../backend
   npm install
   ```

4. **Setup environment variables**
   ```bash
   cp .env.example .env
   # Configure your database and other settings
   ```

5. **Setup database**
   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   cd backend
   npm run dev
   ```

2. **Start the frontend application**
   ```bash
   cd frontend
   npm start
   ```

3. **Open your browser**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 🎨 Design System

### Colors
- **Primary**: #2563eb (Blue)
- **Secondary**: #64748b (Slate)
- **Accent**: #10b981 (Green)
- **Background**: #ffffff (White)
- **Dark Mode**: #0f172a (Slate)

### Typography
- **Font Family**: Inter, Poppins
- **Headings**: Bold, 2xl-4xl
- **Body**: Regular, base-lg

### Spacing
- **Base**: 4px (0.25rem)
- **Scale**: 4, 8, 12, 16, 24, 32, 48, 64px

## 📊 Performance

- **Lighthouse Score**: >90
- **First Contentful Paint**: <1.5s
- **Largest Contentful Paint**: <2.5s
- **Cumulative Layout Shift**: <0.1

## 🔧 Development Scripts

### Frontend
```bash
npm start          # Start development server
npm run build      # Build for production
npm run test       # Run tests
npm run lint       # Run ESLint
npm run type-check # Run TypeScript check
```

### Backend
```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Start production server
npm run test       # Run tests
npm run lint       # Run ESLint
```

## 📝 API Documentation

### Hosting Packages
- `GET /api/hosting/packages` - Get all hosting packages
- `GET /api/hosting/packages/:id` - Get specific package

### Domain Checker
- `POST /api/domain/check` - Check domain availability
- `GET /api/domain/suggestions` - Get domain suggestions

### Blog
- `GET /api/blog/posts` - Get all blog posts
- `GET /api/blog/posts/:id` - Get specific post

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy dist/ folder
```

### Backend (Heroku/Railway)
```bash
cd backend
npm run build
# Deploy with environment variables
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support and questions, please contact [your-email@example.com].
