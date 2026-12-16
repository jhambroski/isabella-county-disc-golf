/*
  JavaScript: external enhancement for event filtering and form feedback.
  It updates visible text, pressed attributes, and CSS classes without removing navigation.
*/
function handleFilterClick(event) {
  const selectedFilter = event.currentTarget.dataset.filter;
  const filterButtons = document.querySelectorAll(".filter-button");
  const eventCards = document.querySelectorAll(".event-card");

  filterButtons.forEach(function (button) {
    button.classList.remove("active");
    button.setAttribute("aria-pressed", "false");
  });
  event.currentTarget.classList.add("active");
  event.currentTarget.setAttribute("aria-pressed", "true");

  eventCards.forEach(function (card) {
    const matches = selectedFilter === "all" || card.dataset.category === selectedFilter;
    card.hidden = !matches;
  });
}

function handleEventFormSubmit(event) {
  event.preventDefault();
  const eventForm = event.currentTarget;
  const status = document.querySelector("#form-status");
  const checkedTypes = Array.from(eventForm.querySelectorAll("input[name='type']:checked"))
    .map(function (input) { return input.value; });

  status.textContent = checkedTypes.length
    ? "Preferences saved for: " + checkedTypes.join(", ") + "."
    : "Please select at least one event type.";
  status.classList.toggle("success", checkedTypes.length > 0);
}

function handleFavoriteFormSubmit(event) {
  event.preventDefault();
  const favoriteForm = event.currentTarget;
  const disc = favoriteForm.querySelector("#favorite-disc").value.trim();
  const course = favoriteForm.querySelector("#favorite-course").value;
  const hole = favoriteForm.querySelector("#favorite-hole").value.trim();
  const summary = document.querySelector("#favorite-summary");

  summary.textContent = "Your pick: " + disc + " at " + course + (hole ? ", hole " + hole : "") + ".";
}

function initializePage() {
  document.querySelectorAll(".filter-button").forEach(function (button) {
    button.addEventListener("click", handleFilterClick);
  });

  const eventForm = document.querySelector("#event-form");
  if (eventForm) {
    eventForm.addEventListener("submit", handleEventFormSubmit);
  }

  const favoriteForm = document.querySelector("#favorite-form");
  if (favoriteForm) {
    favoriteForm.addEventListener("submit", handleFavoriteFormSubmit);
  }
}

document.addEventListener("DOMContentLoaded", initializePage);
