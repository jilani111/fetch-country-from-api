import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Counties from "./Component/Countries/Countries";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <h2>Country fetch from rest country api</h2>
        <Counties></Counties>
      </div>
    </>
  );
}

export default App;
