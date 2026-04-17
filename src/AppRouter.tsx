import { Navigate, Route, Routes } from "react-router-dom";
import { App } from "./App";
import { GamePageComponent } from "./GamePage";
import { GameResultsPage } from "./GameResultsPage";
import { QuestionResultsPage } from "./QuestionResultsPage";
import { RouterSync } from "./RouterSync";

export const AppRouter = () => {
  return (
    <>
      <RouterSync />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/game" element={<GamePageComponent />} />
        <Route path="/question-results" element={<QuestionResultsPage />} />
        <Route
          path="/game-results"
          element={<GameResultsPage title="Thanks for playing!" />}
        />
        <Route path="*" element={<Navigate replace to="/" />} />
      </Routes>
    </>
  );
};
