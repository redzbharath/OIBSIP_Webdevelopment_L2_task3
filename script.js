const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const pendingList = document.getElementById("pendingList");
const completedList = document.getElementById("completedList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", function(e){

    if(e.key==="Enter"){

        addTask();

    }

});

renderTasks();

function addTask() {
    const text = taskInput.value.trim();

   if (pending === 0) {

    pendingList.innerHTML = `
        <li class="empty-message">
            📌 No pending tasks.
        </li>
    `;

}

if (completed === 0) {

    completedList.innerHTML = `
        <li class="empty-message">
            🎉 No completed tasks yet.
        </li>
    `;

}
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {

    pendingList.innerHTML = "";
    completedList.innerHTML = "";

    let pending = 0;
    let completed = 0;

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            <div class="task-info">
                <strong>${task.text}</strong>
                <small>📅 Added: ${task.createdAt}</small>

                ${
                       task.completedAt
                      ? `<small>✅ Completed: ${task.completedAt}</small>`
                     : ""
    }
</div>

            <div>
                ${
                    !task.completed
                        ? `<button class="complete">✔</button>`
                        : ""
                }

                <button class="edit">✏</button>
                <button class="delete">🗑</button>
            </div>
        `;

        if (task.completed) {
            completedList.appendChild(li);
            completed++;
        } else {
            pendingList.appendChild(li);
            pending++;
        }

        const completeBtn = li.querySelector(".complete");

        if (completeBtn) {
            completeBtn.onclick = () => {
                task.completed = true;
                task.completedAt = new Date().toLocaleString();
                saveTasks();
                renderTasks();
            };
        }

        li.querySelector(".edit").onclick = () => {

            const newText = prompt("Edit Task", task.text);

            if (newText && newText.trim() !== "") {
                task.text = newText.trim();
                saveTasks();
                renderTasks();
            }

        };

        li.querySelector(".delete").onclick = () => {

            tasks.splice(index,1);

            saveTasks();
            renderTasks();

        };

    });

    document.querySelectorAll(".task-count h3")[0].textContent =
        `Pending (${pending})`;

    document.querySelectorAll(".task-count h3")[1].textContent =
        `Completed (${completed})`;

    if (pending === 0) {
        pendingList.innerHTML = "<p>No pending tasks.</p>";
    }

    if (completed === 0) {
        completedList.innerHTML = "<p>No completed tasks yet.</p>";
    }

}