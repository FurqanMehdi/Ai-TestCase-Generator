const extractButtons = require("./extractors/buttons");
const extractCards = require("./extractors/cards");
const extractDropdowns = require("./extractors/dropdowns");
const extractForms = require("./extractors/forms");
const extractPagination = require("./extractors/pagination");
const extractSearch = require("./extractors/search");
const extractTables = require("./extractors/tables");
const extractTabs = require("./extractors/tabs");

async function analyzePage(page) {

    const title = await page.title();
    const url = page.url();

    // Extract page information
    const buttons = await extractButtons(page);
    const cards = await extractCards(page);
    const forms = await extractForms(page);
    const search = await extractSearch(page);
    const dropdowns = await extractDropdowns(page);
    const tables = await extractTables(page);
    const pagination = await extractPagination(page);
    const tabs = await extractTabs(page);

    // Clean button list
    const cleanButtons = [...new Set(
        buttons
            .map(b => b.text.trim())
            .filter(text => text !== "")
            .filter(text => !/^\d+$/.test(text))
    )];

    // Clean cards
    const cleanCards = [...new Set(
        cards
            .map(c => c.trim())
            .filter(c => c !== "")
    )];

    // Clean search placeholders
    const cleanSearch = [...new Set(
        search
            .map(s => s.trim())
            .filter(s => s !== "")
    )];

    // Clean table headers
    const cleanHeaders = [...new Set(
        tables.headers
            .map(h => h.trim())
            .filter(h => h !== "")
    )];

    // Clean tabs
    const cleanTabs = [...new Set(
        tabs
            .map(t => t.trim())
            .filter(t => t !== "")
    )];

    return {

        title,

        url,

        pageName: url.split("/").pop(),

        features: {

            hasSearch: cleanSearch.length > 0,

            hasTable: tables.tableCount > 0,

            hasPagination: pagination.totalPages > 0,

            hasTabs: cleanTabs.length > 0,

            hasCards: cleanCards.length > 0,

            hasForms: forms.length > 0,

            hasDropdowns: dropdowns.length > 0,

            buttonCount: cleanButtons.length,

            formCount: forms.length,

            dropdownCount: dropdowns.length,

            tableCount: tables.tableCount,

            tabCount: cleanTabs.length,

            cardCount: cleanCards.length

        },

        buttons: cleanButtons,

        searchFields: cleanSearch,

        tableHeaders: cleanHeaders,

        tabs: cleanTabs,

        cards: cleanCards,

        forms: forms.map(f => ({
            type: f.type,
            placeholder: f.placeholder || "",
            required: f.required
        })),

        dropdowns: dropdowns.map(d => ({
            optionCount: d.options.length,
            options: d.options.filter(o => o.trim() !== "")
        }))

    };

}

module.exports = analyzePage;