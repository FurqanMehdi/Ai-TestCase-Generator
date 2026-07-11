const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const analyzePage = require("./analyzer");
const config = require("./config");

async function crawlWebsite() {

    // Create output folders if they don't exist
    fs.mkdirSync("output", { recursive: true });
    fs.mkdirSync("output/json", { recursive: true });
    fs.mkdirSync("output/markdown", { recursive: true });

    const browser = await chromium.launch({
        headless: config.browser.headless
    });

    const context = await browser.newContext({
        storageState: "./auth/auth.json"
    });

    const page = await context.newPage();

    const results = [];

    console.log("\n====================================");
    console.log(" Website Crawling Started");
    console.log("====================================");

    for (const url of config.pages) {

        console.log(`\nScanning: ${url}`);

        try {

            await page.goto(
                config.baseUrl + url,
                {
                    waitUntil: "networkidle",
                    timeout: 60000
                }
            );

            await page.waitForTimeout(2000);

            const pageData = await analyzePage(page);

            const pageName = url.split("/").pop();

            const filePath = path.join(
                "output",
                "json",
                `${pageName}.json`
            );

            fs.writeFileSync(
                filePath,
                JSON.stringify(pageData, null, 2),
                "utf8"
            );

            console.log(`✓ Saved JSON: ${pageName}.json`);

            results.push(pageData);

        } catch (error) {

            console.log(`✗ Failed: ${url}`);
            console.log(error.message);

        }

    }

    await browser.close();

    console.log("\n====================================");
    console.log(` Crawled ${results.length} Pages`);
    console.log("====================================");

    return results;

}

module.exports = crawlWebsite;