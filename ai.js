const axios = require("axios");
const config = require("./config");

async function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function generate(prompt, retries = 3) {

    for (let attempt = 1; attempt <= retries; attempt++) {

        try {

            console.log(`AI Request (Attempt ${attempt}/${retries})...`);

            const response = await axios.post(
                config.ollama.url,
                {
                    model: config.ollama.model,
                    prompt,
                    stream: config.ollama.stream,
                    options: {
                        temperature: config.ollama.temperature
                    }
                },
                {
                    timeout: 300000 // 5 minutes
                }
            );

            console.log("AI Response Received");

            return response.data.response;

        } catch (error) {

            console.log(`AI Error: ${error.message}`);

            if (attempt === retries) {
                throw error;
            }

            console.log("Retrying in 5 seconds...\n");

            await sleep(5000);

        }

    }

}

module.exports = generate;