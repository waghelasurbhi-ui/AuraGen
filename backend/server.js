const express = require("express");
const cors = require("cors");
const WebSocket = require("ws");

const { generateCode } = require("./langchain");
const basePrompt = require("./prompt");

const app = express();

app.use(cors());

app.get("/", (req, res) => {
  res.send("AuraGen Backend Running 🚀");
});

const server = app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});

const wss = new WebSocket.Server({ server });

wss.on("connection", (ws) => {
  console.log("✅ Frontend Connected");

  ws.on("message", async (message) => {
    try {
      console.log("Received:", message.toString());

      const telemetry = JSON.parse(message);

      const finalPrompt = `
${basePrompt}

Telemetry Data:
${JSON.stringify(telemetry, null, 2)}
`;

      const aiResponse = await generateCode(finalPrompt);

      console.log("\n==============================");
      console.log("🤖 AI GENERATED UI");
      console.log("==============================\n");
      console.log(aiResponse);
      console.log("\n==============================\n");

      // AI response frontend ko bhi bhej do
      ws.send(
        JSON.stringify({
          type: "ai-response",
          data: aiResponse,
        })
      );
    } catch (error) {
      console.error("Server Error:", error.message);
    }
  });

  ws.on("close", () => {
    console.log("❌ Frontend Disconnected");
  });
});