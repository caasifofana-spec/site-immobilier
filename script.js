const maisons = [
  { titre: "Villa 4 chambres", ville: "Abidjan", prix: 45000000 },
  { titre: "Maison 3 chambres", ville: "Bouaké", prix: 18000000 },
  { titre: "Studio moderne", ville: "Korhogo", prix: 8000000 }
];

const boite = document.getElementById("liste-maisons");

for (const maison of maisons) {
  boite.innerHTML += "<div class='maison'><h2>" + maison.titre + "</h2><p>Ville : " + maison.ville + "</p><p>Prix : " + maison.prix + " FCFA</p></div>";
}