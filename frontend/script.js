const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", () => {
    const task = taskInput.value.trim();

    if (task) {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task;

        const completed = document.createElement("button");
        completed.textContent = "Mark Complete";

        completed.addEventListener("click", () => {
            span.style.textDecoration = "line-through";
            completed.textContent = "Completed";
            completed.disabled = true;
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", () => {
            li.remove();
        });

        li.appendChild(span);
        li.appendChild(completed);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
        taskInput.value = "";
    }
});