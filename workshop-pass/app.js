const nameInput = document.getElementById("studentName");
const workshopSelect = document.getElementById("workshopSelect");
const themeToggle = document.getElementById("themeToggle");
const resetBtn = document.getElementById("resetBtn");

const passCard = document.getElementById("passCard");
const passName = document.getElementById("passName");
const passWorkshop = document.getElementById("passWorkshop");

const DEFAULT_WORKSHOP = workshopSelect.value;
const DEFAULT_THEME = "light";

const passState = {
  name: "",
  workshop: DEFAULT_WORKSHOP,
  theme: DEFAULT_THEME,
};

function renderPass() {
  const cleanedName = passState.name.trim();
  passName.textContent = cleanedName || "Your name";
  passWorkshop.textContent = passState.workshop;
  passCard.dataset.theme = passState.theme;
}

nameInput.addEventListener("input", (event) => {
  passState.name = event.target.value;
  renderPass();
});

workshopSelect.addEventListener("change", (event) => {
  passState.workshop = event.target.value;
  renderPass();
});

themeToggle.addEventListener("click", () => {
  passState.theme = passState.theme === "light" ? "dark" : "light";
  renderPass();
});

resetBtn.addEventListener("click", () => {
  passState.name = "";
  passState.workshop = DEFAULT_WORKSHOP;
  passState.theme = DEFAULT_THEME;

  nameInput.value = "";
  workshopSelect.value = DEFAULT_WORKSHOP;
  renderPass();
});

renderPass();