let tasks = [];

// Add task
function addTask() {
  let input = document.getElementById("taskInput");
  let taskText = input.value;

  if (taskText === "") {
    return;
  }

  tasks.push(taskText);
  input.value = "";

  showTasks();
}

// Show tasks
function showTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  for (let i = 0; i < tasks.length; i++) {
    list.innerHTML += `
      <li class="list-group-item d-flex justify-content-between">
        <span onclick="markDone(this)">${tasks[i]}</span>
        <button class="btn btn-sm btn-danger" onclick="deleteTask(${i})">Delete</button>
      </li>
    `;
  }
}

// Delete task
function deleteTask(index) {
  tasks.splice(index, 1);
  showTasks();
}
