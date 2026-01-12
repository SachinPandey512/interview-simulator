import { useState } from "react";
import { questions } from "./questions.jsx";
import { evaluate } from "./evaluator.jsx";
import Editor from "./Editor.jsx";

export default function App() {
  const [code, setCode] = useState(questions[0].starterCode);
  const [result, setResult] = useState("");

  const runCode = () => {
    const isCorrect = evaluate(code, questions[0]);
    setResult(isCorrect ? "✅ Correct Answer" : "❌ Wrong Answer");
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>{questions[0].title}</h1>
      <p>{questions[0].description}</p>

      <Editor code={code} setCode={setCode} />

      <br /><br />
      <button onClick={runCode}>Run Code</button>

      <h3>{result}</h3>
    </div>
  );
}
