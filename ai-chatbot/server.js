const express = require("express");
const OpenAI = require("openai");
require("dotenv").config();

const app = express();
const PORT = 3000;

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

app.use(express.json());
app.use(express.static("public"));

app.post("/api/chat", async (req, res) => {
    try {
        const { message } = req.body;

        if (!message) {
            return res.status(400).json({
                error: "Message is required.",
            });
        }

        const response = await client.responses.create({
            model: "gpt-5-mini",
            input: message,
        });

        res.json({
            reply: response.output_text,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Something went wrong.",
        });
    }
});

app.listen(PORT, () => {
    console.log(`AI chatbot running at http://localhost:${PORT}`);
});