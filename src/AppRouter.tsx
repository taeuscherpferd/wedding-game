import { Navigate, Route, Routes } from "react-router-dom";
import { App } from "./App";
import { GamePageComponent } from "./GamePage";
import { ResultsPage } from "./ResultsPage";
import { RouterSync } from "./RouterSync";

export const AppRouter = () => {
  return (
    <>
      <RouterSync />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/game" element={<GamePageComponent />} />
        <Route
          path="/question-results"
          element={<ResultsPage title="Question Results" />}
        />
        <Route
          path="/game-results"
          element={<ResultsPage title="Game Results" />}
        />
        <Route path="*" element={<Navigate replace to="/" />} />
      </Routes>
    </>
  );
};
