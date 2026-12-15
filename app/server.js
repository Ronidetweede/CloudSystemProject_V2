const express = require('express');
const path = require('path');
const pool = require('./db');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Taken ophalen
app.get('/api/tasks', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM tasks ORDER BY id DESC'
        );

        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: 'Database error' });
    }
});

// Taak toevoegen
app.post('/api/tasks', async (req, res) => {
    const { title } = req.body;

    if (typeof title !== 'string' || !title.trim() || title.length > 255) {
        return res.status(400).json({ error: 'Invalid title' });
    }

    try {
        const result = await pool.query(
            'INSERT INTO tasks (title) VALUES ($1) RETURNING *',
            [title.trim()]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: 'Database error' });
    }
});

// Healthcheck
app.get('/health', async (req, res) => {
    try {
        await pool.query('SELECT 1');

        res.json({
            status: 'healthy',
            database: 'connected'
        });
    } catch (error) {
        res.status(503).json({
            status: 'unhealthy',
            database: 'disconnected'
        });
    }
});

// Versie en deploymentinformatie
const deployedAt = process.env.DEPLOYED_AT || new Date().toISOString();

app.get('/api/info', (req, res) => {
    res.json({
        version: process.env.APP_VERSION || 'development',
        deployedAt: deployedAt
    });
});

if (require.main === module) {
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;