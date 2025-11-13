// ✅ Importation de React
import React from "react";

// ✅ Importation du composant Card de React-Bootstrap pour créer la carte du joueur
import { Card } from "react-bootstrap";

// ✅ Importation du style global pour appliquer les classes CSS (player-card, etc.)
import "../App.css"; 

// 💡 Composant Player qui affiche une carte pour un joueur
// Les props sont destructurées et ont des valeurs par défaut
const Player = ({
  name = "Unknown Player",        // Nom du joueur par défaut
  team = "Unknown Team",          // Équipe par défaut
  nationality = "Unknown",        // Nationalité par défaut
  jerseyNumber = 0,               // Numéro de maillot par défaut
  age = 0,                        // Âge par défaut
  image = "https://via.placeholder.com/150", // Image par défaut si aucune URL fournie
}) => {
  return (
    // 🔹 Carte principale du joueur
    <Card className="player-card">
      
      {/* 🔹 Conteneur pour l'image du joueur */}
      <div className="player-image-container">
        {/* Image du joueur avec alt pour l'accessibilité */}
        <Card.Img
          variant="top"
          src={image}
          alt={name}
          className="player-image"
        />
      </div>

      {/* 🔹 Corps de la carte contenant le nom et les informations du joueur */}
      <Card.Body className="text-center">
        {/* Nom du joueur */}
        <Card.Title className="player-name">{name}</Card.Title>

        {/* Informations du joueur */}
        <Card.Text className="player-info">
          <strong>Équipe :</strong> {team} <br />
          <strong>Nationalité :</strong> {nationality} <br />
          <strong>Numéro :</strong> {jerseyNumber} <br />
          <strong>Âge :</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

// ✅ Exportation du composant pour l'utiliser dans PlayersList.jsx
export default Player;