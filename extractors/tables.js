async function extractTables(page) {

    const headers = await page.locator("table th").allTextContents();

    return {
        tableCount: await page.locator("table").count(),
        headers: headers.filter(h => h.trim() !== "")
    };

}

module.exports = extractTables;