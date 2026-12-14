const profileForm = document.querySelector("#profile-form");
profileForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const user = JSON.parse(localStorage.getItem("uphareUser") || "null");
  if (!user) {
    alert("Antes de mapear suas habilidades, crie seu perfil.");
    window.location.href = "cadastro.html";
    return;
  }
  const formData = new FormData(profileForm);
  const mapping = {};
  ["interests", "skills", "experience", "knowledge", "goals"].forEach((field) => {
    mapping[field] = String(formData.get(field)).trim();
  });
  localStorage.setItem("uphareMapping", JSON.stringify(mapping));
  window.location.href = "portfolio.html";
});