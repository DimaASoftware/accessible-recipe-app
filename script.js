
const servings = document.getElementById("servings");
const ingredients = document.querySelector("main ul");

const status = document.createElement("p");
status.setAttribute("role", "status");
ingredients.after(status);

function updateIngredients() {
  const amount = Number(servings.value);

  if (!Number.isInteger(amount) || amount < 1 || amount > 12) {
    status.textContent = "Enter between 1 and 12 servings.";
    servings.setAttribute("aria-invalid", "true");
    return;
  }

  servings.removeAttribute("aria-invalid");

  ingredients.innerHTML = `
    <li>${amount * 100} g pasta</li>
    <li>${amount} garlic cloves</li>
    <li>${amount} tbsp olive oil</li>
    <li>${amount * 0.5} lemon</li>
  `;

  status.textContent =
    `Ingredients updated for ${amount} servings.`;
}

servings.addEventListener("input", updateIngredients);

updateIngredients();
