async function extractCards(page) {

    return await page.locator("[role='button'],button").evaluateAll(elements =>
        elements
            .map(e => e.innerText.trim())
            .filter(t =>
                t.includes("Lead") ||
                t.includes("Call") ||
                t.includes("Lost") ||
                t.includes("Converted") ||
                t.includes("Review") ||
                t.includes("Track") ||
                t.includes("Duplicate")
            )
    );

}

module.exports = extractCards;