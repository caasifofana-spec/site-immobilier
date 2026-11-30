const maisons = [
  { titre: "Villa 4 chambres", ville: "Abidjan", prix: 45000000 },
  { titre: "Maison 3 chambres", ville: "Bouaké", prix: 18000000 },
  { titre: "Studio moderne", ville: "Korhogo", prix: 8000000 },
  { titre: "Duplex avec jardin", ville: "Yamoussoukro", prix: 30000000 }
];

const boite = document.getElementById("liste-maisons");
const champ = document.getElementById("recherche");

function afficher(liste) {
  boite.innerHTML = "";
  for (const maison of liste) {
    boite.innerHTML += "<div class='maison'><h2>" + maison.titre + "</h2><p>Ville : " + maison.ville + "</p><p>Prix : " + maison.prix + " FCFA</p></div>";
  }
}

champ.addEventListener("input", function () {
  const texte = champ.value.toLowerCase();
  const resultat = maisons.filter(function (maison) {
    return maison.ville.toLowerCase().includes(texte);
  });
  afficher(resultat);
});

afficher(maisons);