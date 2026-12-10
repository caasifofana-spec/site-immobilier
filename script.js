let maisons = [
  { titre: "Villa 4 chambres", ville: "Abidjan", prix: 45000000 },
  { titre: "Maison 3 chambres", ville: "Bouaké", prix: 18000000 },
  { titre: "Studio moderne", ville: "Korhogo", prix: 8000000 },
  { titre: "Duplex avec jardin", ville: "Yamoussoukro", prix: 30000000 },
  { titre: "Duplex avec piscine", ville: "assinie", prix: 80000000 }
];
const sauvegarde = localStorage.getItem("maisons");
if (sauvegarde !== null) {
  maisons = JSON.parse(sauvegarde);
}
const boite = document.getElementById("liste-maisons");
const champVille = document.getElementById("recherche");
const champPrix = document.getElementById("prix-max");

function afficher(liste) {
  boite.innerHTML = "";
  for (const maison of liste) {
    const image = maison.photo ? "<img src='images/" + maison.photo + "' alt='" + maison.titre + "'>" : "";
    const position = maisons.indexOf(maison);
    boite.innerHTML += "<div class='maison'>" + image + "<h2>" + maison.titre + "</h2><p>Ville : " + maison.ville + "</p><p>" + (maison.description || "") + "</p><p>Prix : " + maison.prix.toLocaleString("fr-FR") + " FCFA</p><button class='supprimer' onclick='supprimer(" + position + ")'>Supprimer</button></div>";
  }
}

function filtrer() {
  const texte = champVille.value.toLowerCase();
  const prixMax = Number(champPrix.value);

  const resultat = maisons.filter(function (maison) {
    const bonneVille = maison.ville.toLowerCase().includes(texte);
    const bonPrix = prixMax === 0 || maison.prix <= prixMax;
    return bonneVille && bonPrix;
  });

  afficher(resultat);
}

champVille.addEventListener("input", filtrer);
champPrix.addEventListener("input", filtrer);

afficher(maisons);
const nouveauTitre = document.getElementById("nouveau-titre");
const nouvelleVille = document.getElementById("nouvelle-ville");
const nouveauPrix = document.getElementById("nouveau-prix");
const nouvelleDescription = document.getElementById("nouvelle-description");
const nouvellePhoto = document.getElementById("nouvelle-photo");
const boutonAjouter = document.getElementById("bouton-ajouter");

boutonAjouter.addEventListener("click", function () {
  const titre = nouveauTitre.value.trim();
  const ville = nouvelleVille.value.trim();
  const prix = Number(nouveauPrix.value);
  const description = nouvelleDescription.value.trim();
  const photo = nouvellePhoto.value.trim();

  if (titre === "" || ville === "" || prix <= 0) {
    alert("Remplis le titre, la ville et un prix valide.");
    return;
  }

  maisons.push({ titre: titre, ville: ville, prix: prix, description: description, photo: photo });
  localStorage.setItem("maisons", JSON.stringify(maisons));

  nouveauTitre.value = "";
  nouvelleVille.value = "";
  nouveauPrix.value = "";
  nouvelleDescription.value = "";
  nouvellePhoto.value = "";

  filtrer();
});
function supprimer(position) {
  if (!confirm("Supprimer cette maison ?")) {
    return;
  }
  maisons.splice(position, 1);
  localStorage.setItem("maisons", JSON.stringify(maisons));
  filtrer();
}