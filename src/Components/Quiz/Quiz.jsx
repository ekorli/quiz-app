// Import React and necessary hooks
import React, { useState, useRef } from "react";
import "./Quiz.css";
import { data } from "../../assets/data";

// Main Quiz component
const Quiz = () => {
  // State variables for current question index, lock status, score, and result display
  const [index, setIndex] = useState(0);
  const [lock, setLock] = useState(false);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState(false);

  // Refs for each option element to manipulate their classes directly
  const option1 = useRef(null);
  const option2 = useRef(null);
  const option3 = useRef(null);
  const option4 = useRef(null);

  // Array of option refs for easy access
  const option_array = [option1, option2, option3, option4];
  // Get the current question from the data array
  const question = data[index];

  // Function to check the selected answer
  const checkAns = (e, ans) => {
    if (!lock) {
      if (question.ans === ans) {
        // Correct answer selected
        e.target.classList.add("correct");
        setScore((prev) => prev + 1);
      } else {
        // Wrong answer selected
        e.target.classList.add("wrong");
        option_array[question.ans - 1].current.classList.add("correct");
      }
      // Lock further selections until next question
      setLock(true);
    }
  };

  // Function to go to the next question
  const next = () => {
    if (lock) {
      if (index === data.length - 1) {
        // If last question, show result
        setResult(true);
        return;
      }
      // Move to next question and reset option styles
      setIndex((prev) => prev + 1);
      setLock(false);
      option_array.forEach((option) => {
        option.current.classList.remove("correct", "wrong");
      });
    }
  };

  // Function to reset the quiz
  const reset = () => {
    setIndex(0);
    setLock(false);
    setScore(0);
    setResult(false);
  };

  // Render the quiz UI
  return (
    <div className="container">
      <h1>Quiz App</h1>
      <hr />

      {result ? (
        <>
          {/* Show result and reset button when quiz is finished */}
          <h2>
            You Scored: {score} out of {data.length}
          </h2>
          <button onClick={reset}>Reset</button>
        </>
      ) : (
        <>
          {/* Show current question and options */}
          <h2>
            {index + 1}. {question.question}
          </h2>
          <ul>
            <li ref={option1} onClick={(e) => checkAns(e, 1)}>
              {question.option1}
            </li>
            <li ref={option2} onClick={(e) => checkAns(e, 2)}>
              {question.option2}
            </li>
            <li ref={option3} onClick={(e) => checkAns(e, 3)}>
              {question.option3}
            </li>
            <li ref={option4} onClick={(e) => checkAns(e, 4)}>
              {question.option4}
            </li>
          </ul>
          {/* Next button to proceed to the next question */}
          <button onClick={next}>Next</button>
          <div className="index">
            {index + 1} of {data.length} questions
          </div>
        </>
      )}
    </div>
  );
};

// Export the Quiz component as default
export default Quiz;
