import React, { useState } from "react";
import { scienceQuestions, mathsQuestions, gkQuestions } from "./Questions";

const Quiz = () => {
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);

  let Data;
  if (selectedQuiz === "science") {
    Data = scienceQuestions;
  } else if (selectedQuiz === "maths") {
    Data = mathsQuestions;
  } else if (selectedQuiz === "gk") {
    Data = gkQuestions;
  }

  const handleAnswer = (opt) => {
    const newAns = [...answers];
    newAns[currentQ] = opt;
    setAnswers(newAns);

    if (currentQ + 1 < Data.length) {
      setCurrentQ(currentQ + 1);
    } else {
      setShowResult(true);
    }
  };

  const getScore = () => {
    let score = 0;
    answers.forEach((ans, i) => {
      if (ans === Data[i].answer) {
        score++;
      }
    });
    return score;
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-6 bg-sky-800">
      <h1 className="text-2xl font-bold mb-6  " >Quiz App</h1>

      {/* Quiz Selection */}
      {selectedQuiz === null && (
        <div className="    flex flex-col items-center justify-center h-screen gap-4 -mt-20">
          <button
            onClick={() => setSelectedQuiz("science")}
            className="bg-purple-600 border px-6 py-3 rounded w-48"
          >
            Science Quiz
          </button>
          <button
            onClick={() => setSelectedQuiz("maths")}
            className=" bg-indigo-700 border px-6 py-3 rounded w-48"
          >
            Maths Quiz
          </button>
          <button
            onClick={() => setSelectedQuiz("gk")}
            className="border bg-green-600  px-6 py-3 rounded w-48"
          >
            GK Quiz
          </button>
        </div>
      )}

      {/* Question by Question */}
      {Data && !showResult && (
        <div className=" bg-sky-3 00 mt-8 w-full max-w-xl border p-6 rounded">
          <p className="font-medium bg-green-500 mb-4 ">
            Q{currentQ + 1}. {Data[currentQ].question}
          </p>
          <div className="flex flex-col gap-2">
            {Data[currentQ].options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(opt)}
                className="border px-4 py-2 rounded text-left"
              >
                {opt}
              </button>
            ))}
          </div>

        </div>
      )}

      {/* Result Page */}
      {showResult && (
        <div className="mt-8 w-full max-w-2xl border p-6 rounded bg-violet-300">
          <h2 className="text-xl font-bold mb-4  " >Quiz Completed!</h2>
          <p className="mb-4">
            Your Score: <b>{getScore()}</b> / {Data.length}
          </p>

          <div>
            {Data.map((q, i) => (
              <div key={i} className="mb-4 border-b pb-2">
                <p>
                  {i + 1}. {q.question}
                </p>
                <p> Correct Answer: {q.answer}</p>
                <p>
                  Your Answer:{" "}
                  <b
                    className={
                      answers[i] === q.answer ? "text-green-600" : "text-red-600"
                    }
                  >
                    {answers[i] || "Not Answered"}
                  </b>
                </p>
              </div>
            ))}
          </div>

          <button
            onClick={() => {
              setSelectedQuiz(null);
              setCurrentQ(0);
              setAnswers([]);
              setShowResult(false);
            }}
            className="mt-4 border px-4 py-2 rounded"
          >
            Back to Menu
          </button>
        </div>
      )}
    </div>
  );
};

export default Quiz;
