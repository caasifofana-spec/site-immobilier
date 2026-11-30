const maisons = [
  { titre: "Villa 4 chambres", ville: "Abidjan", prix: 45000000 },
  { titre: "Maison 3 chambres", ville: "Bouaké", prix: 18000000 },
  { titre: "Studio moderne", ville: "Korhogo", prix: 8000000 },
  { titre: "Duplex avec jardin", ville: "Yamoussoukro", prix: 30000000 }
];

const boite = document.getElementById("liste-maisons");
const champVille = document.getElementById("recherche");
const champPrix = document.getElementById("prix-max");

function afficher(liste) {
  boite.innerHTML = "";
  for (const maison of liste) {
    boite.innerHTML += "<div class='maison'><h2>" + maison.titre + "</h2><p>Ville : " + maison.ville + "</p><p>Prix : " + maison.prix + " FCFA</p></div>";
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