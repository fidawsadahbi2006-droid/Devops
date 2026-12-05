
const tasks = [
    { title: "Prepare DevOps course", done: true },
    { title: "Correct assignments", done: false },
    { title: "Prepare session 2", done: false },
    { title: "Learn Git and GitHub", done: false }
];

const list = document.getElementById("task-list");
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");

function render() {
    list.innerHTML = "";

    tasks.forEach(function (task, index) {
        const item = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;

        checkbox.addEventListener("change", function () {
            tasks[index].done = !tasks[index].done;
            render();
        });

        const label = document.createElement("span");
        label.textContent = task.title;

        if (task.done) {
            label.className = "done";
        }

        item.appendChild(checkbox);
        item.appendChild(label);
        list.appendChild(item);
    });
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const title = input.value.trim();

    if (title === "") {
        return;
    }

    tasks.push({
        title: title,
        done: false
    });

    input.value = "";
    render();
});

render();
