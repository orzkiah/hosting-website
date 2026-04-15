# Setup Guide - Hosting Website

## Prerequisites

### System Requirements
- **Node.js** 18+ 
- **npm** or **yarn**
- **PostgreSQL** 14+ (optional for development)
- **Git**

### Development Tools
- **VS Code** or any modern code editor
- **PostgreSQL** client (pgAdmin, DBeaver, etc.)
- **API Testing** tool (Postman, Insomnia)

## Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd hosting-website
```

### 2. Backend Setup

#### Install Dependencies
```bash
cd backend
npm install
```

#### Environment Configuration
```bash
# Copy environment template
cp .env.example .env

# Edit .env file with your configuration
DATABASE_URL="postgresql://username:password@localhost:5432/hosting_db"
JWT_SECRET="your-super-secret-jwt-key"
PORT=5000
NODE_ENV="development"
```

#### Database Setup (Optional - uses mock data for development)
```bash
# Install PostgreSQL
# Create database
createdb hosting_db

# Run migrations (when using Prisma)
npx prisma migrate dev
npx prisma generate

# Seed data (optional)
npx prisma db seed
```

#### Start Backend Server
```bash
npm run dev
```

Backend will be available at: http://localhost:5000

### 3. Frontend Setup

#### Install Dependencies
```bash
cd frontend
npm install
```

#### Start Frontend Development Server
```bash
npm start
```

Frontend will be available at: http://localhost:3000

## Project Structure

```
hosting-website/
├── frontend/                 # React + TypeScript + Tailwind
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── utils/          # Utility functions
│   │   ├── types/          # TypeScript type definitions
│   │   └── styles/         # Global styles
│   ├── public/             # Static assets
│   └── package.json
├── backend/                 # Node.js + Express + PostgreSQL
│   ├── src/
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/     # Express middleware
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   ├── utils/         # Utility functions
│   │   └── types/         # TypeScript types
│   ├── prisma/             # Database schema and migrations
│   └── package.json
└── docs/                   # Project documentation
```

## Available Scripts

### Backend Scripts
```bash
npm run dev          # Start development server with hot reload
npm run build        # Build for production
npm start           # Start production server
npm run test         # Run tests
npm run lint         # Run ESLint
npm run migrate      # Run database migrations
npm generate         # Generate Prisma client
```

### Frontend Scripts
```bash
npm start            # Start development server
npm run build        # Build for production
npm run test         # Run tests
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript check
```

## API Endpoints

### Hosting Packages
- `GET /api/hosting/packages` - Get all hosting packages
- `GET /api/hosting/packages/:id` - Get specific package

### Domain Checker
- `POST /api/domain/check` - Check domain availability
- `GET /api/domain/suggestions` - Get domain suggestions

### Blog
- `GET /api/blog/posts` - Get all blog posts
- `GET /api/blog/posts/:slug` - Get specific post

### Contact
- `POST /api/contact` - Submit contact form
- `POST /api/newsletter/subscribe` - Subscribe to newsletter

### Testimonials
- `GET /api/testimonials` - Get all testimonials

### FAQ
- `GET /api/faqs` - Get all FAQs

## Development Workflow

### 1. Development Mode
- Frontend runs on port 3000
- Backend runs on port 5000
- Hot reload enabled for both
- Mock data used for development

### 2. Testing
```bash
# Backend tests
cd backend && npm test

# Frontend tests
cd frontend && npm test
```

### 3. Building for Production
```bash
# Build backend
cd backend && npm run build

# Build frontend
cd frontend && npm run build
```

## Features Implemented

### ✅ Completed Features
- **Project Structure**: Complete frontend/backend setup
- **Frontend Configuration**: React + TypeScript + Tailwind
- **Backend Configuration**: Node.js + Express + PostgreSQL
- **Landing Page**: Hero section with features
- **Navigation**: Sticky navbar with dark mode toggle
- **Footer**: Comprehensive footer with links
- **Domain Checker**: Interactive domain availability checker
- **FAQ Section**: Accordion-style FAQ
- **API Endpoints**: Complete RESTful API
- **Dark Mode**: Theme toggle functionality
- **Animations**: Framer Motion animations
- **Responsive Design**: Mobile-first approach

### 🚧 Pending Features
- Hosting packages with pricing toggle
- Testimonials slider
- Blog/education section
- Database integration (currently using mock data)
- User authentication system
- Admin dashboard

## Troubleshooting

### Common Issues

#### 1. Port Already in Use
```bash
# Find process using port
lsof -ti:3000
# Kill process
kill -9 <PID>
```

#### 2. Database Connection Issues
- Check if PostgreSQL is running
- Verify DATABASE_URL in .env
- Ensure database exists

#### 3. Dependency Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### 4. TypeScript Errors
- Check tsconfig.json configuration
- Ensure all imports are correct
- Run `npm run type-check`

## Environment Variables

### Backend (.env)
```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/hosting_db"

# JWT
JWT_SECRET="your-super-secret-jwt-key"
JWT_EXPIRES_IN="7d"

# Server
PORT=5000
NODE_ENV="development"

# CORS
FRONTEND_URL="http://localhost:3000"

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Frontend (.env)
```env
REACT_APP_API_URL="http://localhost:5000/api"
```

## Deployment

### Frontend Deployment
```bash
# Build
npm run build

# Deploy dist/ folder to your hosting service
```

### Backend Deployment
```bash
# Build
npm run build

# Deploy with environment variables
NODE_ENV=production PORT=5000 npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## Support

For issues and questions:
- Check the troubleshooting section
- Review the documentation
- Create an issue in the repository

## License

This project is licensed under the MIT License.
