//Important to use "useEffect as well, it allows you to load api on page start"
import { useState, useEffect } from "react";
import GameCard from "./GameCard";
import "./Games.css";
//sets api, kinda most important thing here
const API_URL = "https://zelda.fanapis.com/api/games";
const Games=()=>{
    //Taken from Example, sets useState to be an empty array
    const[games,setGames]=useState([]);
    //State for search and results. Taken from the example
    const [searchTerm, setSearchTerm] = useState("");
    const [foundGames, setFoundGames] = useState([]);
    const [message, setMessage] = useState("");
    //hey look, useEffect is back
    useEffect(() => {
        fetchGames();
    }, []);
    //grabs 20 on page load and if it cant itll let you know
   const fetchGames = async () => {
  try {
    const response = await fetch(API_URL); //goes to reach api
    const data = await response.json(); //gets info back from api
    console.log(data);
    setGames(data.data);
  } catch (error) {
    console.log("Error:", error); //error if it cant reach api
  }
};
//Normal game search
const searchGames = async () => {
    const term = searchTerm.trim(); //term is whatever you typed in, not lower case cause that doesnt work, couldnt get it to work
  if (term === "") { //if you type nothing but decide to search like a ninkempoop then you get a message
    setFoundGames([]);
    setMessage("Search your favorite Zelda game!");
    return;
  }
  try {
    const response = await fetch(
      `${API_URL}?name=${encodeURIComponent(term)}` //reach out to api and in the name section look for the element searched up
    );
    const data = await response.json();
    const matches = data.data; //basic api stuff from before
    setFoundGames(matches);
    if (matches.length === 0) {
      setMessage(`No game found with "${searchTerm}" in its name`); //If nothing you typed can be matched to any title, you get a message
    } else {
      setMessage("");
    }
  } catch (error) { //if search doesnt work, and trust me it didnt for a while, throw an error
    console.log("Error:", error);
    setFoundGames([]);
    setMessage("Something went wrong!");
  }
};
const searchHoTGames = async () => { //the special search button thing we need. Looks up each game with my favorite link, kinda. Was only a statue in WW and a costume in BotW
  const terms = ["Ocarina", "Majora","Wind", "Twilight", "Wild"]; //array of games
  try {
    const responses = await Promise.all( //had to look this up. Basically looks through an array of stuff that needs to be done and tries to give one answer for each
      terms.map(term =>
        fetch(`${API_URL}?name=${encodeURIComponent(term)}`)// one answer for looking up all at once
      )
    );
    const results = await Promise.all(
      responses.map(response => response.json())// one answer for getting info on all at once
    );
    const matches = results.flatMap(data => data.data); //to my basic knowledge, takes an array or multiple, and flattens it into on thing. One variable. Could be wrong, got this from just googling when it wasnt working
    setFoundGames(matches);
  } catch (error) {
    console.log("Error:", error); //usual error code
    setFoundGames([]);
    setMessage("Something went wrong!");
  }
};
    return( //now its what you will actually be seeing
        <div className="games-container">
            <h1>Zelda Game Info</h1>
            <button onClick={searchHoTGames}>Search Hero of Time Games</button> {/*sets button that works on the hero of time function*/}
            <div className="search">
                <input 
                type="text" /*set up for search box*/
                placeholder="Search Game by Name"
                value={searchTerm} 
                onChange={(e) => setSearchTerm(e.target.value)}/>
                <button onClick={searchGames}>Search</button> {/*Button that tells website to run name search function*/}
            </div>
            {message && <p className="message">{message}</p>}{/*shows post a search*/}
            {foundGames.length>0 && (
                <div>
                    <h2>Game Info</h2>
                    <div className="game-list">
                        {foundGames.map((game)=>(
                            <GameCard key={game.id} game={game}/>
                        ))}
                </div>
            </div>
        )} {/*show starting all 20*/}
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