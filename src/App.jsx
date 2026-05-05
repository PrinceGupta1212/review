import { useState } from "react";
import Editor from "@monaco-editor/react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import "./App.css";

function App() {
  const [code, setCode] = useState(`function hello() {
  console.log("Hello, World!");
}`);

  const [review, setReview] = useState("");

  async function reviewCode() {
    try {
      const response = await axios.post(
        "http://localhost:3000/ai/get-review",
        { code }
      );

      setReview(
        typeof response.data === "string"
          ? response.data
          : response.data.review
      );
    } catch (err) {
      console.error(err);
      setReview("❌ Error generating review");
    }
  }

  return (
    <main>
      <div className="left">
        <div className="code">
          <Editor
            height="70vh"
            defaultLanguage="javascript"
            value={code}
            onChange={(value) => setCode(value)}
            theme="vs-dark"
          />
        </div>

        <button onClick={reviewCode}>Review</button>
      </div>

      <div className="right">
        <ReactMarkdown height="70vh">{review}</ReactMarkdown>
      </div>
    </main>
  );
}

export default App;