import React, { useState } from "react";
import "./ChatWindow.css";
function ChatWindow() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("Ask me anything!");
  const [isLoading, setIsLoading] = useState(false);
  const API_ENDPOINT = "http://localhost:8080/api/chat/generate"; //-->isko backend api se replace krdio
  const handleInputChange = (event) => {
    setPrompt(event.target.value);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!prompt.trim()) return;
    setIsLoading(true);
    setResponse("Generating response your response");

    try {
      const res = await fetch(API_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: prompt }),
      });

      if (!res.ok) {
        throw new Error(`HTTP error! Status: ${res.status}`);
      }
      const data = await res.json();
      // yhn data. check krlio jo bhi ho tere spring boot me
      const generatedText =
        data.text || data.response || "No response text found.";

      setResponse(generatedText);
      setPrompt("");
    } catch (error) {
      console.error("Error fetching data:", error);
      setResponse(
        `Error: Could not connect to the backend or process the response. (${error.message})`
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chat-container">
      <h1>Chatbot Interface</h1>

      <div className="response-window">
        <p>
          <strong>🤖 Hey :</strong>
        </p>
        <p>{response}</p>

        {isLoading && <div className="loading-spinner">...</div>}
      </div>

      <form className="input-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={prompt}
          onChange={handleInputChange}
          placeholder="Enter your prompt here..."
          disabled={isLoading}
        />
        <button type="submit" disabled={isLoading || !prompt.trim()}>
          {isLoading ? "Sending..." : "Send"}
        </button>
      </form>
    </div>
  );
}

export default ChatWindow;


