document.querySelectorAll(".dot-svg").forEach((svg) => {
  svg.addEventListener("click", () => {
    const details = svg.closest("details");
    details.open = !details.open;
  });
});
