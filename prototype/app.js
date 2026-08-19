'use strict';

const listEl = document.querySelector('#task-list');
const formEl = document.querySelector('#task-form');
const statusEl = document.querySelector('#filter-status');
const searchEl = document.querySelector('#search');
const errorEl = document.querySelector('#load-error');

const STATUS_LABELS = {
    todo: 'К выполнению',
    in_progress: 'В работе',
    done: 'Готово'
};

let tasks = [];
const filters = { status: 'all', search: '' };

function visibleTasks() {
    const query = filters.search.trim().toLowerCase();
    return tasks
        .filter(task => filters.status === 'all' || task.status === filters.status)
        .filter(task => task.title.toLowerCase().includes(query));
}

function render() {
    listEl.replaceChildren();
    const items = visibleTasks();

    if (items.length === 0) {
        const empty = document.createElement('li');
        empty.className = 'py-4 text-gray-500';
        empty.textContent = 'Задач нет — измените фильтр или добавьте новую.';
        listEl.appendChild(empty);
        return;
    }

    for (const task of items) {
        const li = document.createElement('li');
        li.className = 'flex items-center justify-between gap-3 border-b py-2';
        li.dataset.id = task.id;

        const span = document.createElement('span');
        span.textContent = task.title;
        if (task.status === 'done') {
            span.classList.add('line-through', 'text-gray-400');
        }

        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.action = 'toggle-status';
        button.className = 'rounded bg-blue-600 px-2 py-1 text-sm text-white';
        button.textContent = STATUS_LABELS[task.status] || task.status;

        li.append(span, button);
        listEl.appendChild(li);
    }
}

// ОБРАБОТЧИК ДОБАВЛЕНИЯ ЗАДАЧИ
formEl.addEventListener('submit', (event) => {
    event.preventDefault();

    const data = new FormData(formEl);
    const title = String(data.get('title') ?? '').trim();

    if (title === '') {
        return;
    }

    const newTask = {
        id: crypto.randomUUID(),
        title: title,
        description: String(data.get('description') ?? '').trim(),
        status: 'todo',
        dueDate: String(data.get('dueDate') ?? ''),
        tags: []
    };

    tasks.push(newTask);
    formEl.reset();
    render();
});

// ОБРАБОТЧИКИ ФИЛЬТРОВ
statusEl.addEventListener('change', (event) => {
    filters.status = event.target.value;
    render();
});

searchEl.addEventListener('input', (event) => {
    filters.search = event.target.value;
    render();
});

// ЗАГРУЗКА ДАННЫХ
async function loadTasks() {
    try {
        const response = await fetch('./mock-tasks.json');
        if (!response.ok) {
            throw new Error(`Сервер ответил ${response.status}`);
        }
        tasks = await response.json();
        errorEl.hidden = true;
    } catch (error) {
        errorEl.textContent = `Не удалось загрузить задачи: ${error.message}`;
        errorEl.hidden = false;
        console.error(error);
    }
    render();
}

loadTasks();