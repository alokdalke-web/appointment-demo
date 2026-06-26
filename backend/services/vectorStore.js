const { HNSWLib } = require("@langchain/community/vectorstores/hnswlib");
const { embeddings } = require("./embedding.service.js");

async function createVectorStore(chunks){
    const vectorStore = await HNSWLib.fromDocuments(
        chunks,
        embeddings
    );
    await vectorStore.save("vectorstore");
    return vectorStore;
}

module.exports = { createVectorStore };
