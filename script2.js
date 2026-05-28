let tasks = [];

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskDate = document.getElementById("taskDate");
  const teamSelect = document.getElementById("teamSelect");

  if (
    taskInput.value === "" ||
    taskDate.value === "" ||
    teamSelect.value === ""
  ) {
    alert("Please fill all fields");
    return;
  }

  const task = {
    id: Date.now(),
    text: taskInput.value,
    date: taskDate.value,
    team: teamSelect.value,
    completed: false
  };

  tasks.push(task);

  taskInput.value = "";
  taskDate.value = "";
  teamSelect.value = "";

  displayTasks();
}

function displayTasks() {
  const taskList = document.getElementById("taskList");

  taskList.innerHTML = "";

  tasks.forEach((task) => {

    const li = document.createElement("li");
    li.className = "task-item";

    if (task.completed) {
      li.classList.add("completed");
    }

    li.innerHTML = `
      <h3>${task.text}</h3>
      <p><strong>Team:</strong> ${task.team}</p>
      <p><strong>Date & Time:</strong> ${task.date}</p>

      <div class="task-buttons">
        <button onclick="completeTask(${task.id})">
          ${task.completed ? "Undo" : "Complete"}
        </button>

        <button onclick="editTask(${task.id})">
          Edit
        </button>

        <button onclick="deleteTask(${task.id})">
          Delete
        </button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

function completeTask(id) {
  tasks = tasks.map(task => {
    if (task.id === id) {
      task.completed = !task.completed;
    }
    return task;
  });

  displayTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);

  displayTasks();
}

function editTask(id) {
  const task = tasks.find(task => task.id === id);

  const newTask = prompt("Edit Task", task.text);

  if (newTask !== null && newTask !== "") {
    task.text = newTask;
  }

  displayTasks();
}