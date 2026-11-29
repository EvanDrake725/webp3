/*Imports the info from games.jsx and sends it to be displayed on the main site*/
import React from "react";
import Games from "./Components/Games.jsx";

function App() {
  return (
    <div>
      <Games />
      {/*New comment type again, jeez. Also very important to have the / after games. Screwed me over for a good sec.*/} 
    </div>
  );
}

export default App;
