const { HNSWLib } = require("@langchain/community/vectorstores/hnswlib");
const { embeddings } = require("./embedding.service.js");

let vectorStore;

async function loadVectorStore() {
    if (!vectorStore) {
        vectorStore = await HNSWLib.load(
            "./vectorstore",
            embeddings
        );
    }
    return vectorStore;
}

async function getRetriever() {
    const store = await loadVectorStore();
    return store.asRetriever();
}

module.exports = { loadVectorStore, getRetriever };
