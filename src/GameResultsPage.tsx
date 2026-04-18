import { GamePage } from "./GameTypes";
import { useApplicationStore } from "./useApplicationStore";

interface GameResultsPageProps {
  title: string;
}

export const GameResultsPage = ({ title }: GameResultsPageProps) => {
  const score = useApplicationStore((state) => state.score);
  const totalQuestions = Object.keys(
    useApplicationStore((state) => state.questionSets),
  );
  const setGamePage = useApplicationStore((state) => state.setGamePage);
  const clearScore = useApplicationStore((state) => state.clearScore);
  const setCurrentQuestionSet = useApplicationStore(
    (state) => state.setCurrentQuestionSet,
  );
  const setQuestionSets = useApplicationStore((state) => state.setQuestionSets);

  const handleStartClick = () => {
    clearScore();
    setGamePage(GamePage.Start);
    setCurrentQuestionSet(0);
    setQuestionSets({});
  };

  return (
    <main className="container">
      <h1 className="endTitle">{title}</h1>
      <h2 className="endSubTitle">{`Final Score: ${score} / ${(totalQuestions.length) * 2}`}</h2>

      <button onClick={handleStartClick} className="continueButton">
        Return to Start
      </button>
    </main>
  );
};
