const registrationForm = document.querySelector("#registration-form");
registrationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(registrationForm);
  const profile = {
    name: String(formData.get("name")).trim(),
    age: Number(formData.get("age")),
    location: String(formData.get("location")).trim(),
    status: String(formData.get("status"))
  };
  if (!profile.name || profile.age < 14 || profile.age > 24 || !profile.location || !profile.status) {
    alert("Confira os campos e informe uma idade entre 14 e 24 anos.");
    return;
  }
  localStorage.setItem("uphareUser", JSON.stringify(profile));
  window.location.href = "perfil.html";
});