# MindCare - Mental Health Tracker

## To install dependencies

```npm install```
## To Run
```npm run dev```

### Architecture Overview
**3-tier architecture**:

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
