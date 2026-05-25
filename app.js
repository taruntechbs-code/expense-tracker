const form = document.querySelector("#expense-form");
const nameInput = document.querySelector("#expense-name");
const amountInput = document.querySelector("#expense-amount");
const categoryInput = document.querySelector("#expense-category");
const expenseList = document.querySelector("#expense-list");
const expenseCount = document.querySelector("#expense-count");
const totalAmount = document.querySelector("#total-amount");
const clearAllButton = document.querySelector("#clear-all");

const STORAGE_KEY = "simple-expense-tracker-expenses";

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
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

function formatCurrency(value) {
  return `\u20B9${Number(value).toFixed(2)}`;
}

function categoryClassName(category) {
  return category.toLowerCase();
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
      card.className = `expense-card ${categoryClassName(expense.category)}`;
      card.dataset.id = expense.id;

      const title = document.createElement("h3");
      title.textContent = expense.name;

      const amount = document.createElement("span");
      amount.className = "amount";
      amount.textContent = formatCurrency(expense.amount);

      const category = document.createElement("span");
      category.className = "category";
      category.textContent = expense.category;

      const deleteButton = document.createElement("button");
      deleteButton.className = "delete-expense";
      deleteButton.type = "button";
      deleteButton.dataset.id = expense.id;
      deleteButton.setAttribute("aria-label", `Delete ${expense.name}`);
      deleteButton.textContent = "\uD83D\uDDD1\uFE0F";

      card.append(title, amount, category, deleteButton);
      expenseList.appendChild(card);
    });
  }

  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  totalAmount.textContent = formatCurrency(total);
  expenseCount.textContent = `${expenses.length} ${
    expenses.length === 1 ? "item" : "items"
  }`;
  clearAllButton.disabled = expenses.length === 0;
}

function removeExpense(id) {
  const card = expenseList.querySelector(`[data-id="${id}"]`);

  if (!card) {
    return;
  }

  card.classList.add("removing");

  window.setTimeout(() => {
    expenses = expenses.filter((expense) => expense.id !== id);
    saveExpenses();
    renderExpenses();
  }, 260);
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
  const deleteButton = event.target.closest(".delete-expense");

  if (!deleteButton) {
    return;
  }

  removeExpense(deleteButton.dataset.id);
});

clearAllButton.addEventListener("click", () => {
  const cards = expenseList.querySelectorAll(".expense-card");

  cards.forEach((card, index) => {
    window.setTimeout(() => {
      card.classList.add("removing");
    }, index * 45);
  });

  window.setTimeout(() => {
    expenses = [];
    saveExpenses();
    renderExpenses();
  }, Math.max(260, cards.length * 45 + 260));
});

renderExpenses();
