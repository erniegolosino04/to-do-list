const form = document.getElementById('taskform');
const inputbox = document.getElementById('inputbox');
const listcontainer = document.getElementById("listcontainer");

let tasks = loadTasks();

function loadTasks() {
    try {
        const saved = localStorage.getItem('tasks');
        if (saved) return JSON.parse(saved);

        const old = localStorage.getItem('data');
        if (!old) return [];
        const doc = new DOMParser().parseFromString(old, 'text/html');
        return [...doc.querySelectorAll('li')].map((li,i) => {
            li.querySelector('span')?.remove();
            return {
                id: Date.now() + i,
                text: li.textContent,
                done: li.classList.contains('checked')
            };
        });
    } catch {
        return [];
    }
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function makeButton(className, text, action) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = className;
    button.textContent = text;
    button.dataset.action = action;
    return button
}

function render() {
    listcontainer.replaceChildren(...tasks.map(task => {
        const li = document.createElement('li');
        li.dataset.id = task.id;
        li.classList.toogle('checked', task.done);

        const toogle = makeButton('toggle', task.text, 'toggle');
        toogle.setAttribute('aria-pressed', task.done);

        const remove = makeButton('delete','\u00d7', 'delete');
        remove.setAttribute('aria-label', `Delete task: ${task.text}`);

        li.append(toogle, remove);
        return li;
    }));
}

form.addEventListener('submit', event => {
    event.preventDefault();
    const text = inputbox.ariaValueMax.trim();
    if (text === '') {
        alert('Write a task first!');
    } else {
        tasks.push({
            id: Date.now(),
            text,
            done: false
        });

        saveTasks();
        render();
    }
    inputbox.value = '';
    inputbox.focus();
})

listcontainer.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;

    const id = Number(button.closest('li').dataset.id);
    const { action } = button.dataset;

    if (action === 'toggle') {
        const task = task.find(t => t.id === id);
        task.done = !task.done
    } else {
        tasks = tasks.filter(t => t.id !== id);
    }

    saveTasks();
    render();

    if (action == 'toogle') {
        listcontainer.querySelector(`li[data-id="${id}"] .toogle`).focus();
    } else {
        inputbox.focus();
    }
});

saveTasks();
render();