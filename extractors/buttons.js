async function extractButtons(page) {
    const buttons = await page.locator("button").evaluateAll(elements =>
        elements
            .map(e => ({
                text: e.innerText.trim(),
                disabled: e.disabled
            }))
            .filter(b => b.text !== "")
            .filter(b => !/^\d+$/.test(b.text))
    );

    return [...new Map(buttons.map(b => [b.text, b])).values()];
}

module.exports = extractButtons;