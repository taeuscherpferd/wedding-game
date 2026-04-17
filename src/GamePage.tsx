import { useState } from "react";
import "./GamePage.css";
import { GamePageLogic } from "./GamePage.logic";
import { GamePage } from "./GameTypes";
import { useApplicationStore } from "./useApplicationStore";

export const GamePageComponent = () => {
  const [selectedOptionsIndicies, setSelectedOptionsIndicies] = useState<
    number[]
  >([]);
  const currentQuestionSet = useApplicationStore(
    (state) => state.questionSets[state.currentQuestionSet],
  );
  const setLastQuestionSetScore = useApplicationStore(
    (state) => state.setLastQuestionSetScore,
  );
  const score = useApplicationStore((state) => state.score);
  const advanceCurrentQuestionSet = useApplicationStore(
    (state) => state.advanceCurrentQuestionSet,
  );
  const addToScore = useApplicationStore((state) => state.addToScore);
  const questionSets = useApplicationStore((state) => state.questionSets);
  const maxScore = Object.keys(questionSets).length * 2; // 2 points per question set$

  const [questionsToRender] = useState(() =>
    GamePageLogic.getQuestionOptionsForCurrentQuestionSet(currentQuestionSet),
  );

  const setGamePage = useApplicationStore((state) => state.setGamePage);

  const handleShowResultsClick = () => {
    // TODO: Update the QuestionResults with the current question set results before navigating to the results page
    const selectedOptions =
      GamePageLogic.getSelectedAnswersFromQuestionsOptions(
        selectedOptionsIndicies,
        questionsToRender,
      );
    const currentQuestionSetScore = GamePageLogic.getCurrentQuestionSetResults(
      selectedOptions,
      currentQuestionSet,
    );

    setLastQuestionSetScore(currentQuestionSetScore);
    addToScore(currentQuestionSetScore);
    advanceCurrentQuestionSet();
    setGamePage(GamePage.QuestionResults);
  };

  const handleOnOptionClick = (optionIndex: number) => {
    setSelectedOptionsIndicies((prevSelectedOptionIndex) => {
      if (prevSelectedOptionIndex.includes(optionIndex)) {
        return prevSelectedOptionIndex.filter((index) => index !== optionIndex);
      }

      if (prevSelectedOptionIndex.length >= 2) {
        const updatedSelections = [...prevSelectedOptionIndex];
        updatedSelections.shift();
        return [...updatedSelections, optionIndex];
      }

      return [...prevSelectedOptionIndex, optionIndex];
    });
  };

  return (
    <main className="container gamePage">
      <h1>{currentQuestionSet?.question}</h1>
      <div className="gameButtonContainer">
        {questionsToRender.map((option, index) => (
          <button
            key={`${option}-${index}`}
            className={`optionButton ${selectedOptionsIndicies.includes(index) ? "selected" : ""}`}
            onClick={() => handleOnOptionClick(index)}
          >
            {option}
          </button>
        ))}
      </div>
      <div className="footer">
        <span className="score">{`Score: ${score} / ${maxScore}`}</span>

        <button
          className="continueButton"
          disabled={selectedOptionsIndicies.length < 2}
          onClick={handleShowResultsClick}
        >
          Submit
        </button>
      </div>
    </main>
  );
};
