// Exemple simple : recherche simulée
document.getElementById("search-btn").addEventListener("click", function() {
  const query = document.querySelector(".search-box input").value;
  if (query) {
    alert("Vous avez recherché : " + query);
  } else {
    alert("Veuillez entrer un mot clé.");
  }
});
lucid.createIcons(); // Initialiser les icônes Lucide