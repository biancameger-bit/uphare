const menuButton = document.querySelector(".menu-toggle");
if (menuButton) {
  menuButton.addEventListener("click", () => {
    const nav = document.querySelector(".nav-links");
    const opened = nav.classList.toggle("menu-open");
    nav.style.display = opened ? "flex" : "";
    menuButton.setAttribute("aria-expanded", String(opened));
  });
}