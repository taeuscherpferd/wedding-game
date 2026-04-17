import "./App.css";
import { AppLogic } from "./App.logic";
import { GamePage } from "./GameTypes";
import { useApplicationStore } from "./useApplicationStore";

export const App = () => {
  const gameQuestionSets = useApplicationStore((state) => state.questionSets);
  const setGamePage = useApplicationStore((state) => state.setGamePage);
  const setQuestionSets = useApplicationStore((state) => state.setQuestionSets);
  const totalQuestions = Object.keys(gameQuestionSets).length;

  const handleCsvImport = async () => {
    const importedQuestionSets = await AppLogic.handleCsvImport();
    setQuestionSets(importedQuestionSets);
  };

  const handleStartGame = () => {
    console.log("Starting game with question sets:", gameQuestionSets);
    setGamePage(GamePage.Game);
  };

  return (
    <main className="container">
      <h1>Question Time!</h1>
      <p>Click the button to import a csv to get started</p>
      <div className="buttonGroup">
        <button onClick={handleCsvImport}>Import CSV</button>
        <button disabled={totalQuestions === 0} onClick={handleStartGame}>
          Start Game
        </button>
      </div>
    </main>
  );
};
