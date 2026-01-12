const expenseInput = document.getElementById("expenseInput");
const addBtn = document.getElementById("addBtn");
const totalDisplay = document.getElementById("total");

let expenses = [];

// Step 1: Array method using reduce()
function calculateTotal(expenses) {
  return expenses.reduce((total, amount) => total + amount, 0);
}

// Step 2 & 3: DOM manipulation + Validation
addBtn.addEventListener("click", () => {
  const value = expenseInput.value;

  // Validation
  if (value === "" || isNaN(value)) {
    alert("Please enter a valid number");
    return;
  }

  const amount = Number(value);

  if (amount <= 0) {
    alert("Amount must be greater than zero");
    return;
  }

  // Add expense to array
  expenses.push(amount);

  // Update total expense
  totalDisplay.innerText = calculateTotal(expenses);

  // Clear input field
  expenseInput.value = "";
});
