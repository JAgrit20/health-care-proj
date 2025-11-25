# MindCare - Mental Health Tracker App
## Project Proposal
### CPSC 3720 Software Engineering

---

## Project Information

**Project Title:** MindCare - A Mental Health Tracker App

**Team Members:**
- [Your Name]
- [Team Member 2 - if applicable]
- [Team Member 3 - if applicable]

**Date:** November 25, 2025

---

## Problem Statement

Mental health issues are increasingly prevalent among college students, with studies showing that over 60% of students experience significant stress, anxiety, or depression during their academic careers. Despite this growing concern, many students lack accessible tools to monitor their emotional well-being and identify patterns that could inform better self-care practices.

Current solutions are often:
- Too complex or clinical for daily use
- Lack personalization and actionable insights
- Don't provide integrated time tracking for wellness activities
- Missing peer support features
- Not designed specifically for student needs

MindCare addresses these gaps by providing a simple, integrated platform for mental health tracking, activity monitoring, and peer support.

---

## Objectives and Scope

### Primary Objectives

1. **Mood Tracking**
   - Enable users to log daily moods on a 1-10 scale
   - Categorize emotional states (Happy, Sad, Anxious, Calm, etc.)
   - Support note-taking for contextual information
   - Track associated activities

2. **Time and Activity Logging**
   - Record time spent on wellness activities
   - Categorize activities (Exercise, Sleep, Meditation, Study, etc.)
   - Link activity patterns with mood changes

3. **Analytics and Insights**
   - Visualize mood trends over customizable time periods
   - Display activity distribution and frequency
   - Provide summary statistics
   - Use interactive charts for better understanding

4. **Resource Library**
   - Curate mental wellness tips and strategies
   - Categorize resources by type (Relaxation, Mindfulness, Sleep, etc.)
   - Enable search and filtering
   - Link to external professional resources

5. **Peer Support System**
   - Facilitate anonymous community messaging
   - Allow users to share experiences and encouragement
   - Include crisis resource information
   - Promote supportive community guidelines

### Scope Limitations

**In Scope:**
- Single-user functionality (demo user)
- Web-based responsive application
- Local data storage (SQLite)
- Basic CRUD operations
- Data visualization

**Out of Scope:**
- Multi-user authentication (future enhancement)
- Real-time chat features
- Push notifications
- Integration with external health APIs
- Mobile native applications
- Professional therapist features

---

## Proposed Technologies

### Frontend Stack
- **React 18**: Component-based UI framework for building interactive interfaces
- **Tailwind CSS**: Utility-first CSS framework for rapid, responsive design
- **Chart.js with react-chartjs-2**: Data visualization library for analytics
- **Axios**: Promise-based HTTP client for API communication
- **Lucide React**: Modern icon library

### Backend Stack
- **Node.js**: JavaScript runtime for server-side execution
- **Express.js**: Minimal web framework for building RESTful APIs
- **SQLite3**: Lightweight, serverless database
- **CORS**: Enable cross-origin resource sharing
- **Body-parser**: Middleware for parsing request bodies

### Development Tools
- **npm**: Package manager
- **Concurrently**: Run multiple processes simultaneously
- **PostCSS & Autoprefixer**: CSS processing and vendor prefixing
- **Git**: Version control system

### Why These Technologies?

1. **React**: Popular, well-documented, component reusability
2. **Tailwind CSS**: Rapid development, consistent design, responsive by default
3. **Chart.js**: Easy integration, customizable, wide browser support
4. **Express.js**: Lightweight, flexible, large ecosystem
5. **SQLite**: No configuration, file-based, perfect for prototyping
6. **Node.js**: Full-stack JavaScript, large community, async I/O

---

## Timeline and Milestones

### Week 1-2: Planning and Design (Nov 18-25)
- ✅ Project proposal
- ✅ System architecture design
- ✅ Database schema design
- ✅ UI/UX wireframes

### Week 3-4: Development Phase 1 (Nov 25 - Dec 2)
- ✅ Backend API implementation
- ✅ Database setup
- ✅ Frontend structure
- ✅ Mood logging feature
- ✅ Time tracking feature

### Week 5: Development Phase 2 (Dec 2-5)
- ✅ Analytics implementation
- ✅ Resources library
- ✅ Peer support feature
- ✅ UI polish and responsiveness

### Week 6: Testing and Documentation (Dec 5-7)
- [ ] Comprehensive testing
- [ ] Bug fixes
- [ ] Documentation completion
- [ ] Presentation preparation

### Final Submission: December 7, 2025

---

## Expected Deliverables

1. **Functional Application**
   - Fully working web application
   - All features implemented and tested
   - Responsive design

2. **Source Code**
   - Clean, well-commented code
   - Proper project structure
   - Version control history

3. **Documentation**
   - README with setup instructions
   - API documentation
   - Database schema documentation
   - User guide

4. **Design Documentation**
   - System architecture diagrams
   - UML diagrams (use case, class, sequence)
   - UI mockups and screenshots

5. **Testing Documentation**
   - Test cases
   - Test results
   - Known issues and limitations

6. **Presentation**
   - Project overview
   - Live demonstration
   - Technical architecture
   - Lessons learned

---

## Success Criteria

The project will be considered successful if:

1. ✅ Users can successfully log moods and track time
2. ✅ Analytics display accurate trends and insights
3. ✅ All CRUD operations work correctly
4. ✅ Application is responsive across devices
5. ✅ Code follows best practices and is well-documented
6. ✅ Database maintains data integrity
7. ✅ API endpoints return appropriate responses
8. ✅ UI is intuitive and accessible

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|------------|--------|------------|
| Time constraints | Medium | High | Prioritize core features, use agile methodology |
| Technical challenges | Low | Medium | Use well-documented technologies, seek help early |
| Database issues | Low | Medium | Regular backups, simple schema design |
| UI/UX complexity | Medium | Low | Use component libraries, iterative design |
| Testing gaps | Medium | Medium | Continuous testing during development |

---

## Conclusion

MindCare aims to provide students with an accessible, user-friendly tool for monitoring and improving their mental health. By combining mood tracking, activity logging, data visualization, and peer support, the application addresses a real need in the student community.

The project demonstrates practical application of software engineering principles including system design, database management, API development, and modern web development practices. The chosen technology stack is appropriate for rapid development while maintaining scalability and maintainability.

We are confident that MindCare will meet all project requirements and deliver meaningful value to its users.

---

**Submitted by:** [Your Team Name]  
**Course:** CPSC 3720 - Software Engineering  
**Date:** November 25, 2025
