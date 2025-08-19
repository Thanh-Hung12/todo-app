const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");
const itemsCount = document.getElementById("itemsCount");
const filterButtons = document.querySelectorAll(".todo__filter");
const clearCompletedBtn = document.getElementById("clearCompleted");
const emptyContainer = document.querySelector(".empty-container");
const btnDelete = document.querySelector(".todo__delete");

let todos = [];
let currentFilter = "all";

function renderTodos() {
    todoList.innerHTML = "";

    const filteredTodos = todos.filter(todo => {
        if (currentFilter === "active") return !todo.completed;
        if (currentFilter === "completed") return todo.completed;
        return true;
    });

    if (filteredTodos.length === 0) {
        emptyContainer.style.display = "block";
    } else {
        emptyContainer.style.display = "none";
    }

    filteredTodos.forEach((todo, index) => {
        const li = document.createElement("li");
        li.className = `todo__item ${todo.completed ? "completed" : ""}`;
        li.innerHTML = `
    <label class="todo__checkbox-label">
      <input 
        type="checkbox" 
        class="todo__checkbox" 
        data-index="${index}" 
        ${todo.completed ? "checked" : ""}
      >
      <span class="todo__checkmark"></span>
    </label>
    <span class="todo__text">${todo.text}</span>
    <button class="todo__delete" data-index="${index}">
      <img src="/img/icon-cross.svg" alt="Delete Todo" class="todo__delete-icon">
    </button>
  `;
        todoList.appendChild(li);
        console.log(todoList);

    });


    const activeCount = todos.filter(todo => !todo.completed).length;
    itemsCount.textContent = `${activeCount} item${activeCount !== 1 ? "s" : ""} left`;
}

todoForm.addEventListener("submit", e => {
    e.preventDefault();
    const text = todoInput.value.trim();
    if (text) {
        todos.push({ text, completed: false });
        todoInput.value = "";
        renderTodos();
    }
});

todoList.addEventListener("change", e => {
    if (e.target.classList.contains("todo__checkbox")) {
        const index = e.target.dataset.index;
        todos[index].completed = !todos[index].completed;
        renderTodos();
    }
});

todoList.addEventListener("click", e => {
    let deleteBtn = e.target.closest(".todo__delete");
    if (deleteBtn) {
        const todoItem = deleteBtn.closest(".todo__item"); // Sửa lại dòng này
        todoItem.classList.add("slide");
        setTimeout(() => {
            todoItem.classList.remove("slide");
            const index = deleteBtn.dataset.index;
            todos.splice(index, 1);
            renderTodos();
        }, 300);
    }
});

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("todo__filter--active"));
        button.classList.add("todo__filter--active");
        currentFilter = button.dataset.filter;
        renderTodos();
    });
});

clearCompletedBtn.addEventListener("click", () => {
    todos = todos.filter(todo => !todo.completed);
    renderTodos();
});

//todo__theme-toggle function toggle ligh/dark mode
const themeToggle = document.querySelector(".todo__theme-toggle");
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    themeToggle.classList.toggle("active");
    const isDarkMode = document.body.classList.contains("dark-mode");
    //change image light/dark mode
    themeToggle.querySelector("img").src = isDarkMode ? "https://iamkk25.github.io/frontend-mentor-todo-app/images/icon-sun.svg" : "https://iamkk25.github.io/frontend-mentor-todo-app/images/icon-moon.svg";
});
renderTodos();
