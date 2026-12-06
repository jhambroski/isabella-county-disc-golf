/*
  JavaScript: external enhancement for event filtering and form feedback.
  It updates visible text, pressed attributes, and CSS classes without removing navigation.
*/
document.addEventListener("DOMContentLoaded", function () {
  const filterButtons = document.querySelectorAll(".filter-button");
  const eventCards = document.querySelectorAll(".event-card");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const selectedFilter = button.dataset.filter;

      filterButtons.forEach(function (item) {
        item.classList.remove("active");
        item.setAttribute("aria-pressed", "false");
      });
      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");

      eventCards.forEach(function (card) {
        const matches = selectedFilter === "all" || card.dataset.category === selectedFilter;
        card.hidden = !matches;
      });
    });
  });

  const eventForm = document.querySelector("#event-form");
  if (eventForm) {
    eventForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const status = document.querySelector("#form-status");
      const checkedTypes = Array.from(eventForm.querySelectorAll("input[name='type']:checked"))
        .map(function (input) { return input.value; });
      status.textContent = checkedTypes.length
        ? "Preferences saved for: " + checkedTypes.join(", ") + "."
        : "Please select at least one event type.";
      status.classList.toggle("success", checkedTypes.length > 0);
    });
  }
});
