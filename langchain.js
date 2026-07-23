const { default: ollama } = require("ollama");

async function generateCode(prompt) {
  const response = await ollama.chat({
    model: "llama3.2",
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  return response.message.content;
}

module.exports = { generateCode };