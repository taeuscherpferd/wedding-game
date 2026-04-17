import { GamePage } from "./GameTypes";

export const gamePageRoutes: Record<GamePage, string> = {
  [GamePage.Start]: "/",
  [GamePage.Game]: "/game",
  [GamePage.QuestionResults]: "/question-results",
  [GamePage.GameResults]: "/game-results",
};
