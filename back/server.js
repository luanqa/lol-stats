require("dotenv").config();

const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());
app.use(express.json());

const RIOT_API_KEY = process.env.RIOT_API_KEY;


// Teste de servidor
app.get("/", (req, res) => {
  res.json({ message: "Servidor funcionando 🚀" });
});

/**
 * Buscar jogador pelo Riot ID (gameName + tagLine)
 * 1 - Busca account (pega puuid)
 * 2 - Busca summoner pelo puuid
 */
app.get("/summoner/:gameName/:tagLine", async (req, res) => {
  const { gameName, tagLine } = req.params;

  try {
    // 1️⃣ Buscar account (pega puuid)
    const accountResponse = await axios.get(
      `https://americas.api.riotgames.com/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(gameName)}/${encodeURIComponent(tagLine)}`,
      {
        headers: { "X-Riot-Token": process.env.RIOT_API_KEY },
      }
    );

    const puuid = accountResponse.data.puuid;
    console.log("Account response:", accountResponse.data);
    

    // 2️⃣ Buscar summoner completo pelo puuid
    const summonerResponse = await axios.get(
      `https://br1.api.riotgames.com/lol/summoner/v4/summoners/by-puuid/${puuid}`,
      {
        headers: { "X-Riot-Token": process.env.RIOT_API_KEY },
      }
    );

    console.log("Summoner response:", summonerResponse.data);

    res.json({
              ...summonerResponse.data,
              gameName: accountResponse.data.gameName,
              tagLine: accountResponse.data.tagLine
            });

    //res.json(summonerResponse.data, summonerResponse.data, gameName: accountResponse.data.gameName,tagLine: accountResponse.data.tagLine);

  } catch (error) {
    console.log("ERRO:", error.response?.data || error.message);
    res.status(error.response?.status || 500).json({
      error: "Erro ao buscar jogador",
    });
  }
});


/**
 * Buscar rank pelo summonerId
 */
app.get("/lol/rank/:puuid", async (req, res) => {
  const { puuid } = req.params;

  try {
    const response = await axios.get(
      `https://br1.api.riotgames.com/lol/league/v4/entries/by-puuid/${puuid}`,
      {
        headers: { "X-Riot-Token": process.env.RIOT_API_KEY },
      }
    );

    res.json(response.data);
  } catch (error) {
    console.log("Erro ao buscar rank:");
    console.log(error.response?.data || error.message);

    res.status(error.response?.status || 500).json({
      error: "Erro ao buscar rank",
    });
  }
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
