const fs = require("fs");
const path = require("path");

const crawlWebsite = require("./crawler");
const buildPrompt = require("./promptBuilder");
const generateAI = require("./ai");

(async () => {

    console.clear();

    console.log("=======================================");
    console.log(" AI Test Case Generator");
    console.log("=======================================\n");

    fs.mkdirSync("output", { recursive: true });
    fs.mkdirSync("output/markdown", { recursive: true });

    const pages = await crawlWebsite();

    console.log(`\n${pages.length} Pages Found\n`);

    for (const page of pages) {

        console.log("---------------------------------------");
        console.log(`Generating Test Cases for ${page.pageName}`);
        console.log("---------------------------------------");

        try {

            // Build ONE prompt containing all categories
            const prompt = buildPrompt(page, "master");

            const response = await generateAI(prompt);

            const filename = `${page.pageName}.md`;

            fs.writeFileSync(
                path.join(
                    "output",
                    "markdown",
                    filename
                ),
                response,
                "utf8"
            );

            console.log(`Saved: ${filename}`);

        }

        catch (err) {

            console.log(`Failed: ${page.pageName}`);
            console.log(err.message);

        }

    }

    console.log("\n=======================================");
    console.log("Completed Successfully");
    console.log("=======================================\n");

})();