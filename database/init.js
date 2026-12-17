db = db.getSiblingDB("todo_db");

db.createCollection("tasks");

db.tasks.insertMany([
    {
        title: "Learn Docker",
        created_at: new Date()
    },
    {
        title: "Configure CI/CD pipeline",
        created_at: new Date()
    },
    {
        title: "Deploy application to Azure",
        created_at: new Date()
    }
]);

