const express = require('express');
const session = require('express-session');
const SQLiteStore = require('connect-sqlite3')(session);
const bcrypt = require('bcryptjs');
const cors = require('cors');
const path = require('path');
const { initDatabase, getDb } = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize database
initDatabase();

// Middleware
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Session setup
app.use(session({
    store: new SQLiteStore({ db: 'sessions.db', dir: __dirname }),
    secret: 'nutriplan-secret-key-2026',
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        httpOnly: true,
        sameSite: 'lax'
    }
}));

// Auth middleware
function requireAuth(req, res, next) {
    if (!req.session.userId) {
        return res.status(401).json({ error: 'Not authenticated. Please login.' });
    }
    next();
}

// ============================================
// AUTH ROUTES
// ============================================

// Register
app.post('/api/auth/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({ error: 'Username, email, and password are required.' });
        }
        if (password.length < 6) {
            return res.status(400).json({ error: 'Password must be at least 6 characters.' });
        }

        const db = getDb();

        // Check if user exists
        const existing = db.prepare('SELECT id FROM users WHERE username = ? OR email = ?').get(username, email);
        if (existing) {
            return res.status(409).json({ error: 'Username or email already exists.' });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const password_hash = await bcrypt.hash(password, salt);

        // Insert user
        const result = db.prepare(
            'INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)'
        ).run(username, email, password_hash);

        // Set session
        req.session.userId = result.lastInsertRowid;

        const user = db.prepare('SELECT id, username, email, age, gender, weight, height, activity_level, diet_preference, goal, created_at FROM users WHERE id = ?').get(result.lastInsertRowid);

        res.status(201).json({ message: 'Account created successfully!', user });
    } catch (err) {
        console.error('Register error:', err);
        res.status(500).json({ error: 'Server error during registration.' });
    }
});

// Login
app.post('/api/auth/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ error: 'Username and password are required.' });
        }

        const db = getDb();
        const user = db.prepare('SELECT * FROM users WHERE username = ? OR email = ?').get(username, username);

        if (!user) {
            return res.status(401).json({ error: 'Invalid username or password.' });
        }

        const validPassword = await bcrypt.compare(password, user.password_hash);
        if (!validPassword) {
            return res.status(401).json({ error: 'Invalid username or password.' });
        }

        req.session.userId = user.id;

        // Return user without password
        const { password_hash, ...safeUser } = user;
        res.json({ message: 'Login successful!', user: safeUser });
    } catch (err) {
        console.error('Login error:', err);
        res.status(500).json({ error: 'Server error during login.' });
    }
});

// Logout
app.post('/api/auth/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) return res.status(500).json({ error: 'Logout failed.' });
        res.clearCookie('connect.sid');
        res.json({ message: 'Logged out successfully.' });
    });
});

// Get current user
app.get('/api/auth/me', requireAuth, (req, res) => {
    const db = getDb();
    const user = db.prepare(
        'SELECT id, username, email, age, gender, weight, height, activity_level, diet_preference, goal, created_at, updated_at FROM users WHERE id = ?'
    ).get(req.session.userId);

    if (!user) {
        return res.status(404).json({ error: 'User not found.' });
    }
    res.json({ user });
});

// Update profile
app.put('/api/auth/profile', requireAuth, (req, res) => {
    try {
        const { age, gender, weight, height, activity_level, diet_preference, goal } = req.body;
        const db = getDb();

        db.prepare(`
            UPDATE users SET age = ?, gender = ?, weight = ?, height = ?, 
            activity_level = ?, diet_preference = ?, goal = ?, updated_at = CURRENT_TIMESTAMP 
            WHERE id = ?
        `).run(age, gender, weight, height, activity_level, diet_preference, goal, req.session.userId);

        const user = db.prepare(
            'SELECT id, username, email, age, gender, weight, height, activity_level, diet_preference, goal, created_at, updated_at FROM users WHERE id = ?'
        ).get(req.session.userId);

        res.json({ message: 'Profile updated!', user });
    } catch (err) {
        console.error('Profile update error:', err);
        res.status(500).json({ error: 'Failed to update profile.' });
    }
});

// ============================================
// PLANS ROUTES
// ============================================

// Save a plan
app.post('/api/plans/save', requireAuth, (req, res) => {
    try {
        const { plan_type, plan_data, calories } = req.body;

        if (!plan_data) {
            return res.status(400).json({ error: 'Plan data is required.' });
        }

        const db = getDb();
        const result = db.prepare(
            'INSERT INTO saved_plans (user_id, plan_type, plan_data, calories) VALUES (?, ?, ?, ?)'
        ).run(req.session.userId, plan_type || 'daily', JSON.stringify(plan_data), calories || 0);

        res.status(201).json({
            message: 'Plan saved!',
            plan: { id: result.lastInsertRowid, plan_type, calories }
        });
    } catch (err) {
        console.error('Save plan error:', err);
        res.status(500).json({ error: 'Failed to save plan.' });
    }
});

// Get saved plans
app.get('/api/plans/saved', requireAuth, (req, res) => {
    const db = getDb();
    const plans = db.prepare(
        'SELECT id, plan_type, plan_data, calories, created_at FROM saved_plans WHERE user_id = ? ORDER BY created_at DESC LIMIT 20'
    ).all(req.session.userId);

    // Parse JSON plan_data
    const parsed = plans.map(p => ({ ...p, plan_data: JSON.parse(p.plan_data) }));
    res.json({ plans: parsed });
});

// Get a single plan
app.get('/api/plans/:id', requireAuth, (req, res) => {
    const db = getDb();
    const plan = db.prepare(
        'SELECT id, plan_type, plan_data, calories, created_at FROM saved_plans WHERE id = ? AND user_id = ?'
    ).get(req.params.id, req.session.userId);

    if (!plan) return res.status(404).json({ error: 'Plan not found.' });
    plan.plan_data = JSON.parse(plan.plan_data);
    res.json({ plan });
});

// Delete a plan
app.delete('/api/plans/:id', requireAuth, (req, res) => {
    const db = getDb();
    const result = db.prepare('DELETE FROM saved_plans WHERE id = ? AND user_id = ?').run(req.params.id, req.session.userId);

    if (result.changes === 0) return res.status(404).json({ error: 'Plan not found.' });
    res.json({ message: 'Plan deleted.' });
});

// ============================================
// PROGRESS ROUTES
// ============================================

// Add progress entry
app.post('/api/progress', requireAuth, (req, res) => {
    try {
        const { weight, note } = req.body;

        if (!weight || weight < 20 || weight > 400) {
            return res.status(400).json({ error: 'Valid weight (20-400 kg) is required.' });
        }

        const db = getDb();
        const result = db.prepare(
            'INSERT INTO progress_log (user_id, weight, note) VALUES (?, ?, ?)'
        ).run(req.session.userId, weight, note || null);

        const entry = db.prepare('SELECT * FROM progress_log WHERE id = ?').get(result.lastInsertRowid);
        res.status(201).json({ message: 'Progress logged!', entry });
    } catch (err) {
        console.error('Progress error:', err);
        res.status(500).json({ error: 'Failed to log progress.' });
    }
});

// Get progress entries
app.get('/api/progress', requireAuth, (req, res) => {
    const db = getDb();
    const entries = db.prepare(
        'SELECT id, weight, note, logged_at FROM progress_log WHERE user_id = ? ORDER BY logged_at DESC LIMIT 50'
    ).all(req.session.userId);

    res.json({ entries });
});

// Delete progress entry
app.delete('/api/progress/:id', requireAuth, (req, res) => {
    const db = getDb();
    const result = db.prepare('DELETE FROM progress_log WHERE id = ? AND user_id = ?').run(req.params.id, req.session.userId);

    if (result.changes === 0) return res.status(404).json({ error: 'Entry not found.' });
    res.json({ message: 'Entry deleted.' });
});

// ============================================
// STATS ROUTE
// ============================================
app.get('/api/stats', requireAuth, (req, res) => {
    const db = getDb();
    const userId = req.session.userId;

    const planCount = db.prepare('SELECT COUNT(*) as count FROM saved_plans WHERE user_id = ?').get(userId).count;
    const progressCount = db.prepare('SELECT COUNT(*) as count FROM progress_log WHERE user_id = ?').get(userId).count;
    const latestWeight = db.prepare('SELECT weight FROM progress_log WHERE user_id = ? ORDER BY logged_at DESC LIMIT 1').get(userId);
    const firstWeight = db.prepare('SELECT weight FROM progress_log WHERE user_id = ? ORDER BY logged_at ASC LIMIT 1').get(userId);

    res.json({
        stats: {
            saved_plans: planCount,
            progress_entries: progressCount,
            latest_weight: latestWeight?.weight || null,
            first_weight: firstWeight?.weight || null,
            weight_change: latestWeight && firstWeight ? +(latestWeight.weight - firstWeight.weight).toFixed(1) : null
        }
    });
});

// Catch-all: serve frontend
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`
🥗 ════════════════════════════════════════
   NutriPlan Server Running!
   http://localhost:${PORT}
   ════════════════════════════════════════
    `);
});
