const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Database setup
const dbPath = path.join(__dirname, 'mindcare.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database');
    initializeDatabase()
      .then(() => {
        console.log('Database initialized successfully');
        startServer();
      })
      .catch(err => {
        console.error('Error initializing database:', err);
      });
  }
});

// Start server after database is ready
function startServer() {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`API available at http://localhost:${PORT}/api`);
  });
}

// Initialize database tables
function initializeDatabase() {
  return new Promise((resolve, reject) => {
    // Users table
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `, (err) => {
      if (err) return reject(err);
      
      // Mood logs table
      db.run(`
        CREATE TABLE IF NOT EXISTS mood_logs (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id INTEGER DEFAULT 1,
          mood_level INTEGER NOT NULL,
          mood_type TEXT NOT NULL,
          notes TEXT,
          activities TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users (id)
        )
      `, (err) => {
        if (err) return reject(err);
        
        // Time logs table
        db.run(`
          CREATE TABLE IF NOT EXISTS time_logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER DEFAULT 1,
            activity_name TEXT NOT NULL,
            duration_minutes INTEGER NOT NULL,
            category TEXT NOT NULL,
            date DATE NOT NULL,
            notes TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users (id)
          )
        `, (err) => {
          if (err) return reject(err);
          
          // Resources table
          db.run(`
            CREATE TABLE IF NOT EXISTS resources (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              title TEXT NOT NULL,
              category TEXT NOT NULL,
              content TEXT NOT NULL,
              link TEXT,
              created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
          `, (err) => {
            if (err) return reject(err);
            
            // Peer support messages table
            db.run(`
              CREATE TABLE IF NOT EXISTS support_messages (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER DEFAULT 1,
                message TEXT NOT NULL,
                is_anonymous BOOLEAN DEFAULT 1,
                likes INTEGER DEFAULT 0,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users (id)
              )
            `, (err) => {
              if (err) return reject(err);
              
              // Insert default user and sample resources
              db.run(`INSERT OR IGNORE INTO users (id, username, email) VALUES (1, 'demo_user', 'demo@mindcare.com')`, (err) => {
                if (err) return reject(err);
                
                insertSampleResources()
                  .then(() => resolve())
                  .catch(reject);
              });
            });
          });
        });
      });
    });
  });
}

function insertSampleResources() {
  return new Promise((resolve, reject) => {
    const resources = [
      {
        title: 'Deep Breathing Exercise',
        category: 'Relaxation',
        content: 'Practice deep breathing: Inhale for 4 counts, hold for 4, exhale for 4. Repeat 5 times.',
        link: 'https://www.healthline.com/health/breathing-exercise'
      },
      {
        title: 'Meditation for Beginners',
        category: 'Mindfulness',
        content: 'Start with 5 minutes daily. Find a quiet space, focus on your breath, and gently redirect wandering thoughts.',
        link: 'https://www.headspace.com/meditation/meditation-for-beginners'
      },
      {
        title: 'Sleep Hygiene Tips',
        category: 'Sleep',
        content: 'Maintain consistent sleep schedule, avoid screens 1 hour before bed, keep room cool and dark.',
        link: 'https://www.sleepfoundation.org/sleep-hygiene'
      },
      {
        title: 'Exercise and Mental Health',
        category: 'Physical Activity',
        content: '30 minutes of moderate exercise daily can reduce anxiety and depression. Start small and build consistency.',
        link: 'https://www.mentalhealth.org.uk/explore-mental-health/a-z-topics/exercise-mental-health'
      },
      {
        title: 'Journaling for Mental Wellness',
        category: 'Self-Reflection',
        content: 'Write freely for 10 minutes daily. Express emotions, gratitude, or goals without judgment.',
        link: 'https://psychcentral.com/lib/the-health-benefits-of-journaling'
      }
    ];

    let completed = 0;
    resources.forEach(resource => {
      db.run(
        `INSERT OR IGNORE INTO resources (title, category, content, link) 
         SELECT ?, ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM resources WHERE title = ?)`,
        [resource.title, resource.category, resource.content, resource.link, resource.title],
        (err) => {
          if (err) return reject(err);
          completed++;
          if (completed === resources.length) {
            resolve();
          }
        }
      );
    });
  });
}

// ===== API ROUTES =====

// Mood Logs Routes
app.get('/api/mood-logs', (req, res) => {
  const { limit = 30, user_id = 1 } = req.query;
  db.all(
    'SELECT * FROM mood_logs WHERE user_id = ? ORDER BY created_at DESC LIMIT ?',
    [user_id, limit],
    (err, rows) => {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.json(rows);
      }
    }
  );
});

app.post('/api/mood-logs', (req, res) => {
  const { mood_level, mood_type, notes, activities } = req.body;
  const user_id = req.body.user_id || 1;

  db.run(
    `INSERT INTO mood_logs (user_id, mood_level, mood_type, notes, activities) 
     VALUES (?, ?, ?, ?, ?)`,
    [user_id, mood_level, mood_type, notes, activities],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.json({ id: this.lastID, message: 'Mood log created successfully' });
      }
    }
  );
});

app.delete('/api/mood-logs/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM mood_logs WHERE id = ?', [id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json({ message: 'Mood log deleted successfully' });
    }
  });
});

// Time Logs Routes
app.get('/api/time-logs', (req, res) => {
  const { limit = 30, user_id = 1 } = req.query;
  db.all(
    'SELECT * FROM time_logs WHERE user_id = ? ORDER BY date DESC, created_at DESC LIMIT ?',
    [user_id, limit],
    (err, rows) => {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.json(rows);
      }
    }
  );
});

app.post('/api/time-logs', (req, res) => {
  const { activity_name, duration_minutes, category, date, notes } = req.body;
  const user_id = req.body.user_id || 1;

  db.run(
    `INSERT INTO time_logs (user_id, activity_name, duration_minutes, category, date, notes) 
     VALUES (?, ?, ?, ?, ?, ?)`,
    [user_id, activity_name, duration_minutes, category, date, notes],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.json({ id: this.lastID, message: 'Time log created successfully' });
      }
    }
  );
});

app.delete('/api/time-logs/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM time_logs WHERE id = ?', [id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json({ message: 'Time log deleted successfully' });
    }
  });
});

// Analytics Routes
app.get('/api/analytics/mood-trends', (req, res) => {
  const { days = 7, user_id = 1 } = req.query;
  db.all(
    `SELECT 
      DATE(created_at) as date,
      AVG(mood_level) as avg_mood,
      COUNT(*) as log_count,
      mood_type
     FROM mood_logs 
     WHERE user_id = ? AND created_at >= datetime('now', '-' || ? || ' days')
     GROUP BY DATE(created_at)
     ORDER BY date DESC`,
    [user_id, days],
    (err, rows) => {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.json(rows);
      }
    }
  );
});

app.get('/api/analytics/activity-breakdown', (req, res) => {
  const { days = 7, user_id = 1 } = req.query;
  db.all(
    `SELECT 
      category,
      SUM(duration_minutes) as total_minutes,
      COUNT(*) as activity_count
     FROM time_logs 
     WHERE user_id = ? AND date >= date('now', '-' || ? || ' days')
     GROUP BY category
     ORDER BY total_minutes DESC`,
    [user_id, days],
    (err, rows) => {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.json(rows);
      }
    }
  );
});

// Resources Routes
app.get('/api/resources', (req, res) => {
  const { category } = req.query;
  let query = 'SELECT * FROM resources';
  let params = [];

  if (category) {
    query += ' WHERE category = ?';
    params.push(category);
  }

  query += ' ORDER BY created_at DESC';

  db.all(query, params, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

app.post('/api/resources', (req, res) => {
  const { title, category, content, link } = req.body;

  db.run(
    `INSERT INTO resources (title, category, content, link) VALUES (?, ?, ?, ?)`,
    [title, category, content, link],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.json({ id: this.lastID, message: 'Resource created successfully' });
      }
    }
  );
});

// Peer Support Routes
app.get('/api/support-messages', (req, res) => {
  const { limit = 50 } = req.query;
  db.all(
    'SELECT * FROM support_messages ORDER BY created_at DESC LIMIT ?',
    [limit],
    (err, rows) => {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.json(rows);
      }
    }
  );
});

app.post('/api/support-messages', (req, res) => {
  const { message, is_anonymous } = req.body;
  const user_id = req.body.user_id || 1;

  db.run(
    `INSERT INTO support_messages (user_id, message, is_anonymous) VALUES (?, ?, ?)`,
    [user_id, message, is_anonymous ? 1 : 0],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.json({ id: this.lastID, message: 'Support message posted successfully' });
      }
    }
  );
});

app.post('/api/support-messages/:id/like', (req, res) => {
  const { id } = req.params;
  db.run(
    'UPDATE support_messages SET likes = likes + 1 WHERE id = ?',
    [id],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.json({ message: 'Message liked successfully' });
      }
    }
  );
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'MindCare API is running' });
});

// Graceful shutdown
process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err);
    } else {
      console.log('Database connection closed');
    }
    process.exit(0);
  });
});
