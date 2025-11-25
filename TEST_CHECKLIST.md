# MindCare - Testing Checklist

## Pre-Test Setup
- [ ] Node.js and npm installed
- [ ] All dependencies installed (`npm run install-all`)
- [ ] Application running (`npm run dev`)
- [ ] Browser opened to http://localhost:3000

## Feature Testing

### Dashboard Tab ✅
- [ ] Dashboard loads without errors
- [ ] Statistics cards display correctly (4 cards)
- [ ] Recent mood logs section visible
- [ ] Recent time logs section visible
- [ ] Wellness tip card displays

### Mood Logger Tab ✅
- [ ] "Log Mood" button appears
- [ ] Form opens when button clicked
- [ ] Mood slider works (1-10 range)
- [ ] Emoji changes based on mood level
- [ ] Mood type dropdown populated
- [ ] Activities input accepts text
- [ ] Notes textarea accepts text
- [ ] "Save Mood Log" creates entry
- [ ] New mood appears in history
- [ ] Delete button removes mood log
- [ ] Mood levels color-coded correctly

### Time Tracker Tab ✅
- [ ] "Log Time" button appears
- [ ] Form opens when button clicked
- [ ] Activity name input works
- [ ] Duration input accepts numbers only
- [ ] Category dropdown populated
- [ ] Date picker works
- [ ] Notes textarea accepts text
- [ ] "Save Time Log" creates entry
- [ ] New time log appears in history
- [ ] Duration displays correctly (e.g., "1h 30m")
- [ ] Categories color-coded
- [ ] Delete button removes time log

### Analytics Tab ✅
- [ ] Time range selector visible (7/14/30/90 days)
- [ ] Mood trends line chart displays
- [ ] Chart shows data points correctly
- [ ] Activity time distribution (doughnut) displays
- [ ] Activity frequency (bar chart) displays
- [ ] Charts update when time range changes
- [ ] Summary statistics show correct totals
- [ ] Charts are interactive (hover tooltips)
- [ ] Empty state message if no data

### Resources Tab ✅
- [ ] "Add Resource" button appears
- [ ] Sample resources display (5+ items)
- [ ] Search box filters resources
- [ ] Category filter works
- [ ] External links open in new tab
- [ ] Quick wellness tips section visible
- [ ] Resource cards color-coded by category
- [ ] Add resource form works
- [ ] New resources appear after adding

### Peer Support Tab ✅
- [ ] Community guidelines visible
- [ ] Message input textarea works
- [ ] Anonymous checkbox toggles
- [ ] Character counter updates (max 500)
- [ ] "Post Message" button creates message
- [ ] Messages display in feed
- [ ] Like button increments count
- [ ] Timestamp shows "time ago" format
- [ ] Crisis resources section visible
- [ ] Empty state message if no messages

## Responsive Design Testing

### Desktop (1920x1080)
- [ ] All tabs visible in header
- [ ] Charts display properly
- [ ] Cards laid out in grid
- [ ] No horizontal scrolling

### Tablet (768x1024)
- [ ] Navigation remains accessible
- [ ] Grid adjusts to 2 columns
- [ ] Charts resize appropriately
- [ ] Forms remain usable

### Mobile (375x667)
- [ ] Hamburger menu appears
- [ ] Mobile navigation works
- [ ] Single column layout
- [ ] Touch targets adequate size
- [ ] No content overflow

## API Testing

### Backend Health
```bash
curl http://localhost:5000/api/health
```
Expected: `{"status":"ok","message":"MindCare API is running"}`

### Create Mood Log
```bash
curl -X POST http://localhost:5000/api/mood-logs \
  -H "Content-Type: application/json" \
  -d '{"mood_level":8,"mood_type":"Happy","notes":"Test"}'
```
Expected: `{"id":X,"message":"Mood log created successfully"}`

### Get Mood Logs
```bash
curl http://localhost:5000/api/mood-logs
```
Expected: Array of mood logs

### Get Analytics
```bash
curl http://localhost:5000/api/analytics/mood-trends?days=7
```
Expected: Array with mood trend data

## Database Testing

### Check Database File
- [ ] File exists at `server/mindcare.db`
- [ ] File size > 0 bytes

### Verify Tables Created
- [ ] users table
- [ ] mood_logs table
- [ ] time_logs table
- [ ] resources table
- [ ] support_messages table

## Performance Testing

- [ ] Initial page load < 3 seconds
- [ ] Tab switching < 1 second
- [ ] Form submission < 1 second
- [ ] Chart rendering < 2 seconds
- [ ] API calls < 500ms

## Browser Compatibility

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Edge (latest)
- [ ] Safari (if available)

## Error Handling

- [ ] Form validation works (required fields)
- [ ] Appropriate error messages display
- [ ] Network errors handled gracefully
- [ ] Empty states display correctly
- [ ] Delete confirmations work

## Data Persistence

- [ ] Restart server, data persists
- [ ] Create entry, refresh page, entry still there
- [ ] Database file survives server restart

## Known Issues

Document any issues found:
1. 
2. 
3. 

## Test Results Summary

- **Total Tests**: [Count completed checkboxes]
- **Passed**: 
- **Failed**: 
- **Skipped**: 
- **Pass Rate**: 

## Notes

Add any additional observations or comments:

---

**Tested by:** _______________  
**Date:** _______________  
**Version:** 1.0.0
