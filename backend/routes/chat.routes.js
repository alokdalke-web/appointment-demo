const express = require("express");
const { askQuestion } = require("../services/rag.service.js");

const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const { message, chatHistory = [] } = req.body;
        
        if (!message) {
            return res.status(400).json({ error: "Message is required" });
        }

        const response = await askQuestion(message, chatHistory);
        res.json({ response });
    } catch (error) {
        console.error("Error in chat route:", error);
        res.status(500).json({ error: "An error occurred while processing your request." });
    }
});

module.exports = router;
