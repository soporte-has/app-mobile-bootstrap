document.addEventListener("DOMContentLoaded", () => {
  const switchInput = document.getElementById("modeSwitch");

  switchInput.addEventListener("change", () => {
    if (switchInput.checked) {
      document.body.classList.add("app-mobile");
    } else {
      document.body.classList.remove("app-mobile");
    }
  });
});
