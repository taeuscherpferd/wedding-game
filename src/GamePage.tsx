import { GamePage } from "./GameTypes";
import { useApplicationStore } from "./useApplicationStore";

export const GamePageComponent = () => {
  const currentQuestionSet = useApplicationStore(
    (state) => state.questionSets[state.currentQuestionSet],
  );
  const setGamePage = useApplicationStore((state) => state.setGamePage);

  const handleShowResultsClick = () => {
    // TODO: Update the QuestionResults with the current question set results before navigating to the results page
    setGamePage(GamePage.QuestionResults);
  };

  return (
    <main className="container">
      <h1>{currentQuestionSet?.question}</h1>
      <div className="gameButtonContainer">


      </div>
      <p>The game screen will render here.</p>
      <button onClick={handleShowResultsClick}>Show Results</button>
    </main>
  );
};
