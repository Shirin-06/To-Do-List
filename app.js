const addTodoBtn = document.getElementById("addTodoBtn")
const inputTag = document.getElementById("todoInput")
const todoListUl = document.getElementById("todoList")
const remaining = document.getElementById("remaining-count")
const clearCompletedBtn = document.getElementById("clearCompletedBtn")

let todoText;
// populated when clicked on add button
let todos = [];
let currentFilter = localStorage.getItem("savedFilter")||"all";
let todosString = localStorage.getItem("todos")
if (todosString) {
    todos = JSON.parse(todosString);
    remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length;
}
const populateTodos = () => {
    let string = "";
    const FilteredTodos = todos.filter(todo => {
        if (currentFilter == "active")
            return !todo.isCompleted;
        if (currentFilter == "completed")
            return todo.isCompleted;
        return true;
    })
    for (const todo of FilteredTodos) {
        string += `<li id ="${todo.id}" class="todo-item ${todo.isCompleted ? 'completed' : ''}">
             <input type="checkbox" class="todo-checkbox" ${todo.isCompleted ? 'checked' : ''}>
             <span class="todo-text">${todo.todoText}</span>
             <button class="delete-btn">×</button>
                </li>`
    }
    todoListUl.innerHTML = string;
    const todoCheckboxes = document.querySelectorAll(".todo-checkbox")
    todoCheckboxes.forEach((element) => {
        element.addEventListener("click", (e) => {
            if (e.target.checked) {
                element.parentNode.classList.add("completed")
                console.log(element.parentNode.id)
                // grab to todo from array and update it into isCompleted as true
                todos = todos.map(todo => {
                    if (todo.id == element.parentNode.id) {
                        return { ...todo, isCompleted: true }
                    }
                    else {
                        return todo
                    }
                })
                remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length;
                localStorage.setItem("todos", JSON.stringify(todos))
            }
            else {
                element.parentNode.classList.remove("completed")
                // grab to todo from array and update it into isCompleted as false
                todos = todos.map(todo => {
                    if (todo.id == element.parentNode.id) {
                        return { ...todo, isCompleted: false }
                    }
                    else {

                        return todo
                    }
                })
                remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length;
                localStorage.setItem("todos", JSON.stringify(todos))
            }
        })
    })
    //    handle clear Completed button click
    clearCompletedBtn.addEventListener("click", () => {
        todos = todos.filter((todo) => todo.isCompleted == false)
        populateTodos()
        localStorage.setItem("todos", JSON.stringify(todos))
    })

    // handle delete button
    let deleteBtns = document.querySelectorAll(".delete-btn")
    console.log(deleteBtns)
    deleteBtns.forEach((element) => {
        element.addEventListener("click", (e) => {

            Swal.fire({
                title: "Delete Task?",
                text: "You won't be able to recover this task!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#e82914",
                cancelButtonColor: "#3498db",
                confirmButtonText: "🗑 Yes, Delete",
                cancelButtonText: "Cancel"
            }).then((result) => {

                if (result.isConfirmed) {

                    todos = todos.filter((todo) => {
                        return todo.id !== e.target.parentNode.id;
                    });

                    remaining.innerHTML = todos.filter((item) => {
                        return item.isCompleted != true;
                    }).length;

                    localStorage.setItem("todos", JSON.stringify(todos));
                    populateTodos();

                    Swal.fire({
                        icon: "success",
                        title: "Deleted!",
                        text: "Your task has been deleted successfully.",
                        timer: 1500,
                        showConfirmButton: false
                    });

                }

            });

        });
    })

}
addTodoBtn.addEventListener("click", () => {
    todoText = inputTag.value;
    //  <4 length allowed 
    if (todoText.trim().length < 4) {
        Swal.fire({
            icon: "warning",
            title: "Task Too Short",
            text: "Please enter at least 4 characters.",
            confirmButtonColor: "#ff5525"
        });
        return;
    }
    inputTag.value = ""
    let todo = {
        id: "todo-" + Date.now(),
        todoText: todoText,
        isCompleted: false
    }
    todos.push(todo)
    remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length;
    localStorage.setItem("todos", JSON.stringify(todos))

    populateTodos()
})

const filterButtons = document.querySelectorAll(".filter-btn");
filterButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        currentFilter = e.target.getAttribute("data-filter");
        localStorage.setItem("savedFilter",currentFilter);
        filterButtons.forEach(btn => btn.classList.remove("active"));
        e.target.classList.add("active");
        populateTodos();
    })
})
populateTodos();
const initialActiveButton = document.querySelector(`[data-filter = "${currentFilter}"]`);
if (initialActiveButton) {
    document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
    initialActiveButton.classList.add("active");
}
