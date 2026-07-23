const express = require("express");
const cors = require("cors");
const WebSocket = require("ws");

const { generateCode } = require("./langchain");
const prompt = require("./prompt");

const app = express();

app.use(cors());

app.get("/", (req, res) => {
  res.send("AuraGen Backend Running 🚀");
});

const server = app.listen(5000, () => {
  console.log("🚀 Backend running at http://localhost:5000");
});

const wss = new WebSocket.Server({ server });

wss.on("connection", (ws) => {
  console.log("✅ Frontend Connected");

  ws.on("message", async (message) => {
    try {
      console.log("\n==============================");
      console.log("📩 Raw Message:");
      console.log(message.toString());

      const telemetry = JSON.parse(message.toString());

      console.log("\n📊 Telemetry Object:");
      console.log(telemetry);

      const finalPrompt = `
${prompt}

Telemetry:
${JSON.stringify(telemetry, null, 2)}
`;

      console.log("\n==============================");
      console.log("📤 Prompt Sent To Ollama");
      console.log("==============================");
      console.log(finalPrompt);

      const aiMessage = await generateCode(finalPrompt);

      console.log("\n==============================");
      console.log("🤖 AI Response");
      console.log("==============================");
      console.log(aiMessage);
      console.log("==============================\n");

      ws.send(
        JSON.stringify({
          type: "ai-response",
          message: aiMessage,
        })
      );
    } catch (err) {
      console.error("\n==============================");
      console.error("❌ Backend Error");
      console.error("==============================");
      console.error(err);

      ws.send(
        JSON.stringify({
          type: "error",
          message: err.message,
        })
      );
    }
  });

  ws.on("close", () => {
    console.log("❌ Frontend Disconnected");
  });
});