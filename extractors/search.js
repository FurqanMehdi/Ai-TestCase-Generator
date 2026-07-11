async function extractSearch(page) {

    return await page
        .locator('input[placeholder*="Search"]')
        .evaluateAll(elements =>
            elements.map(e => e.placeholder)
        );

}

module.exports = extractSearch;