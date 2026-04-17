import { create } from 'zustand';
import { GamePage, GameQuestionSet } from './GameTypes';


interface ApplicationState {
  questionSets: Record<number, GameQuestionSet>
  currentQuestionSet: number;
  lastQuestionSetScore: number;
  score: number;
  gamePage: GamePage;
  advanceCurrentQuestionSet: () => void
  setGamePage: (gamePage: GamePage) => void
  setQuestionSets: (questionSets: Record<number, GameQuestionSet>) => void
  setCurrentQuestionSet: (questionSetIndex: number) => void
  setLastQuestionSetScore: (score: number) => void
  addToScore: (score: number) => void
  clearScore: () => void
}

export const useApplicationStore = create<ApplicationState>((set) => ({
  questionSets: {},
  currentQuestionSet: 0,
  lastQuestionSetScore: 0,
  score: 0,
  gamePage: GamePage.Start,
  advanceCurrentQuestionSet: () => {
    set((state) => {
      const totalQuestionSets = Object.keys(state.questionSets).length;
      if (state.currentQuestionSet >= totalQuestionSets - 1) {
        return { ...state, currentQuestionSet: 0 }
      }
      return { ...state, currentQuestionSet: state.currentQuestionSet + 1 }
    })
  },
  setQuestionSets: (questionSets: Record<number, GameQuestionSet>) => {
    set((state) => ({ ...state, questionSets }))
  },
  setGamePage: (gamePage: GamePage) => {
    set((state) => ({ ...state, gamePage }))
  },
  addToScore: (score: number) => {
    set((state) => ({ ...state, score: state.score + score }))
  },
  clearScore: () => {
    set((state) => ({ ...state, score: 0 }))
  },
  setLastQuestionSetScore: (lastQuestionSetScore: number) => {
    set((state) => ({ ...state, lastQuestionSetScore }))
  },
  setCurrentQuestionSet: (currentQuestionSet: number) => {
    set((state) => ({ ...state, currentQuestionSet }))
  }
}))