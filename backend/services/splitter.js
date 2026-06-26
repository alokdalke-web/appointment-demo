const { RecursiveCharacterTextSplitter } = require("@langchain/textsplitters");

async function splitDocuments(documents){
    const splitter = new RecursiveCharacterTextSplitter({
        chunkSize:700,
        chunkOverlap:100
    });
    return await splitter.splitDocuments(documents);
}

module.exports = { splitDocuments };
