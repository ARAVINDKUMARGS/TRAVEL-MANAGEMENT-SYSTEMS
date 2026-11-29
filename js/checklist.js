
// ====================================
// VOYAGE LUXE - TRAVEL CHECKLIST
// ====================================

// Select HTML elements
const itemForm = document.getElementById("item-form");
const itemInput = document.getElementById("item-input");
const itemCategory = document.getElementById("item-category");
const checklistItems = document.getElementById("checklist-items");

const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");
const progressPercent = document.getElementById("progress-percent");

const clearCompletedBtn = document.getElementById("clear-completed");
const filterButtons = document.querySelectorAll(".filter");

// Load saved items from Local Storage
let items = [];

try {
    items = JSON.parse(localStorage.getItem("travelChecklist")) || [];
} catch (error) {
    items = [];
}

let currentFilter = "All";

// Save items
function saveItems() {
    localStorage.setItem("travelChecklist", JSON.stringify(items));
}

// Update progress
function updateProgress() {
    const total = items.length;
    const completed = items.filter(item => item.completed).length;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    progressBar.style.width = percentage + "%";
    progressText.textContent = `${completed} of ${total} items completed`;
    progressPercent.textContent = percentage + "%";
}

// Update active filter
function updateActiveFilter() {
    filterButtons.forEach(button => {
        const isActive = button.dataset.category === currentFilter;
        button.classList.toggle("active", isActive);
    });
}

// Display checklist
function renderItems() {
    checklistItems.innerHTML = "";

    const filteredItems = currentFilter === "All"
        ? items
        : items.filter(item =>
            (item.category || "Other").toLowerCase() === currentFilter.toLowerCase()
        );

    if (filteredItems.length === 0) {
        checklistItems.innerHTML =
            '<p class="empty-message">No items found. Add something to your checklist!</p>';
    }

    filteredItems.forEach(item => {
        const itemElement = document.createElement("div");

        itemElement.className = item.completed
            ? "check-item completed"
            : "check-item";

        const content = document.createElement("div");
        content.className = "item-content";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = item.completed;
        checkbox.setAttribute("aria-label", "Mark " + item.name + " as completed");

        checkbox.addEventListener("change", () => {
            toggleItem(item.id);
        });

        const details = document.createElement("div");

        const name = document.createElement("span");
        name.textContent = item.name;

        const category = document.createElement("small");
        category.className = "item-category";
        category.textContent = item.category || "Other";

        details.appendChild(name);
        details.appendChild(category);

        content.appendChild(checkbox);
        content.appendChild(details);

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-item";
        deleteButton.textContent = "✕";
        deleteButton.type = "button";
        deleteButton.setAttribute("aria-label", "Delete " + item.name);

        deleteButton.addEventListener("click", () => {
            deleteItem(item.id);
        });

        itemElement.appendChild(content);
        itemElement.appendChild(deleteButton);

        checklistItems.appendChild(itemElement);
    });

    updateProgress();
}

// Add new item
itemForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const itemName = itemInput.value.trim();
    const selectedCategory = itemCategory.value;

    if (itemName === "") {
        return;
    }

    const newItem = {
        id: Date.now(),
        name: itemName,
        category: selectedCategory,
        completed: false
    };

    items.push(newItem);

    saveItems();

    itemInput.value = "";

    currentFilter = "All";
    updateActiveFilter();
    renderItems();
});

// Complete or uncomplete item
function toggleItem(id) {
    items = items.map(item => {
        if (item.id === id) {
            return {
                ...item,
                completed: !item.completed
            };
        }

        return item;
    });

    saveItems();
    renderItems();
}

// Delete item
function deleteItem(id) {
    items = items.filter(item => item.id !== id);

    saveItems();
    renderItems();
}

// Filter items by category
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.category;

        updateActiveFilter();
        renderItems();
    });
});

// Clear completed items
clearCompletedBtn.addEventListener("click", () => {
    items = items.filter(item => !item.completed);

    saveItems();
    renderItems();
});

// Initial display
updateActiveFilter();
renderItems();

