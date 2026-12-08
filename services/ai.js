const { GoogleGenAI } = require("@google/genai");
const ai = new GoogleGenAI({}); //auto reads process.env.GEMINI_API_KEY

module.exports = ai;