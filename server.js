const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { Configuration, OpenAIApi } = require("openai");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const configuration = new Configuration({
  apiKey: "YOUR_OPENAI_API_KEY"
});
const openai = new OpenAIApi(configuration);

app.post("/generate", async (req, res) => {
  const topic = req.body.topic;
  const prompt = `Generate a secure password inspired by the topic "${topic}". Include symbols, numbers, and at least one capital letter.`;

  try {
    const completion = await openai.createChatCompletion({
      model: "gpt-4",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 30
    });

    const password = completion.data.choices[0].message.content.trim();
    res.json({ password });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to generate password" });
  }
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
