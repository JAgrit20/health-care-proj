# MindCare - Quick Start Guide

Get your Mental Health Tracker app running in 5 minutes! 🚀

## Prerequisites

Make sure you have installed:
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

Check your versions:
```bash
node --version
npm --version
```

## Installation Steps

### 1. Navigate to Project Directory
```bash
cd c:/Users/jagri/Desktop/bobby-proj
```

### 2. Install All Dependencies
```bash
npm run install-all
```
This installs dependencies for both server and client.

### 3. Start the Application
```bash
npm run dev
```

This command starts:
- Backend server on **http://localhost:5000**
- Frontend app on **http://localhost:3000**

### 4. Open Your Browser
The app should automatically open at:
```
http://localhost:3000
```

If not, manually open this URL in your browser.

## ✅ You're Ready!

You should see the MindCare dashboard with navigation tabs.

## First Steps

1. **Log a Mood**
   - Click "Mood Log" tab
   - Click "Log Mood" button
   - Move the slider to set your mood
   - Select a mood type
   - Add any notes
   - Click "Save Mood Log"

2. **Track Time**
   - Click "Time Tracker" tab
   - Click "Log Time" button
   - Enter activity details
   - Click "Save Time Log"

3. **View Analytics**
   - Click "Analytics" tab
   - See your mood trends and activity charts!

## Troubleshooting

### Port Already in Use?

**If port 3000 is busy:**
- Stop other React apps
- Or change port: In `client/package.json`, modify start script:
  ```json
  "start": "PORT=3001 react-scripts start"
  ```

**If port 5000 is busy:**
- Stop other Node servers
- Or edit `.env` file: `PORT=5001`

### Dependencies Not Installing?

```bash
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules client/node_modules
npm run install-all
```

### Database Issues?

The database is created automatically. If you want a fresh start:
```bash
# Delete database file
rm server/mindcare.db
# Restart the app
npm run dev
```

## Running Components Separately

**Backend only:**
```bash
npm run server
```

**Frontend only:**
```bash
npm run client
```

## Testing the API

Use your browser or Postman:

**Health Check:**
```
GET http://localhost:5000/api/health
```

**Get Mood Logs:**
```
GET http://localhost:5000/api/mood-logs
```

## Project Structure Quick Reference

```
bobby-proj/
├── server/              # Backend API
│   └── index.js        # Express server
├── client/             # Frontend React app
│   └── src/
│       ├── components/ # React components
│       └── App.js     # Main app
├── package.json        # Root dependencies
└── README.md          # Full documentation
```

## Stopping the Application

Press `Ctrl + C` in the terminal where the app is running.

## Need Help?

- Check `README.md` for detailed documentation
- Check `DOCUMENTATION.md` for technical details
- Review browser console for errors
- Check terminal for server errors

## Default Features Available

✅ Dashboard with statistics  
✅ Mood logging with 10-point scale  
✅ Time tracking with categories  
✅ Analytics with 3 chart types  
✅ Resource library with 5+ tips  
✅ Anonymous peer support  
✅ Fully responsive design  

## Development Notes

- Frontend runs on port **3000**
- Backend runs on port **5000**
- Database: `server/mindcare.db` (auto-created)
- Hot reloading enabled for both frontend and backend

---

**Happy tracking! 💙 Your mental health matters.**
