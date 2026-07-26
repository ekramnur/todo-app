
let draggableTodo=null;
let todos = JSON.parse(localStorage.getItem("todos")) || [];

const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

function persist() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function render() {

    todoList.innerHTML = todos.map(todo => `

        <li
        draggable="true"
            data-id="${todo.id}"
            class="bg-slate-700 p-4 rounded-lg flex justify-between items-center">

            <div class="flex items-center gap-3">

                <input
                    type="checkbox"
                    class="checkTodo"
                    ${todo.completed ? "checked" : ""}>

                <span class="${todo.completed ? "line-through text-gray-400" : ""}">
                    ${todo.text}
                </span>

            </div>

            <div class="space-x-2">

                <button
                    class="editBtn bg-yellow-500 px-3 py-1 rounded">
                    Edit
                </button>

                <button
                    class="deleteBtn bg-red-600 px-3 py-1 rounded">
                    Delete
                </button>

            </div>

        </li>

    `).join("");

}

render();

addBtn.addEventListener("click", () => {

    const text = todoInput.value.trim();

    if (text === "") return;

    todos.push({
        id: Date.now(),
        text: text,
        completed: false
    });

    todoInput.value = "";

    persist();

    render();

});

todoList.addEventListener("click", (event) => {

    const item = event.target.closest("li");

    if (!item) return;

    const id = Number(item.dataset.id);

    const todo = todos.find(t => t.id === id);

    if (event.target.classList.contains("deleteBtn")) {

        todos = todos.filter(t => t.id !== id);

    }

    if (event.target.classList.contains("editBtn")) {

        const newText = prompt("Edit your task", todo.text);

        if (newText !== null && newText.trim() !== "") {

            todo.text = newText.trim();

        }

    }

    if (event.target.classList.contains("checkTodo")) {

        todo.completed = event.target.checked;

    }

    persist();

    render();
    todoList.addEventListener("dragstart", (event) => {

    draggedTodo = Number(event.target.dataset.id);
todoList.addEventListener("dragover", (event) => {
    event.preventDefault();
    todoList.addEventListener("drop", (event) => {

    event.preventDefault();

    const droppedItem = event.target.closest("li");

    if (!droppedItem) return;

    const droppedId = Number(droppedItem.dataset.id);

    if (draggedTodo === droppedId) return;

});
});  
});
}); 