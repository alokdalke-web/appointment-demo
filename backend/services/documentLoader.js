const fg = require("fast-glob");
const fs = require("fs").promises;
const matter = require("gray-matter");

async function loadDocuments() {
    const files = await fg("docs/**/*.md");
    const docs = [];

    for (const file of files) {
        const content = await fs.readFile(file, "utf8");
        const parsed = matter(content);

        docs.push({
            pageContent: parsed.content,
            metadata: {
                source: file
            }
        });
    }

    return docs;
}

module.exports = { loadDocuments };
