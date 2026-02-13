import { useState } from "react";
import Login from "./components/Login.jsx";
import Dashboard from "./components/Dashboard.jsx";
import './App.css';

function App() {
  const [player, setPlayer] = useState(null);

  // Função chamada pelo Login.jsx ao submeter os dados
  const handleLogin = (gameName, tagLine) => {
    console.log("Login recebido:", gameName, tagLine);
    setPlayer({ gameName, tagLine });
  };

  return (
    <div className="App">
      {!player ? (
        // Tela de login
        <Login onLogin={handleLogin} />
      ) : (
        // Dashboard real, dentro de uma div para estilizar
        <div className="dashboard-container">
          <Dashboard player={player} />
        </div>
      )}
    </div>
  );
}

export default App;
