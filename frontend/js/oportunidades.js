const searchInput = document.querySelector("#search-opportunities");
const typeFilter = document.querySelector("#type-filter");
const cards = [...document.querySelectorAll(".opportunity-card")];
const emptyMessage = document.querySelector("#empty-message");
function filterCards() {
  const term = searchInput.value.trim().toLocaleLowerCase("pt-BR");
  const type = typeFilter.value;
  let visible = 0;
  cards.forEach((card) => {
    const matchesText = card.dataset.search.includes(term) || card.textContent.toLocaleLowerCase("pt-BR").includes(term);
    const matchesType = type === "todos" || card.dataset.type === type;
    const show = matchesText && matchesType;
    card.hidden = !show;
    if (show) visible++;
  });
  emptyMessage.hidden = visible !== 0;
}
searchInput.addEventListener("input", filterCards);
typeFilter.addEventListener("change", filterCards);
document.querySelectorAll('.opportunity-card a[href="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    alert("Este é um exemplo demonstrativo. Nenhuma vaga ou inscrição real está vinculada.");
  });
});