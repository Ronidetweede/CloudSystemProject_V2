const { MongoClient } = require("mongodb");

const client = new MongoClient(
    process.env.MONGO_URL || "mongodb://localhost:27017/todo_db",
    {
        serverSelectionTimeoutMS: 2000
    }
);

const db = client.db(process.env.DB_NAME || "todo_db");

module.exports = db;