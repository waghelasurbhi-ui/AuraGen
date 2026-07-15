const { ChatOllama } = require("@langchain/ollama");
const { HumanMessage } = require("@langchain/core/messages");

const model = new ChatOllama({
  model: "llama3.2",
  temperature: 0.7,
});

async function generateCode(prompt) {
  try {
    const response = await model.invoke([
      new HumanMessage(prompt),
    ]);

    return response.content;
  } catch (error) {
    console.error("LangChain Error:", error.message);
    return "Error generating UI.";
  }
}

module.exports = { generateCode };