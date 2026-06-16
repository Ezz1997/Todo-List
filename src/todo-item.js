class TodoItem {
    constructor(title, description, dueDate, priority) {
        this.itemTitle = title;
        this.itemDescription = description;
        this.itemDueDate = dueDate;
        this.itemPriority = priority;
    }

    get title() {
        return this.itemTitle;
    }

    set title(itemTitle) {
        this.itemTitle = itemTitle;
    }

    get description() {
        return this.itemDescription;
    }

    set description(description) {
        this.itemDescription = description;
    }

    get dueDate() {
        return this.itemDueDate;
    }

    set dueDate(dueDate) {
        this.itemDueDate = dueDate;
    }

    get priority() {
        return this.itemPriority;
    }

    set priority(priority) {
        this.itemPriority = priority;
    }
}

export { TodoItem };