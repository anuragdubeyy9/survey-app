import { useState } from "react";
import WelcomeScreen from "./components/WelcomeScreen";
import Question from "./components/Question";
import questions from "./data/questions";
import ThankYou from "./components/ThankYou";

function App() {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [completed, setCompleted] = useState(false);

  const handleAnswer = (id, value) => {
    setAnswers({ ...answers, [id]: value });
  };

  const handleSubmit = () => {
    const confirmSubmit = window.confirm("Submit survey?");

    if (confirmSubmit) {
      const data = {
        sessionId: Date.now(),
        answers,
        status: "COMPLETED",
      };

      localStorage.setItem("survey", JSON.stringify(data));
      setCompleted(true);
    }
  };

  if (!started) {
    return <WelcomeScreen start={() => setStarted(true)} />;
  }

  if (completed) {
    return <ThankYou reset={() => window.location.reload()} />;
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h3>{current + 1} / {questions.length}</h3>

      <Question
        data={questions[current]}
        onAnswer={handleAnswer}
        answer={answers[questions[current].id]}
      />

      <br />

      {/* Prev */}
      {current > 0 && (
        <button onClick={() => setCurrent(current - 1)}>Prev</button>
      )}

      {/* Next */}
      {current < questions.length - 1 && (
        <button onClick={() => setCurrent(current + 1)}>Next</button>
      )}

      {/* Submit */}
      {current === questions.length - 1 && (
        <button onClick={handleSubmit}>Submit</button>
      )}
    </div>
  );
}

export default App;