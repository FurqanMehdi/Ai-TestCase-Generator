async function extractForms(page) {

    return await page.locator("input").evaluateAll(elements =>
        elements.map(e => ({
            type: e.type,
            placeholder: e.placeholder,
            required: e.required
        }))
    );

}

module.exports = extractForms;