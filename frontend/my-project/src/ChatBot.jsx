import { useState } from "react";
import axios from "axios";

export default function ChatBot() {
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState("");

  const sendMessage = async () => {
    if (!question.trim()) return;

    const userMsg = { sender: "user", text: question };
    setMessages((prev) => [...prev, userMsg]);

    const res = await axios.post("http://localhost:5000/chat", {
      message: question
    });

    const botMsg = { sender: "bot", text: res.data.answer };
    setMessages((prev) => [...prev, botMsg]);

    setQuestion("");
  };

  return (
    <div className="w-full max-w-md mx-auto mt-10 p-4 border rounded-lg shadow bg-white">
      <h2 className="text-xl font-bold text-center bg-blue-500 mb-4">AI Assistant</h2>

      <div className="h-96 overflow-y-auto border p-3 bg-gray-100 rounded">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`my-2 p-2 rounded-lg max-w-[80%] ${
              msg.sender === "user"
                ? "bg-blue-500 text-white ml-auto"
                : "bg-gray-300 text-black mr-auto"
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div className="flex mt-4">
        <input
          className="flex-1 border p-2 rounded-l"
          placeholder="Ask something..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
        <button
          className="bg-blue-600 text-white px-4 rounded-r"
          onClick={sendMessage}
        >
          Send
        </button>
      </div>
    </div>
  );
}
