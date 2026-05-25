const form = document.querySelector("#expense-form");
const nameInput = document.querySelector("#expense-name");
const amountInput = document.querySelector("#expense-amount");
const categoryInput = document.querySelector("#expense-category");
const expenseList = document.querySelector("#expense-list");
const expenseCount = document.querySelector("#expense-count");
const totalAmount = document.querySelector("#total-amount");
const clearExpensesButton = document.querySelector("#clear-expenses");

const STORAGE_KEY = "simple-expense-tracker-expenses";
const CATEGORY_CLASS_NAMES = {
  Food: "category-food",
  Travel: "category-travel",
  Shopping: "category-shopping",
  Other: "category-other",
};

let expenses = loadExpenses();

function loadExpenses() {
  const savedExpenses = localStorage.getItem(STORAGE_KEY);

  if (!savedExpenses) {
    return [];
  }

  try {
    return JSON.parse(savedExpenses);
  } catch {
    return [];
  }
}

function saveExpenses() {
  if (expenses.length === 0) {
    localStorage.removeItem(STORAGE_KEY);
    return;
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

function formatCurrency(value) {
  return `\u20B9${Number(value).toFixed(2)}`;
}

function getCategoryClassName(category) {
  return CATEGORY_CLASS_NAMES[category] || CATEGORY_CLASS_NAMES.Other;
}

function updateExpenseSummary() {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  totalAmount.textContent = formatCurrency(total);
  expenseCount.textContent = `${expenses.length} ${
    expenses.length === 1 ? "item" : "items"
  }`;
  clearExpensesButton.disabled = expenses.length === 0;
}

function renderExpenses() {
  expenseList.innerHTML = "";

  if (expenses.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty-state";
    emptyMessage.textContent = "No expenses added yet.";
    expenseList.appendChild(emptyMessage);
  } else {
    expenses.forEach((expense) => {
      const card = document.createElement("article");
      card.className = "expense-card";
      card.dataset.expenseId = expense.id;

      const title = document.createElement("h3");
      title.textContent = expense.name;

      const amount = document.createElement("span");
      amount.className = "amount";
      amount.textContent = formatCurrency(expense.amount);

      const category = document.createElement("span");
      category.className = `category ${getCategoryClassName(expense.category)}`;
      category.textContent = expense.category;

      const deleteButton = document.createElement("button");
      deleteButton.className = "delete-button";
      deleteButton.type = "button";
      deleteButton.dataset.expenseId = expense.id;
      deleteButton.setAttribute("aria-label", `Delete ${expense.name}`);
      deleteButton.textContent = "\u{1F5D1}\uFE0F";

      card.append(title, amount, category, deleteButton);
      expenseList.appendChild(card);
    });
  }

  updateExpenseSummary();
}

function removeExpenseById(expenseId) {
  expenses = expenses.filter((expense) => expense.id !== expenseId);
  saveExpenses();
  renderExpenses();
}

function fadeOutAndRemoveExpense(card, expenseId) {
  card.classList.add("is-removing");

  // Wait for the fade-out to finish before removing the card and syncing storage.
  card.addEventListener(
    "animationend",
    () => {
      removeExpenseById(expenseId);
    },
    { once: true }
  );
}

function clearAllExpenses() {
  expenses = [];
  saveExpenses();
  renderExpenses();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const amount = Number(amountInput.value);
  const category = categoryInput.value;

  if (!name || amount <= 0) {
    return;
  }

  expenses.push({
    id: crypto.randomUUID(),
    name,
    amount,
    category,
  });

  saveExpenses();
  renderExpenses();
  form.reset();
  nameInput.focus();
});

expenseList.addEventListener("click", (event) => {
  const deleteButton = event.target.closest(".delete-button");

  if (!deleteButton) {
    return;
  }

  const card = deleteButton.closest(".expense-card");
  const expenseId = deleteButton.dataset.expenseId;

  if (!card || !expenseId || card.classList.contains("is-removing")) {
    return;
  }

  // Disable the button so repeated clicks cannot queue duplicate removals.
  deleteButton.disabled = true;
  fadeOutAndRemoveExpense(card, expenseId);
});

clearExpensesButton.addEventListener("click", () => {
  clearAllExpenses();
});

renderExpenses();
