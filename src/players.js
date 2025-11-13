// ✅ Définition du tableau contenant les informations des joueurs
// Chaque joueur est représenté par un objet avec plusieurs attributs
const Player = [
  {
    name: "Kylian Mbappé", // Nom du joueur
    team: "Real Madrid",    // Équipe actuelle
    nationality: "Française", // Nationalité
    jerseyNumber: 7,        // Numéro de maillot
    age: 25,                // Âge
    image: "https://img.uefa.com/imgml/TP/players/1/2026/cutoff/250076574.webp", // URL de l'image
  },
  {
    name: "Lionel Messi",
    team: "Inter Miami",
    nationality: "Argentine",
    jerseyNumber: 10,
    age: 38,
    image: "https://www.pngall.com/wp-content/uploads/17/Lionel-Messi-Inter-Miami-CF-Game-Moment-PNG.png",
  },
  {
    name: "Cristiano Ronaldo",
    team: "Al Nassr",
    nationality: "Portugaise",
    jerseyNumber: 7,
    age: 40,
    image: "https://sportrenders.com/wp-content/uploads/2024/09/Cristiano-Ronaldo-PNG-Al-Nassr-Football-Render-4.png",
  },
  {
    name: "Erling Haaland",
    team: "Manchester City",
    nationality: "Norvégienne",
    jerseyNumber: 9,
    age: 25,
    image: "https://www.mancity.com/meta/media/d4boprad/erling-haaland-elec-blue.png?width=600",
  },
];

// ✅ Exportation du tableau pour pouvoir l'importer dans d'autres composants
export default Player;