const { GoogleGenAI } = require("@google/genai");
const ai = new GoogleGenAI({}); //auto reads process.env.GEMINI_API_KEY

async function summarize(text){
    if(!text || text.trim().length === 0) return null;
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Note:\n${text}`,
        config: {
            systemInstruction: "Summarize the note in 2–3 sentences. Output only the summary, no preamble.",
            temperature: 0.2,
            maxOutputTokens: 150,
            thinkingConfig: {thinkingBudget: 0}     
        },
    })
    if(!response.text || response.text.trim().length === 0) return null;
    return response.text.trim();
}

module.exports = {ai, summarize};