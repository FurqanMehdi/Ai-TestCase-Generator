async function extractDropdowns(page) {

    return await page.locator("select").evaluateAll(elements =>
        elements.map(e => ({
            options: [...e.options].map(o => o.text)
        }))
    );

}

module.exports = extractDropdowns;