import React from "react";

{/*Takes in game from Games.jsx and that tells it what to sort through in here*/}
const GameCard = ({ game }) => {
  return (
    <div className="game-card">
      <h2>{game.name}</h2> 
      <p>
        <strong>Developer:</strong> {game.developer} {/*Supprisingly not all devs are nintendo*/}
      </p>
      <p>
        <strong>Publisher:</strong> {game.publisher} {/*Supprisingly not all publishers are nintendo*/}
      </p>
      <p>
        <strong>Release Date:</strong> {game.released_date}
      </p>
      <p className="game-description">
        {game.description || ""}
      </p>
    </div>
  );
};
export default GameCard;
{/*Export is very important for games.jsx. This is how it understands how to format the info cards*/}