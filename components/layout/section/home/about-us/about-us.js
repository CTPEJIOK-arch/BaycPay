document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    const rect = card.querySelector(".card__border rect");
    if (!rect) return;

    rect.addEventListener(
      "animationend",
      () => {
        card.classList.add("border-run-complete");
      },
      { once: true }
    );
  });
});
