// ✅ Importation des dépendances principales de React
import React from "react";

// ✅ Importation du composant qui affiche la liste de tous les joueurs
import PlayersList from "./components/PlayersList";

// ✅ Importation du style Bootstrap pour avoir un rendu visuel moderne
import "bootstrap/dist/css/bootstrap.min.css";

// ✅ Importation du fichier CSS personnalisé pour ton projet
import "./App.css";

// 💡 Composant principal de ton application React
function App() {
  return (
    <div className="App">
      {/* 🏷️ Titre principal centré avec marges haut/bas */}
      <h1 className="text-center mt-4 mb-4">FIFA Player Cards</h1>

      {/* 🧩 Affichage de la liste des joueurs */}
      <PlayersList />
    </div>
  );
}

// ✅ Exportation du composant App pour pouvoir l’utiliser dans index.js
export default App;