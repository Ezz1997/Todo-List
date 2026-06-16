function createTodoItemCard(todoItem) {
    let mainContainer = document.querySelector("main");
    let cardContainer = document.createElement("div");
    let title = document.createElement("h3");
    let description = document.createElement("p");
    let dueDate = document.createElement("p");
    let priority = document.createElement("p");

    mainContainer.classList.add("main");
    cardContainer.classList.add("todo-item-card");

    title.textContent = "Title: " + todoItem.title;
    description.textContent = "Description: " + todoItem.description;
    dueDate.textContent = "Duedate: " + todoItem.dueDate;
    priority.textContent = "Priority: " + todoItem.priority;

    cardContainer.appendChild(title);
    cardContainer.appendChild(description);
    cardContainer.appendChild(dueDate);
    cardContainer.appendChild(priority);

    mainContainer.appendChild(cardContainer);
}

export { createTodoItemCard }