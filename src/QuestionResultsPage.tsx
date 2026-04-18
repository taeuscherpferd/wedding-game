import { GamePage } from "./GameTypes";
import { useApplicationStore } from "./useApplicationStore";

export const QuestionResultsPage = () => {
  const lastRoundScore = useApplicationStore(
    (state) => state.lastQuestionSetScore,
  );
  const setlastQuestionSetScore = useApplicationStore(
    (state) => state.setLastQuestionSetScore,
  );
  const setGamePage = useApplicationStore((state) => state.setGamePage);
  const questionSets = useApplicationStore((state) => state.questionSets);
  const currentQuestionSetIndex = useApplicationStore(
    (state) => state.currentQuestionSet,
  );

  const handleContinueClick = () => {
    setlastQuestionSetScore(0);
    if (currentQuestionSetIndex >= Object.keys(questionSets).length - 1) {
      setGamePage(GamePage.GameResults);
      return;
    }
    setGamePage(GamePage.Game);
  };

  let title = "Better luck next round!";
  if (lastRoundScore > 0) {
    title = "Great job!";
  }
  if (lastRoundScore === 2) {
    title = "Perfect score!";
  }

  return (
    <main className="container">
      <h1>{title}</h1>
      <h2>Last Round Score: {lastRoundScore}</h2>
      <button onClick={handleContinueClick} className="continueButton">
        Continue
      </button>
    </main>
  );
};
