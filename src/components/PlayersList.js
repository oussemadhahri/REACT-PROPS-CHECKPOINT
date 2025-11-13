// ✅ Importation de React
import React from "react";

// ✅ Importation du tableau de joueurs depuis players.js
import players from "../players";

// ✅ Importation du composant Player pour afficher chaque joueur
import Player from "./Player";

// ✅ Importation des composants React-Bootstrap pour la mise en page
import { Container, Row, Col } from "react-bootstrap";

// 💡 Composant qui affiche la liste de tous les joueurs
const PlayersList = () => {
  return (
    // 🔹 Container Bootstrap pour centrer et gérer les marges
    <Container className="mt-4">
      
      {/* 🔹 Row pour gérer la disposition des colonnes */}
      <Row className="justify-content-center">

        {/* 🔹 Traversal du tableau des joueurs avec map */}
        {players.map((player, index) => (
          // 🔹 Chaque joueur est placé dans une colonne responsive
          <Col key={index} xs={12} sm={6} md={4} lg={3}>
            
            {/* 
              🔹 Utilisation de l'opérateur de propagation ...player 
              pour passer toutes les propriétés du joueur comme props
            */}
            <Player {...player} />
          </Col>
        ))}

      </Row>
    </Container>
  );
};

// ✅ Export du composant pour pouvoir l'importer dans App.js
export default PlayersList;