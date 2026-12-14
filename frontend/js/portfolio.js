const user = JSON.parse(localStorage.getItem("uphareUser") || "null");
const mapping = JSON.parse(localStorage.getItem("uphareMapping") || "null");
if (!user) {
  alert("Crie seu perfil para visualizar o Portfólio de Potencial.");
  window.location.href = "cadastro.html";
} else {
  document.querySelector("#profile-name").textContent = user.name;
  document.querySelector("#profile-location").textContent = `${user.location} • ${user.age} anos`;
}
const fields = {
  interests: "portfolio-interests",
  skills: "portfolio-skills",
  experience: "portfolio-experience",
  knowledge: "portfolio-knowledge",
  goals: "portfolio-goals"
};
if (mapping) {
  Object.entries(fields).forEach(([key, id]) => {
    document.getElementById(id).textContent = mapping[key] || "Não informado.";
  });
} else {
  Object.values(fields).forEach((id) => {
    document.getElementById(id).textContent = "Complete o mapeamento para preencher esta seção.";
  });
}
document.querySelector("#print-portfolio").addEventListener("click", () => window.print());