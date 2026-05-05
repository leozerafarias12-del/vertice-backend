import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();

app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/gerar", async (req, res) => {
  try {
    const { prompt } = req.body;

    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      input: prompt
    });

    res.json({ resposta: response.output_text });

  } catch (e) {
    res.json({ resposta: "Erro ao gerar resposta" });
  }
});

app.listen(3000, () => console.log("Servidor rodando"));
