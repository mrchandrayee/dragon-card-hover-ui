const cards = document.querySelectorAll(".card");

function toggleCard(card) {
  const willActivate = !card.classList.contains("is-active");
  cards.forEach(item => {
    item.classList.remove("is-active");
    item.setAttribute("aria-pressed", "false");
  });
  if (willActivate) {
    card.classList.add("is-active");
    card.setAttribute("aria-pressed", "true");
  }
}

cards.forEach(card => {
  card.setAttribute("aria-pressed", "false");
  card.addEventListener("click", () => toggleCard(card));
  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleCard(card);
    }
    if (event.key === "Escape") {
      card.classList.remove("is-active");
      card.setAttribute("aria-pressed", "false");
    }
  });
});

// Remove the tap-locked state when a pointer user moves away; CSS hover then takes over.
cards.forEach(card => {
  card.addEventListener("pointerleave", () => {
    if (window.matchMedia("(hover: hover)").matches) {
      card.classList.remove("is-active");
      card.setAttribute("aria-pressed", "false");
    }
  });
});
