# SocialSync - Social Dating App

A modern social dating application built with React, TypeScript, and Shadcn-UI components. Features include user authentication, profile swiping for matches, and an admin panel for user management.

## 🚀 Features

### Core Features
- **User Authentication** - Login/Register with form validation
- **Profile Swiping** - Tinder-style left/right swipe matching
- **Match System** - Real-time match detection and display
- **Admin Panel** - Comprehensive user and system management
- **Responsive Design** - Mobile-first approach with beautiful UI

### Authentication System
- Demo accounts for quick testing
- User registration with profile creation
- Admin access with special privileges
- Session persistence using localStorage

### Swipe Matching
- Animated card stack interface
- Visual swipe feedback (like/pass indicators)
- Match detection algorithm (30% success rate simulation)
- Persistent swipe history and matches
- Recent matches display

### Admin Dashboard
- User statistics and analytics
- User management (activate/deactivate, verify, delete)
- Match analytics and system monitoring
- App configuration settings
- Admin-only access control

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **UI Components**: Shadcn-UI + Radix UI primitives
- **Styling**: Tailwind CSS with custom animations
- **Routing**: React Router DOM
- **State Management**: React Hooks (useState, useEffect)
- **Data Storage**: localStorage for demo purposes
- **Build Tool**: Vite
- **Package Manager**: pnpm

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- pnpm (recommended) or npm

### Setup Instructions

1. **Clone or navigate to the project directory**
   ```bash
   cd /workspace/uploads/shadcn-ui
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```
   Or with npm:
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   pnpm run dev
   ```
   Or with npm:
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:5173`
   - The app will automatically reload on code changes

## 🎮 Usage

### Getting Started

1. **Login Page** - First screen you'll see
   - Use demo accounts for quick access
   - Or create a new account via the Register tab

2. **Demo Accounts**
   ```
   Regular Users:
   - john@example.com
   - jane@example.com  
   - mike@example.com
   
   Admin Access:
   - admin@example.com
   ```

### Main Features

#### Profile Swiping
1. Navigate to the "Swipe" tab after logging in
2. Swipe right (❤️) to like profiles
3. Swipe left (✖️) to pass on profiles
4. View matches at the bottom of the screen
5. Use "Reset" button to start over

#### Admin Panel
1. Login with `admin@example.com`
2. Access the "Admin" tab (only visible to admins)
3. View user statistics and analytics
4. Manage users (activate/deactivate, verify, delete)
5. Configure app settings

#### Profile Management
1. Click "Profile" tab to view your information
2. Use logout functionality when needed

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/              # Shadcn-UI components
│   └── Navigation.tsx   # Main navigation component
├── pages/
│   ├── Login.tsx        # Authentication page
│   ├── Profile.tsx      # User profile page
│   ├── SwipeProfiles.tsx # Swipe matching interface
│   └── AdminPanel.tsx   # Admin dashboard
├── data/
│   └── mockData.ts      # Demo user data
├── types/
│   └── index.ts         # TypeScript type definitions
├── hooks/
│   └── useDatabase.ts   # Custom hooks for data management
├── lib/
│   └── utils.ts         # Utility functions
└── App.tsx              # Main app component
```

## 🔧 Available Scripts

- **Development**
  ```bash
  pnpm run dev          # Start development server
  ```

- **Building**
  ```bash
  pnpm run build        # Build for production
  pnpm run preview      # Preview production build
  ```

- **Code Quality**
  ```bash
  pnpm run lint         # Run ESLint
  pnpm run type-check   # TypeScript type checking
  ```

## 🎨 Customization

### Styling
- Built with Tailwind CSS for easy customization
- Custom animations and gradients
- Responsive design patterns
- Dark/light mode support via next-themes

### Data Management
- Currently uses localStorage for demo purposes
- Easy to integrate with real backend APIs
- Mock data structure in `/src/data/mockData.ts`

## 🚀 Deployment

### Build for Production
```bash
pnpm run build
```

### Deploy to Static Hosting
The built files in `dist/` can be deployed to any static hosting service:
- Vercel
- Netlify
- GitHub Pages
- Firebase Hosting

## 🐛 Troubleshooting

### Common Issues

1. **Dependencies not installing**
   ```bash
   rm -rf node_modules
   rm pnpm-lock.yaml
   pnpm install
   ```

2. **Port already in use**
   ```bash
   pnpm run dev -- --port 3001
   ```

3. **TypeScript errors**
   ```bash
   pnpm run type-check
   ```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run linting: `pnpm run lint`
5. Submit a pull request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🔮 Future Enhancements

- Real-time messaging between matched users
- Photo upload and gallery functionality
- Push notifications for matches and messages
- Advanced matching algorithms
- Video chat integration
- Location-based matching

---

**Built with ❤️ using React + Shadcn-UI + TypeScript**