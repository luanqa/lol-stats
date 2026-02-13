import { useEffect, useState } from "react";
import axios from "axios";
import './Dashboard.css'; // CSS separado para estilização

export default function Dashboard({ player }) {
  const [summoner, setSummoner] = useState(null);
  const [rank, setRank] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);

        // Buscar puuid
        const summonerResponse = await axios.get(
          `http://localhost:5000/summoner/${player.gameName}/${player.tagLine}`
        );

        const puuid = summonerResponse.data.puuid;

        // Buscar dados do Summoner
        const summonerData = await axios.get(
          `http://localhost:5000/lol/summoner/${puuid}`
        );
        setSummoner(summonerData.data);

        // Buscar rank
        const rankData = await axios.get(
          `http://localhost:5000/lol/rank/${summonerData.data.id}`
        );
        setRank(rankData.data);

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
          src={`http://ddragon.leagueoflegends.com/cdn/13.16.1/img/profileicon/${summoner.profileIconId}.png`}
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
