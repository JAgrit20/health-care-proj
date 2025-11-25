# MindCare - Mental Health Tracker App

**CPSC 3720 Course Project**

A comprehensive mental health tracking application that helps users monitor their emotional well-being, log activities, and access mental wellness resources.

## 📋 Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Contributing](#contributing)

## 🎯 Overview

MindCare is a full-stack web application designed to help students and individuals track their mental health journey. The application provides tools for mood logging, time tracking, analytics visualization, mental wellness resources, and anonymous peer support.

### Problem Statement
Mental health issues are prevalent among students, and there is a need for a tool that helps track emotional well-being and provides resources for support.

### Objectives
- ✅ Allow users to log daily mood and activities
- ✅ Provide analytics and trends over time using interactive charts
- ✅ Offer resources and tips for mental wellness
- ✅ Enable anonymous peer support
- ✅ Track time spent on various wellness activities

## ✨ Features

### 1. Dashboard
- Overview of mental health metrics
- Recent mood logs and activities
- Daily wellness tips
- Quick statistics

### 2. Mood Logger
- Log mood levels (1-10 scale)
- Track mood types (Happy, Sad, Anxious, Calm, etc.)
- Add notes and activities
- Visual mood history with emoji indicators

### 3. Time Tracker
- Log time spent on different activities
- Categorize activities (Exercise, Sleep, Study, Meditation, etc.)
- Track duration in minutes
- View activity history

### 4. Analytics
- **Mood Trends**: Line chart showing mood patterns over time
- **Activity Distribution**: Doughnut chart of time spent per category
- **Activity Frequency**: Bar chart of activity counts
- Customizable time ranges (7, 14, 30, 90 days)
- Summary statistics

### 5. Resources
- Mental wellness tips and guides
- Categorized resources (Relaxation, Mindfulness, Sleep, etc.)
- Search and filter functionality
- External links to helpful content
- Quick wellness tips section

### 6. Peer Support
- Anonymous messaging system
- Community support feed
- Like/support messages
- Community guidelines
- Crisis resource information

## 🛠 Technology Stack

### Frontend
- **React 18** - UI framework
- **Tailwind CSS** - Styling and design
- **Chart.js** - Data visualization
- **react-chartjs-2** - React wrapper for Chart.js
- **Axios** - HTTP client
- **Lucide React** - Icon library

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **SQLite3** - Database
- **CORS** - Cross-origin resource sharing
- **Body-parser** - Request parsing

### Development Tools
- **Concurrently** - Run multiple commands
- **Nodemon** - Auto-restart server
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixes

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Steps

1. **Clone or download the project**
   ```bash
   cd c:/Users/jagri/Desktop/bobby-proj
   ```

2. **Install all dependencies**
   ```bash
   npm run install-all
   ```
   This command installs both server and client dependencies.

3. **Start the development server**
   ```bash
   npm run dev
   ```
   This starts both the backend (port 5000) and frontend (port 3000) concurrently.

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api

### Alternative: Run Separately

**Backend only:**
```bash
npm run server
```

**Frontend only:**
```bash
npm run client
```

## 🚀 Usage

### First Time Setup
1. The database will be automatically created on first run
2. Sample resources will be populated
3. A demo user will be created

### Logging Your First Mood
1. Navigate to the "Mood Log" tab
2. Click "Log Mood"
3. Set your mood level using the slider
4. Select a mood type
5. Optionally add activities and notes
6. Click "Save Mood Log"

### Tracking Time
1. Go to the "Time Tracker" tab
2. Click "Log Time"
3. Enter activity name and duration
4. Select a category
5. Choose the date
6. Click "Save Time Log"

### Viewing Analytics
1. Navigate to "Analytics" tab
2. Select your preferred time range
3. View interactive charts showing:
   - Mood trends over time
   - Activity time distribution
   - Activity frequency
   - Summary statistics

## 📁 Project Structure

```
bobby-proj/
├── server/
│   ├── index.js              # Express server and API routes
│   └── mindcare.db           # SQLite database (auto-generated)
├── client/
│   ├── public/
│   │   └── index.html        # HTML template
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── Dashboard.js
│   │   │   ├── MoodLogger.js
│   │   │   ├── TimeTracker.js
│   │   │   ├── Analytics.js
│   │   │   ├── Resources.js
│   │   │   └── PeerSupport.js
│   │   ├── App.js           # Main app component
│   │   ├── index.js         # Entry point
│   │   └── index.css        # Global styles (Tailwind)
│   ├── package.json
│   ├── tailwind.config.js   # Tailwind configuration
│   └── postcss.config.js    # PostCSS configuration
├── package.json              # Root package.json
├── .env                      # Environment variables
├── .gitignore
└── README.md
```

## 🔌 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### Mood Logs
- **GET** `/mood-logs` - Get all mood logs
  - Query params: `limit`, `user_id`
- **POST** `/mood-logs` - Create a mood log
  - Body: `{ mood_level, mood_type, notes, activities }`
- **DELETE** `/mood-logs/:id` - Delete a mood log

#### Time Logs
- **GET** `/time-logs` - Get all time logs
  - Query params: `limit`, `user_id`
- **POST** `/time-logs` - Create a time log
  - Body: `{ activity_name, duration_minutes, category, date, notes }`
- **DELETE** `/time-logs/:id` - Delete a time log

#### Analytics
- **GET** `/analytics/mood-trends` - Get mood trends
  - Query params: `days`, `user_id`
- **GET** `/analytics/activity-breakdown` - Get activity breakdown
  - Query params: `days`, `user_id`

#### Resources
- **GET** `/resources` - Get all resources
  - Query params: `category`
- **POST** `/resources` - Create a resource
  - Body: `{ title, category, content, link }`

#### Peer Support
- **GET** `/support-messages` - Get all support messages
  - Query params: `limit`
- **POST** `/support-messages` - Post a support message
  - Body: `{ message, is_anonymous }`
- **POST** `/support-messages/:id/like` - Like a message

#### Health Check
- **GET** `/health` - Check API status

## 🎨 Design Highlights

### Color Scheme
- Primary: Blue (#0ea5e9)
- Success: Green
- Warning: Yellow/Orange
- Danger: Red
- Neutral: Gray scale

### UI/UX Features
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Tab Navigation**: Easy switching between features
- **Visual Feedback**: Color-coded moods and activities
- **Interactive Charts**: Hover effects and tooltips
- **Accessibility**: Semantic HTML and ARIA labels
- **Modern UI**: Gradient backgrounds, shadows, and smooth transitions

## 🧪 Testing

### Manual Testing Checklist
- [ ] Create mood log with different mood levels
- [ ] Create time log for different categories
- [ ] View analytics for different time ranges
- [ ] Search and filter resources
- [ ] Post anonymous peer support message
- [ ] Like peer support messages
- [ ] Delete mood and time logs
- [ ] Test responsive design on mobile

### API Testing
Use tools like Postman or curl to test API endpoints:
```bash
# Test health check
curl http://localhost:5000/api/health

# Create mood log
curl -X POST http://localhost:5000/api/mood-logs \
  -H "Content-Type: application/json" \
  -d '{"mood_level": 8, "mood_type": "Happy", "notes": "Great day!"}'
```

## 📊 Database Schema

### Tables

**users**
- id (INTEGER PRIMARY KEY)
- username (TEXT)
- email (TEXT)
- created_at (DATETIME)

**mood_logs**
- id (INTEGER PRIMARY KEY)
- user_id (INTEGER)
- mood_level (INTEGER 1-10)
- mood_type (TEXT)
- notes (TEXT)
- activities (TEXT)
- created_at (DATETIME)

**time_logs**
- id (INTEGER PRIMARY KEY)
- user_id (INTEGER)
- activity_name (TEXT)
- duration_minutes (INTEGER)
- category (TEXT)
- date (DATE)
- notes (TEXT)
- created_at (DATETIME)

**resources**
- id (INTEGER PRIMARY KEY)
- title (TEXT)
- category (TEXT)
- content (TEXT)
- link (TEXT)
- created_at (DATETIME)

**support_messages**
- id (INTEGER PRIMARY KEY)
- user_id (INTEGER)
- message (TEXT)
- is_anonymous (BOOLEAN)
- likes (INTEGER)
- created_at (DATETIME)

## 🤝 Contributing

This is a course project for CPSC 3720. Team members:
- [Your Name]
- [Team Member 2]
- [Team Member 3]

## 📝 License

MIT License - This project is created for educational purposes.

## 🆘 Support & Resources

### Mental Health Resources
- **National Suicide Prevention Lifeline**: 988
- **Crisis Text Line**: Text "HELLO" to 741741
- **SAMHSA Helpline**: 1-800-662-4357

### Technical Support
For issues or questions about the application:
1. Check the documentation
2. Review API endpoints
3. Check browser console for errors
4. Verify database connection

## 🎓 Course Information

**Course**: CPSC 3720 - Software Engineering  
**Project**: Mental Health Tracker App  
**Due Date**: December 7, 2025  
**Institution**: [Your University]

## ✅ Project Requirements Met

- [x] Project Proposal (2 pages max)
- [x] System Architecture
- [x] Database Design (SQLite with proper schema)
- [x] User Interface (React with Tailwind CSS)
- [x] Functionality (All core features implemented)
- [x] Version Control Ready (Git-friendly structure)
- [x] Code Documentation (Comments and README)
- [x] Testing Capability (Manual and API tests)

---

**Built with ❤️ for mental wellness**
