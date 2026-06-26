require("dotenv").config();
const { loadDocuments } = require("../services/documentLoader.js");
const { splitDocuments } = require("../services/splitter.js");
const { createVectorStore } = require("../services/vectorStore.js");

(async () => {
    try {
        const docs = await loadDocuments();
        console.log("Documents:", docs.length);
        const chunks = await splitDocuments(docs);
        console.log("Chunks:", chunks.length);
        await createVectorStore(chunks);
        console.log("Vector database created.");
    } catch (e) {
        console.error("Error during ingestion:", e);
    }
})();
