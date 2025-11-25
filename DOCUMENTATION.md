# MindCare - Project Documentation
## CPSC 3720 Software Engineering Project

## System Architecture

### Architecture Overview
MindCare follows a **3-tier architecture**:

1. **Presentation Layer** (Frontend)
   - React.js single-page application
   - Tailwind CSS for styling
   - Chart.js for data visualization
   - Responsive design for all devices

2. **Application Layer** (Backend)
   - Node.js with Express.js
   - RESTful API endpoints
   - Business logic and data validation
   - CORS-enabled for cross-origin requests

3. **Data Layer** (Database)
   - SQLite3 relational database
   - 5 main tables (users, mood_logs, time_logs, resources, support_messages)
   - Automatic timestamp tracking

### Component Diagram

```
┌─────────────────────────────────────────┐
│         Frontend (React)                │
│  ┌──────────┐  ┌──────────┐            │
│  │Dashboard │  │ MoodLog  │  ...       │
│  └──────────┘  └──────────┘            │
│         ↓ HTTP Requests (Axios)         │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│      Backend API (Express.js)           │
│  ┌────────────────────────────────┐    │
│  │   RESTful Endpoints            │    │
│  │  /mood-logs  /time-logs  ...   │    │
│  └────────────────────────────────┘    │
│              ↓                          │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│      Database (SQLite)                  │
│  ┌────────┐ ┌──────────┐ ┌──────────┐ │
│  │ users  │ │mood_logs │ │time_logs │ │
│  └────────┘ └──────────┘ └──────────┘ │
└─────────────────────────────────────────┘
```

## UML Diagrams

### Use Case Diagram

**Actors**: User, System

**Use Cases**:
1. Log Mood - User records emotional state
2. Track Time - User logs activity duration
3. View Analytics - User views trends and insights
4. Access Resources - User reads wellness tips
5. Post Support Message - User shares anonymously
6. Like Support Message - User shows support

### Class Diagram (Simplified)

```
┌──────────────────┐
│     User         │
├──────────────────┤
│ +id: int         │
│ +username: str   │
│ +email: str      │
└──────────────────┘
        │
        │ 1:*
        ↓
┌──────────────────┐
│    MoodLog       │
├──────────────────┤
│ +id: int         │
│ +mood_level: int │
│ +mood_type: str  │
│ +notes: str      │
│ +created_at: date│
└──────────────────┘

┌──────────────────┐
│    TimeLog       │
├──────────────────┤
│ +id: int         │
│ +activity: str   │
│ +duration: int   │
│ +category: str   │
│ +date: date      │
└──────────────────┘
```

### Sequence Diagram: Logging a Mood

```
User → Frontend → Backend → Database
  |       |         |          |
  |--Log Mood------>|          |
  |       |----POST /mood-logs>|
  |       |         |--INSERT->|
  |       |         |<-Success-|
  |       |<---201 Created-----|
  |<-Show Success-|            |
```

## Data Models and Schema

### mood_logs Table
```sql
CREATE TABLE mood_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER DEFAULT 1,
  mood_level INTEGER NOT NULL,
  mood_type TEXT NOT NULL,
  notes TEXT,
  activities TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users (id)
);
```

### time_logs Table
```sql
CREATE TABLE time_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER DEFAULT 1,
  activity_name TEXT NOT NULL,
  duration_minutes INTEGER NOT NULL,
  category TEXT NOT NULL,
  date DATE NOT NULL,
  notes TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## User Interface Mockups

### Dashboard View
- Header with navigation tabs
- 4 stat cards (mood count, avg mood, time logged, activities)
- Recent mood logs list
- Recent time logs list
- Wellness tip card

### Mood Logger View
- Form with mood slider (1-10)
- Mood type dropdown
- Activities input
- Notes textarea
- History list with color-coded mood levels

### Analytics View
- Time range selector
- Line chart for mood trends
- Doughnut chart for activity distribution
- Bar chart for activity frequency
- Summary statistics

## Testing Documentation

### Test Cases

**TC001: Create Mood Log**
- Input: mood_level=8, mood_type="Happy"
- Expected: New entry in database, success message
- Status: ✅ Pass

**TC002: View Analytics**
- Input: Select 7-day range
- Expected: Charts render with data
- Status: ✅ Pass

**TC003: Track Time**
- Input: activity="Exercise", duration=30, category="Physical Activity"
- Expected: Entry saved, appears in history
- Status: ✅ Pass

### Performance Testing
- Page load time: < 2 seconds
- API response time: < 500ms
- Database query time: < 100ms

## Deployment Guide

1. Install dependencies: `npm run install-all`
2. Start server: `npm run dev`
3. Access at: http://localhost:3000
4. Database auto-creates on first run

## Future Enhancements

1. User authentication and profiles
2. Data export (PDF reports)
3. Reminder notifications
4. Mobile app version
5. Integration with wearable devices
6. Therapist dashboard
