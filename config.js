module.exports = {
  baseUrl: "https://th-crm.thdev4-2.workers.dev",

  ollama: {
    url: "http://localhost:11434/api/generate",
    model: "qwen2.5:3b",
    temperature: 0.2,
    stream: false
  },

  pages: [
    "/crm/command-center",
    "/crm/leads",
    "/crm/demos"
  ],

  browser: {
    headless: false
  }
};