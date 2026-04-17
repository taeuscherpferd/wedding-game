import "./App.css";
import { AppLogic } from "./App.logic";
import { GamePage } from "./GameTypes";
import { useApplicationStore } from "./useApplicationStore";

function App() {
  const gameQuestionSets = useApplicationStore((state) => state.questionSets);
  const setGamePage = useApplicationStore((state) => state.setGamePage);
  const setQuestionSets = useApplicationStore((state) => state.setQuestionSets);
  const totalQuestions = Object.keys(gameQuestionSets).length;

  const handleCsvImport = async () => {
    const gameQuestionSets = await AppLogic.handleCsvImport();
    setQuestionSets(gameQuestionSets);
  };

  const handleStartGame = () => {
    setGamePage(GamePage.Game);
  };

  return (
    <main className="container">
      <h1>Question Time!</h1>

      <p>Click the button to import a csv to get started</p>
      <button onClick={handleCsvImport}>Import CSV</button>
      <button disabled={totalQuestions === 0} onClick={handleStartGame}>
        Start Game
      </button>
    </main>
  );
}

export default App;
