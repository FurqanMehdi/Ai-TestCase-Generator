async function extractPagination(page) {

    const pages = await page.locator("button").evaluateAll(elements =>
        elements
            .map(e => e.innerText.trim())
            .filter(t => /^\d+$/.test(t))
    );

    return {
        totalPages: pages.length,
        pages
    };

}

module.exports = extractPagination;