function addTodo() {
    let input = document.getElementById("todoInput");
    let todoText = input.value;

    if (todoText === "") return;

    let li = document.createElement("li");
    li.innerText = todoText;

    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";

    delBtn.onclick = function () {
        li.remove();
    };

    li.appendChild(delBtn);
    document.getElementById("todoList").appendChild(li);

    input.value = "";
}
