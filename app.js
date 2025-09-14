const API = "https://todo-backend-hi39.onrender.com/api/todos";

async function fetchTodos() {
  const res = await fetch(API);
  const todos = await res.json();
  document.getElementById("todo-list").innerHTML = "";
  todos.forEach(todo => {
    const li = document.createElement("li");
    li.innerHTML = `${todo.text} ${todo.completed ? "✅" : ""} 
      <button onclick="toggle('${todo._id}', ${!todo.completed})">Toggle</button>
      <button onclick="del('${todo._id}')">Delete</button>`;
    document.getElementById("todo-list").appendChild(li);
  });
}

async function addTodo() {
  const text = document.getElementById("todo-input").value;
  await fetch(API, { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({ text }) });
  document.getElementById("todo-input").value = "";
  fetchTodos();
}

async function toggle(id, completed) {
  await fetch(`${API}/${id}`, { method:"PUT", headers:{"Content-Type":"application/json"}, body:JSON.stringify({ completed }) });
  fetchTodos();
}

async function del(id) {
  await fetch(`${API}/${id}`, { method:"DELETE" });
  fetchTodos();
}

fetchTodos();
