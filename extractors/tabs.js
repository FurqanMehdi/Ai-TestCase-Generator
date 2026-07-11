async function extractTabs(page) {

    return await page.locator('[role="tab"]').allTextContents();

}

module.exports = extractTabs;