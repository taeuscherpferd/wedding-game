

export interface GameQuestionSet {
  question: string
  communityAnswers: string[]
  brideAnswer: string
  groomAnswer: string
}

export enum GamePage {
  Start,
  Game,
  QuestionResults,
  GameResults
}
