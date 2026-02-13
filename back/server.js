require("dotenv").config();

console.log("API KEY:", process.env.RIOT_API_KEY);

const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/lol/rank/:summonerId", async (req, res) => {
  const { summonerId } = req.params;

  try {
    const response = await axios.get(
      `https://br1.api.riotgames.com/lol/league/v4/entries/by-summoner/${summonerId}`,
      {
        headers: {
          "X-Riot-Token": process.env.RIOT_API_KEY,
        },
      }
    );

    res.json(response.data);
  } catch (error) {
    console.log(error.response?.data);
    res.status(500).json({ error: "Erro ao buscar rank" });
  }
});

app.get("/", (req, res) => {
  res.json({ message: "Servidor funcionando 🚀" });
});

app.get("/summoner/:gameName/:tagLine", async (req, res) => {
  const { gameName, tagLine } = req.params;

  try {
    const response = await axios.get(
      `https://americas.api.riotgames.com/riot/account/v1/accounts/by-riot-id/${gameName}/${tagLine}`,
      {
        headers: {
          "X-Riot-Token": process.env.RIOT_API_KEY,
        },
      }
    );

    res.json(response.data);
  } catch (error) {
    console.log("STATUS:", error.response?.status);
    console.log("DATA:", error.response?.data);
    console.log("MESSAGE:", error.message);

    res.status(500).json({ error: "Erro ao buscar jogador" });
  }
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
