import { useState } from "react";

export default function Login({ onLogin }) {
  const [gameName, setGameName] = useState("");
  const [tagLine, setTagLine] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(gameName, tagLine);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Game Name"
        value={gameName}
        onChange={(e) => setGameName(e.target.value)}
      />
      <input
        placeholder="Tag Line"
        value={tagLine}
        onChange={(e) => setTagLine(e.target.value)}
      />
      <button type="submit">Entrar</button>
    </form>
  );
}
