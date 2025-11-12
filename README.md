# BookmarkSorter - AI-Powered Bookmark Management

A stunning, full-stack bookmark management web application that combines AI-powered organization with beautiful visual design. Built with React, Node.js, MongoDB, and OpenAI API.

![BookmarkSorter Preview](https://img.shields.io/badge/Status-Complete-brightgreen)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-green)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC)

## ✨ Features

### 🎨 **Stunning Visual Design**
- **Flashy Landing Page** with animated gradients and floating particles
- **Bold Themes** with striking colors and dynamic animations
- **Fully Responsive** design that works on all devices
- **Smooth Transitions** powered by Framer Motion
- **Dark/Light Theme** toggle with persistent preferences

### 🔐 **Secure Authentication**
- **JWT-based Authentication** with secure token management
- **User Registration & Login** with form validation
- **Password Change** functionality
- **Profile Image Upload** via Cloudinary
- **User-specific Data Isolation**

### 📚 **AI-Powered Bookmark Management**
- **Automatic Genre Categorization** using OpenAI GPT API
- **Smart Content Analysis** with server-side web scraping
- **Visual Bookmark Cards** with metadata extraction
- **Search & Filter** functionality with real-time results
- **Favorite Bookmarks** with heart animations

### 📊 **Analytics Dashboard**
- **Beautiful Charts** using Recharts library
- **Genre Distribution** with pie charts and bar graphs
- **Visit Statistics** and trending data
- **Monthly Growth** tracking
- **Most Visited** bookmarks analysis

### 👤 **User Profile Management**
- **Profile Customization** with display name and bio
- **Image Upload** with drag-and-drop support
- **Account Settings** with security options
- **Data Export** capabilities

### 🎯 **Additional Features**
- **About Page** with team information and social links
- **Loading States** with beautiful spinners
- **Error Handling** with user-friendly messages
- **Mobile-First** responsive design
- **Progressive Web App** ready

## 🛠️ Tech Stack

### Frontend
- **React 18** with Hooks and Context API
- **Tailwind CSS** for styling with custom animations
- **Framer Motion** for smooth animations
- **React Router** for navigation
- **Axios** for API communication
- **Recharts** for data visualization
- **Lucide React** for beautiful icons

### Backend
- **Node.js** with Express.js framework
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **OpenAI API** for AI content analysis
- **Cheerio** for web scraping
- **Cloudinary** for image uploads
- **bcrypt** for password hashing

### Development Tools
- **PostCSS** and **Autoprefixer**
- **ESLint** for code quality
- **Git** for version control

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- OpenAI API key
- Cloudinary account (optional, for image uploads)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/bookmarkSorter_2.git
   cd bookmarkSorter_2
   ```

2. **Install dependencies**
   ```bash
   # Install server dependencies
   npm install
   
   # Install client dependencies
   cd client
   npm install
   cd ..
   ```

3. **Environment Setup**
   ```bash
   # Copy environment example
   cp env.example .env
   
   # Edit .env file with your configuration
   nano .env
   ```

4. **Configure Environment Variables**
   ```env
   # Server Configuration
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   
   # OpenAI Configuration
   OPENAI_API_KEY=your_openai_api_key
   
   # Cloudinary Configuration (optional)
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   ```

5. **Start the application**
   ```bash
   # Start server (from root directory)
   npm run dev
   
   # Start client (in another terminal, from client directory)
   cd client
   npm start
   ```

6. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 📁 Project Structure

```
bookmarkSorter_2/
├── client/                          # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── auth/                # Authentication components
│   │   │   ├── common/              # Shared components
│   │   │   ├── dashboard/           # Dashboard components
│   │   │   ├── layout/              # Layout components
│   │   │   ├── landing/             # Landing page
│   │   │   ├── profile/             # Profile management
│   │   │   ├── statistics/          # Analytics dashboard
│   │   │   └── about/               # About page
│   │   ├── contexts/                # React contexts
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   └── tailwind.config.js
├── server/                          # Node.js backend
│   ├── middleware/                  # Express middleware
│   ├── models/                      # MongoDB models
│   ├── routes/                      # API routes
│   └── index.js
├── package.json
└── README.md
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/password` - Change password
- `POST /api/auth/upload-image` - Upload profile image

### Bookmarks
- `GET /api/bookmarks` - Get user bookmarks
- `POST /api/bookmarks` - Create new bookmark
- `PUT /api/bookmarks/:id` - Update bookmark
- `DELETE /api/bookmarks/:id` - Delete bookmark
- `POST /api/bookmarks/:id/visit` - Record bookmark visit
- `POST /api/bookmarks/:id/favorite` - Toggle favorite

### AI Analysis
- `POST /api/ai/analyze` - Analyze URL content
- `POST /api/ai/scrape` - Scrape webpage metadata

### Statistics
- `GET /api/stats/overview` - Get user statistics
- `GET /api/stats/genres` - Get genre distribution
- `GET /api/stats/trends` - Get monthly trends

## 🎨 Customization

### Themes
The application uses a custom color scheme defined in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    50: '#eff6ff',
    500: '#3b82f6',
    900: '#1e3a8a',
  },
  secondary: {
    50: '#fdf4ff',
    500: '#a855f7',
    900: '#581c87',
  },
  dark: {
    900: '#0f172a',
  }
}
```

### Animations
Custom animations are defined in the Tailwind config and used throughout the application:

```javascript
animation: {
  'float': 'float 6s ease-in-out infinite',
  'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
  'bounce-slow': 'bounce 3s infinite',
}
```

## 🚀 Deployment

### Frontend (Vercel/Netlify)
1. Build the React app: `npm run build`
2. Deploy the `build` folder to your hosting platform
3. Set environment variables for API endpoints

### Backend (Heroku/Railway)
1. Set up MongoDB Atlas database
2. Configure environment variables
3. Deploy to your preferred platform
4. Update frontend API base URL

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **OpenAI** for providing the GPT API
- **Tailwind CSS** for the utility-first CSS framework
- **Framer Motion** for smooth animations
- **Recharts** for beautiful data visualization
- **Lucide** for the icon library

## 📞 Support

If you have any questions or need help, please:

1. Check the [Issues](https://github.com/yourusername/bookmarkSorter_2/issues) page
2. Create a new issue with detailed information
3. Contact the development team

---

**Made with ❤️ by the BookmarkSorter Team** 