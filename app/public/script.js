const taskList = document.getElementById('task-list');
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const message = document.getElementById('message');

let deployedAt;

// Taken ophalen
async function loadTasks() {
    try {
        const response = await fetch('/api/tasks');

        if (!response.ok) {
            throw new Error('Cannot load tasks');
        }

        const tasks = await response.json();

        taskList.replaceChildren();

        tasks.forEach(task => {
            const li = document.createElement('li');
            li.textContent = task.title;
            taskList.appendChild(li);
        });
    } catch (error) {
        message.textContent = error.message;
    }
}

// Nieuwe taak toevoegen
taskForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    try {
        const response = await fetch('/api/tasks', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title: taskInput.value.trim()
            })
        });

        if (!response.ok) {
            throw new Error('Cannot add task');
        }

        taskInput.value = '';
        message.textContent = '';
        await loadTasks();
    } catch (error) {
        message.textContent = error.message;
    }
});

// Databasegezondheid controleren
async function checkHealth() {
    const health = document.getElementById('health');

    try {
        const response = await fetch('/health');

        if (!response.ok) {
            throw new Error('Unhealthy');
        }

        health.textContent = 'Database connected';
        health.className = 'healthy';
    } catch (error) {
        health.textContent = 'Database unavailable';
        health.className = 'unhealthy';
    }
}

// Versie en deploymenttijd ophalen
async function loadInfo() {
    try {
        const response = await fetch('/api/info', {
            cache: 'no-store'
        });

        if (!response.ok) {
            throw new Error('Cannot load info');
        }

        const info = await response.json();

        document.getElementById('version').textContent =
            info.version;

        deployedAt = new Date(info.deployedAt);

        updateUptime();
    } catch (error) {
        document.getElementById('version').textContent =
            'Unavailable';
    }
}

// Deploymenttijd live bijwerken
function updateUptime() {
    if (!deployedAt) return;

    const seconds = Math.max(
        0,
        Math.floor((Date.now() - deployedAt.getTime()) / 1000)
    );

    const days = Math.floor(seconds / 86400);
    const hours = Math.floor(seconds / 3600) % 24;
    const minutes = Math.floor(seconds / 60) % 60;
    const remaining = seconds % 60;

    document.getElementById('uptime').textContent =
        `${days}d ${hours}h ${minutes}m ${remaining}s ago`;
}

// Initialiseren
loadTasks();
checkHealth();
loadInfo();

setInterval(updateUptime, 1000);
setInterval(checkHealth, 10000);
setInterval(loadInfo, 10000);