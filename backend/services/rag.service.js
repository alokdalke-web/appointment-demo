const { ChatOpenAI } = require("@langchain/openai");
const { DynamicTool } = require("@langchain/core/tools");
const { HumanMessage, AIMessage, ToolMessage, SystemMessage } = require("@langchain/core/messages");
const { getRetriever } = require("./retriever.service.js");

const API_URL = "http://localhost:5000";

async function setupAgent() {
    const retriever = await getRetriever();

    const retrieverTool = new DynamicTool({
        name: "search_knowledge_base",
        description: "Search the knowledge base for instructions, rules, and documentation about the Appointment Booking System. Use this to answer questions about how the system works.",
        func: async (input) => {
            const docs = await retriever.invoke(input);
            return docs.map(d => d.pageContent).join("\n\n");
        }
    });

    const createAppointmentTool = new DynamicTool({
        name: "create_appointment",
        description: "Create a new appointment. Requires a JSON string with patientName, doctorName, appointmentDate (YYYY-MM-DD), and appointmentTime (HH:MM).",
        func: async (input) => {
            try {
                const data = JSON.parse(input);
                const res = await fetch(`${API_URL}/appointments`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });
                const responseData = await res.json();
                return JSON.stringify(responseData);
            } catch (err) {
                return err.message;
            }
        }
    });

    const getAppointmentsTool = new DynamicTool({
        name: "get_appointments",
        description: "Retrieve a list of all existing appointments.",
        func: async () => {
            try {
                const res = await fetch(`${API_URL}/appointments`);
                const responseData = await res.json();
                return JSON.stringify(responseData);
            } catch (err) {
                return err.message;
            }
        }
    });

    const deleteAppointmentTool = new DynamicTool({
        name: "delete_appointment",
        description: "Delete an appointment by its ID. Provide only the numeric ID as a string.",
        func: async (id) => {
            try {
                const res = await fetch(`${API_URL}/appointments/${id}`, { method: 'DELETE' });
                const responseData = await res.json();
                return JSON.stringify(responseData);
            } catch (err) {
                return err.message;
            }
        }
    });

    const updateAppointmentTool = new DynamicTool({
        name: "update_appointment",
        description: "Update an existing appointment. Requires a JSON string with id, patientName, doctorName, appointmentDate (YYYY-MM-DD), and appointmentTime (HH:MM).",
        func: async (input) => {
            try {
                const data = JSON.parse(input);
                const { id, ...body } = data;
                const res = await fetch(`${API_URL}/appointments/${id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(body)
                });
                const responseData = await res.json();
                return JSON.stringify(responseData);
            } catch (err) {
                return err.message;
            }
        }
    });

    const tools = [retrieverTool, createAppointmentTool, getAppointmentsTool, deleteAppointmentTool, updateAppointmentTool];

    const llm = new ChatOpenAI({
        model: "meta-llama/llama-3.3-70b-instruct:free", // OpenRouter free tier model
        temperature: 0,
        apiKey: process.env.OPENROUTER_API_KEY,
        configuration: {
            baseURL: "https://openrouter.ai/api/v1"
        }
    });

    const llmWithTools = llm.bindTools(tools);
    const toolsMap = Object.fromEntries(tools.map(t => [t.name, t]));

    return async function ask(question, chatHistory = []) {
        const messages = [
            new SystemMessage(`You are a helpful AI assistant for the HealthCare Plus Appointment Booking System.
Use the search_knowledge_base tool to find answers to user questions regarding rules, FAQs, or how to use the system.
If you need to perform an action (book, delete, edit, view), use the appropriate API tool.
CRITICAL: If you are missing required fields for an action (like patient name, doctor, date, or time for booking), ASK the user for them. Never invent or assume appointments, names, dates, or times.
If the requested information is not in the knowledge base, respond EXACTLY with: "I couldn't find that information in the system documentation."`)
        ];

        for (const [role, text] of chatHistory) {
            messages.push(role === 'human' ? new HumanMessage(text) : new AIMessage(text));
        }
        messages.push(new HumanMessage(question));

        while (true) {
            const aiMessage = await llmWithTools.invoke(messages);
            messages.push(aiMessage);

            if (!aiMessage.tool_calls || aiMessage.tool_calls.length === 0) {
                return aiMessage.content;
            }

            for (const toolCall of aiMessage.tool_calls) {
                const tool = toolsMap[toolCall.name];
                const toolResult = await tool.invoke(toolCall.args);
                messages.push(new ToolMessage({
                    tool_call_id: toolCall.id,
                    content: toolResult
                }));
            }
        }
    };
}

let askFnInstance;

async function askQuestion(question, chatHistory = []) {
    if (!askFnInstance) {
        askFnInstance = await setupAgent();
    }
    return askFnInstance(question, chatHistory);
}

module.exports = { askQuestion };
