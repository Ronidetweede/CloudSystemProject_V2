const express = require("express");
const path = require("path");
const db = require("./db");

const app = express();
const port = 3000;

const deployedAt = process.env.DEPLOYED_AT || new Date().toISOString();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/tasks", async (req, res) => {
    try {
        const tasks = await db.collection("tasks")
            .find()
            .sort({ _id: -1 })
            .toArray();

        res.json(tasks);
    } catch (error) {
        res.status(500).json({ error: "Could not retrieve tasks" });
    }
});

app.post("/api/tasks", async (req, res) => {
    const { title } = req.body;

    if (
        typeof title !== "string" ||
        title.trim().length === 0 ||
        title.trim().length > 255
    ) {
        return res.status(400).json({ error: "Invalid task title" });
    }

    try {
        const task = {
            title: title.trim(),
            created_at: new Date()
        };

        const result = await db.collection("tasks").insertOne(task);

        res.status(201).json({
            ...task,
            _id: result.insertedId
        });
    } catch (error) {
        res.status(500).json({ error: "Could not create task" });
    }
});

app.get("/health", async (req, res) => {
    try {
        await db.command({ ping: 1 }, { timeoutMS: 2000 });

        res.status(200).json({
            status: "healthy",
            database: "connected"
        });
    } catch (error) {
        res.status(503).json({
            status: "unhealthy",
            database: "disconnected"
        });
    }
});

app.get("/api/info", (req, res) => {
    res.json({
        version: process.env.APP_VERSION || "development",
        deployedAt
    });
});

if (require.main === module) {
    app.listen(port, () => {
        console.log(`Server running on port ${port}`);
    });
}

module.exports = app;