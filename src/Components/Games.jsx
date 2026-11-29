import { useState, useEffect } from "react";
import GameCard from "./GameCard";
import "./Games.css";

const API_URL = "https://zelda.fanapis.com/api/games";

const Games=()=>{
    const[games,setGames]=useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [foundGames, setFoundGames] = useState([]);
    const [message, setMessage] = useState("");
    useEffect(() => {
        fetchGames();
    }, []);
   const fetchGames = async () => {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    console.log(data);
    setGames(data.data);
  } catch (error) {
    console.log("Error:", error);
  }
};
const searchHoTGames = async () => {
  const terms = ["Ocarina", "Majora","Wind", "Twilight"];
  try {
    const responses = await Promise.all(
      terms.map(term =>
        fetch(`${API_URL}?name=${encodeURIComponent(term)}`)
      )
    );
    const results = await Promise.all(
      responses.map(response => response.json())
    );
    const matches = results.flatMap(data => data.data);
    setFoundGames(matches);
  } catch (error) {
    console.log("Error:", error);
    setFoundGames([]);
    setMessage("Something went wrong!");
  }
};
const searchGames = async () => {
    const term = searchTerm.trim();
  if (term === "") {
    setFoundGames([]);
    setMessage("Search your favorite Zelda game!");
    return;
  }
  try {
    const response = await fetch(
      `${API_URL}?name=${encodeURIComponent(term)}`
    );
    const data = await response.json();
    const matches = data.data;
    setFoundGames(matches);
    if (matches.length === 0) {
      setMessage(`No game found with "${searchTerm}" in its name`);
    } else {
      setMessage("");
    }
  } catch (error) {
    console.log("Error:", error);
    setFoundGames([]);
    setMessage("Something went wrong!");
  }
};
    return(
        <div className="games-container">
            <h1>Zelda Game Info</h1>
            <button onClick={searchHoTGames}>Search Hero of Time Games</button>
            <div className="search">
                <input 
                type="text"
                placeholder="Search Game by Name"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}/>
                <button onClick={searchGames}>Search</button>
            </div>
            {message && <p className="message">{message}</p>}
            {foundGames.length>0 && (
                <div>
                    <h2>Game Info</h2>
                    <div className="game-list">
                        {foundGames.map((game)=>(
                            <GameCard key={game.id} game={game}/>
                        ))}
                </div>
            </div>
        )}
            {games.length>0 && (
                    <div>
                        <h2>Game Info</h2>
                        <div className="game-list">
                            {games.map((game)=>(
                                <GameCard key={game.id} game={game} />
                            ))}
                    </div>
                </div>
            )}
        </div>
    );
};
export default Games;