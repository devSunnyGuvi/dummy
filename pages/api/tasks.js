let tasks = [];
let idCounter = 1;

export default function handler(req, res) {
    if (req.method === 'GET') {
        return res.status(200).json(tasks);
    }

    if (req.method === 'POST') {
        const { title, description } = req.body;

        if (!title || title.trim() === '') {
            return res.status(400).json({ error: 'Title is required' });
        }

        const newTask = {
            id: idCounter++,
            title: title.trim(),
            description: description || '',
            completed: false,
            createAt: new Date().toString()
        }

        tasks.unshift(newTask);

        return res.status(201).json(newTask);
    }

    if (req.method === 'PUT' || req.method === 'PATCH') {
        const { id, title, description, completed } = req.body;
        const taskIndex = tasks.findIndex(t => t.id === id);
        if (taskIndex === -1) {
            return res.status(404).json({ error: 'Task not found!' });
        }
        tasks[taskIndex] = {
            ...tasks[taskIndex],
            title: title !== undefined ? title : tasks[taskIndex].title,
            description: description !== undefined ? description : tasks[taskIndex].description,
            completed: completed !== undefined ? completed : tasks[taskIndex].completed,
            updatedAt: new Date().toISOString()
        }
        return res.json(tasks[taskIndex]);
    }

    if (req.method === 'DELETE') {
        const { id } = req.body;

        const index = tasks.findIndex(t => t.id === id);
        if (index === -1) {
            return res.status(404).json({ error: 'Task not found!' });
        }
        const deleted = tasks.splice(index, 1);

        return res.json(deleted[0]);
    }


    res.setHeader('Allow', ['GET', 'POST', 'PUT', 'PATCH', 'DELETE']);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
}