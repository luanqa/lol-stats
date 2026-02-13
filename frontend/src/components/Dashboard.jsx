import { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";

export default function Dashboard({ player }) {
  const [summoner, setSummoner] = useState(null);
  const [rank, setRank] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      if (!player?.gameName || !player?.tagLine) return;

      try {
        setLoading(true);

        // 1️⃣ Buscar dados do summoner pelo Riot ID
        const summonerResponse = await axios.get(
          `http://localhost:5000/summoner/${player.gameName}/${player.tagLine}`
        );

        setSummoner(summonerResponse.data);

        // 2️⃣ Buscar rank
        const rankResponse = await axios.get(
          `http://localhost:5000/lol/rank/${summonerResponse.data.id}`
        );

        setRank(rankResponse.data);

        setLoading(false);
      } catch (error) {
        console.error("Erro ao buscar dados:", error);
        setLoading(false);
      }
    }

    fetchData();
  }, [player]);

  if (loading) return <p className="loading">Carregando dados...</p>;
  if (!summoner) return <p className="loading">Summoner não encontrado</p>;

  return (
    <div className="dashboard">
      <div className="profile-card">
        <img
          src={`https://ddragon.leagueoflegends.com/cdn/14.3.1/img/profileicon/${summoner.profileIconId}.png`}
          alt="Profile Icon"
          className="profile-icon"
        />
        <h1>{summoner.name}</h1>
        <p>Nível: {summoner.summonerLevel}</p>
      </div>

      <div className="rank-cards">
        {rank && rank.length > 0 ? (
          rank.map((r) => (
            <div key={r.queueType} className="rank-card">
              <h2>{r.queueType.replace("_", " ")}</h2>
              <p>
                {r.tier} {r.rank} - {r.leaguePoints} LP
              </p>
            </div>
          ))
        ) : (
          <p>Sem rank disponível</p>
        )}
      </div>
    </div>
  );
}
