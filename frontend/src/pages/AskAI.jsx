import { useState } from "react";
import { askAi } from "../service/AiApi.js";

function AskAI() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setAnswer("");
    setLoading(true);

    try {
      const res = await askAi(question);
      setAnswer(res.answer || "No response generated.");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>AI Assistance</h2>
      {error && <p className="error-text">{error}</p>}

      <form onSubmit={handleSubmit} style={{ marginBottom: "16px" }}>
        <div className="form-group">
          <label>Question</label>
          <input
            type="text"
            placeholder="Ask a question about complaints..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            required
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? "Thinking..." : "Ask Gemini"}
        </button>
      </form>

      {answer && (
        <div className="auth-card" style={{ maxWidth: "600px" }}>
          <strong>Answer:</strong>
          <p style={{ whiteSpace: "pre-wrap", marginTop: "8px" }}>{answer}</p>
        </div>
      )}
    </div>
  );
}

export default AskAI;
