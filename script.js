const taskInput = document.querySelector(".task-input input");
const addTaskBtn = document.querySelector(".task-input button");

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    // Create task card
    const taskCard = document.createElement("div");
    taskCard.classList.add("task-card");

    taskCard.innerHTML = `
        <span>${taskText}</span>

        <div class="actions">
            <button class="complete-btn">✓</button>
            <button class="delete-btn">🗑</button>
        </div>
    `;

    // Add task after filters
    document.querySelector(".main").appendChild(taskCard);

    // Clear input
    taskInput.value = "";

    // Complete Task
    const completeBtn = taskCard.querySelector(".complete-btn");

    completeBtn.addEventListener("click", () => {

        taskCard.classList.toggle("completed");

        if (taskCard.classList.contains("completed")) {
            completeBtn.textContent = "✔";
        } else {
            completeBtn.textContent = "✓";
        }
    });

    // Delete Task
    const deleteBtn = taskCard.querySelector(".delete-btn");

    deleteBtn.addEventListener("click", () => {
        taskCard.remove();
    });
}