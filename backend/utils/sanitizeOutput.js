// Simple helper to clean AI text output
const sanitizeOutput = (text) => {
  if (typeof text !== "string") return "";
  return text.replace(/<[^>]*>/g, "").trim();
};

export default sanitizeOutput;
