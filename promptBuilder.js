const fs = require("fs");
const path = require("path");

function loadPrompt(name) {
    const filePath = path.join(__dirname, "prompts", `${name}.txt`);

    if (!fs.existsSync(filePath)) {
        throw new Error(`Prompt file not found: ${filePath}`);
    }

    return fs.readFileSync(filePath, "utf8");
}

function buildPrompt(pageData, category) {

    const systemPrompt = loadPrompt("system");
    const categoryPrompt = loadPrompt(category);

    let summary = `
==================================================
APPLICATION SUMMARY
==================================================

Application : Tuition Highway CRM
Page Title  : ${pageData.title}
Page Name   : ${pageData.pageName}
URL         : ${pageData.url}

==================================================
DETECTED FEATURES
==================================================

Search            : ${pageData.features.hasSearch ? "Yes" : "No"}
Forms             : ${pageData.features.formCount}
Dropdowns         : ${pageData.features.dropdownCount}
Tables            : ${pageData.features.tableCount}
Pagination        : ${pageData.features.hasPagination ? "Yes" : "No"}
Tabs              : ${pageData.features.tabCount}
Cards             : ${pageData.features.cardCount}
Buttons           : ${pageData.features.buttonCount}
`;

    // Buttons
    if (pageData.buttons.length) {
        summary += "\nButtons:\n";
        pageData.buttons.forEach(btn => {
            summary += `- ${btn}\n`;
        });
    }

    // Search Fields
    if (pageData.searchFields.length) {
        summary += "\nSearch Fields:\n";
        pageData.searchFields.forEach(field => {
            summary += `- ${field}\n`;
        });
    }

    // Forms
    if (pageData.forms.length) {
        summary += "\nForm Fields:\n";

        pageData.forms.forEach(field => {
            summary += `- ${field.type}`;

            if (field.placeholder) {
                summary += ` (${field.placeholder})`;
            }

            if (field.required) {
                summary += " [Required]";
            }

            summary += "\n";
        });
    }

    // Dropdowns
    if (pageData.dropdowns.length) {
        summary += "\nDropdowns:\n";

        pageData.dropdowns.forEach((dropdown, index) => {
            summary += `- Dropdown ${index + 1} (${dropdown.optionCount} options)\n`;
        });
    }

    // Table Headers
    if (pageData.tableHeaders.length) {
        summary += "\nTable Headers:\n";

        pageData.tableHeaders.forEach(header => {
            summary += `- ${header}\n`;
        });
    }

    // Tabs
    if (pageData.tabs.length) {
        summary += "\nTabs:\n";

        pageData.tabs.forEach(tab => {
            summary += `- ${tab}\n`;
        });
    }

    // Dashboard Cards
    if (pageData.cards.length) {
        summary += "\nDashboard Cards:\n";

        pageData.cards.forEach(card => {
            summary += `- ${card}\n`;
        });
    }

    return `
${systemPrompt}

${categoryPrompt}

${summary}

==================================================
IMPORTANT INSTRUCTIONS
==================================================

1. Generate ONLY test cases related to the detected features.
2. Do NOT assume hidden functionality.
3. Do NOT use existing database records.
4. Do NOT create duplicate test cases.
5. Follow ISTQB best practices.
6. Generate reusable manual test cases.
7. Return ONLY Markdown tables.
`;
}

module.exports = buildPrompt;