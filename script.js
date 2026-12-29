const servings = document.getElementById("servings");
const ingredients = document.querySelector("main ul");

ingredients.removeAttribute("aria-live");
ingredients.removeAttribute("aria-atomic");

const status = document.createElement("p");
status.setAttribute("role", "status");
status.setAttribute("aria-live", "polite");
status.setAttribute("aria-atomic", "true");
ingredients.after(status);

let timer;

function updateIngredients() {
  clearTimeout(timer);

  const amount = Number(servings.value);

  if (!Number.isInteger(amount) || amount < 1 || amount > 12) {
    servings.setAttribute("aria-invalid", "true");
    status.textContent = "Enter between 1 and 12 servings.";
    return;
  }

  servings.removeAttribute("aria-invalid");

  ingredients.innerHTML = `
    <li>${amount * 100} g pasta</li>
    <li>${amount} garlic cloves</li>
    <li>${amount} tbsp olive oil</li>
    <li>${amount * 0.5} lemon(s)</li>
  `;

  timer = setTimeout(() => {
    status.textContent =
      `Ingredients updated for ${amount} servings:
      ${amount * 100} grams of pasta,
      ${amount} garlic cloves,
      ${amount} tablespoons of olive oil,
      ${amount * 0.5} lemon(s).`;
  }, 600);
}

servings.addEventListener("input", updateIngredients);
window.addEventListener("pageshow", updateIngredients);
updateIngredients();
