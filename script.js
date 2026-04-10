document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const addBtn = document.getElementById('add-btn');
    const taskList = document.getElementById('task-list');

    // Function to create a new task element
    const createTaskElement = (taskText) => {
        const li = document.createElement('li');
        li.className = 'task-item';

        // Task content wrapper (checkbox + text)
        const contentDiv = document.createElement('div');
        contentDiv.className = 'task-content';

        // Checkbox representation
        const checkbox = document.createElement('div');
        checkbox.className = 'checkbox-container';
        checkbox.innerHTML = '<i class="fas fa-check"></i>';

        // Task text
        const span = document.createElement('span');
        span.className = 'task-text';
        span.textContent = taskText;

        contentDiv.appendChild(checkbox);
        contentDiv.appendChild(span);

        // Delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
        deleteBtn.setAttribute('aria-label', 'Delete Task');

        // Event Listeners
        contentDiv.addEventListener('click', () => {
            li.classList.toggle('completed');
        });

        deleteBtn.addEventListener('click', () => {
            li.style.animation = 'fadeOut 0.3s ease forwards';
            setTimeout(() => {
                li.remove();
            }, 300);
        });

        li.appendChild(contentDiv);
        li.appendChild(deleteBtn);

        return li;
    };

    // Function to add a task
    const addTask = () => {
        const text = taskInput.value.trim();
        if (text !== '') {
            const taskEl = createTaskElement(text);
            taskList.prepend(taskEl); // adds to the top
            taskInput.value = '';
            taskInput.focus();
        }
    };

    // Event listener for Add Button
    addBtn.addEventListener('click', addTask);

    // Event listener for Enter Key
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    // Add CSS for fadeOut animation dynamically
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes fadeOut {
            from { opacity: 1; transform: translateX(0) scale(1); }
            to { opacity: 0; transform: translateX(30px) scale(0.9); }
        }
    `;
    document.head.appendChild(style);
});
