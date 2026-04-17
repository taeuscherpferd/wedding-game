import { create } from 'zustand';
import { GamePage, GameQuestionSet } from './GameTypes';


interface ApplicationState {
  questionSets: Record<number, GameQuestionSet>
  currentQuestionSet: number;
  gamePage: GamePage;
  setCurrentQuestionSet: (setNumber: number) => void
  setGamePage: (gamePage: GamePage) => void
  setQuestionSets: (questionSets: Record<number, GameQuestionSet>) => void
}

export const useApplicationStore = create<ApplicationState>((set) => ({
  questionSets: {},
  currentQuestionSet: 0,
  gamePage: GamePage.Start,
  setCurrentQuestionSet: (setNumber: number) => {
    set((state) => ({ ...state, currentQuestionSet: setNumber }))
  },
  setQuestionSets: (questionSets: Record<number, GameQuestionSet>) => {
    set((state) => ({ ...state, questionSets }))
  },
  setGamePage: (gamePage: GamePage) => {
    set((state) => ({ ...state, gamePage }))
  }
}))