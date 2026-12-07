import ai from "../config/gemini.js";
import sanitizeOutput from "../utils/sanitizeOutput.js";

export const askGemini = async (req, res) => {
  try {
    const { question } = req.body;
    if (!question || typeof question !== "string" || question.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Please enter a question",
      });
    }

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
      contents: question.trim(),
    });

    const answer = sanitizeOutput(response.text || "");
    res.status(200).json({
      success: true,
      answer,
    });
  } catch (error) {
    console.error("Gemini API error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to generate response",
    });
  }
};
