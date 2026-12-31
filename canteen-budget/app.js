const BUDGET_LIMIT = 100;

const checkboxes = Array.from(document.querySelectorAll(".snack-input"));
const clearAllBtn = document.getElementById("clearAllBtn");
const totalAmount = document.getElementById("totalAmount");
const budgetStatus = document.getElementById("budgetStatus");

function updateBudget() {
  const total = checkboxes.reduce((sum, checkbox) => {
    if (!checkbox.checked) {
      return sum;
    }
    return sum + Number(checkbox.dataset.price || 0);
  }, 0);

  totalAmount.textContent = `₹${total}`;
  budgetStatus.classList.remove("status-ok", "status-exact", "status-over");

  if (total < BUDGET_LIMIT) {
    const remaining = BUDGET_LIMIT - total;
    budgetStatus.textContent = `₹${remaining} left`;
    budgetStatus.classList.add("status-ok");
  } else if (total === BUDGET_LIMIT) {
    budgetStatus.textContent = "Budget reached";
    budgetStatus.classList.add("status-exact");
  } else {
    const overBy = total - BUDGET_LIMIT;
    budgetStatus.textContent = `₹${overBy} over budget`;
    budgetStatus.classList.add("status-over");
  }
}

checkboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", updateBudget);
});

clearAllBtn.addEventListener("click", () => {
  checkboxes.forEach((checkbox) => {
    checkbox.checked = false;
  });
  updateBudget();
});

updateBudget();