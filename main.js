const userInput = document.getElementById("user_input");
const listItems = document.getElementById("list_todos");
const addTodoBtn = document.getElementById("btn");
const errorMessage = document.getElementById("errorMessage");

addTodoBtn.addEventListener("click", () => {
  let input = userInput.value;

  if (input.trim() === "") {
    errorMessage.textContent = "your todo text  cannot be empty 😡!! ";
    return;
  }
  errorMessage.textContent = "";
  

  const li = document.createElement("li");
  const todoItems = `
        <div class="todo-text">${userInput.value}</div>
        <div>
            <img class="edit todo-controls" src="pink pencil .png"/>
            <img class="delete todo-controls" src="delete 3.png"/>
        </div>
    `;
  li.innerHTML = todoItems;
  listItems.appendChild(li);
  userInput.value = "";


  const todoText = li.querySelector(".todo-text");
  const editBtn = li.querySelector(".edit");
  const deleteBtn = li.querySelector(".delete");

 
  todoText.addEventListener("click", () => {
    todoText.classList.toggle("done");
  });

  deleteBtn.addEventListener("click", () => {
    li.remove();
  });


  editBtn.addEventListener("click", () => {
    let updated = prompt("Edit your task:", todoText.textContent);
    if (updated && updated.trim() !== "") {
      todoText.textContent = updated;
    }
  });
});
