import type { GameQuestionSet } from './GameTypes';

export class GamePageLogic {
  static getQuestionOptionsForCurrentQuestionSet(questionSet: GameQuestionSet): string[] {
    const questionOptions: string[] = [
      questionSet.brideAnswer,
      questionSet.groomAnswer,
    ]

    const normalizeAnswer = (answer: string) => answer.trim().toLowerCase()

    // helper: in-place Fisher-Yates shuffle
    const shuffleInPlace = <T,>(arr: T[]) => {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
          ;[arr[i], arr[j]] = [arr[j], arr[i]]
      }
    }

    const excluded = new Set(questionOptions.map(normalizeAnswer))
    const selectedCommunity: string[] = []

    for (const communityAnswer of questionSet.communityAnswers) {
      const normalizedCommunityAnswer = normalizeAnswer(communityAnswer)
      if (excluded.has(normalizedCommunityAnswer)) {
        continue
      }

      excluded.add(normalizedCommunityAnswer)
      selectedCommunity.push(communityAnswer)
    }

    // pick up to 4 random non-duplicate community answers
    shuffleInPlace(selectedCommunity)
    const randomizedCommunityAnswers = selectedCommunity.slice(
      0,
      Math.min(4, selectedCommunity.length),
    )

    // combine and shuffle final options
    const options = [...questionOptions, ...randomizedCommunityAnswers]
    shuffleInPlace(options)

    return options
  }

  static getSelectedAnswersFromQuestionsOptions(
    selectedOptionIndicies: number[],
    options: string[],
  ) {
    const selectedOptions = selectedOptionIndicies.map((index) => options[index]);
    return selectedOptions;
  }

  static getCurrentQuestionSetResults(
    selectedOptions: string[],
    questionSet: GameQuestionSet,
  ) {
    let totalScore = 0;
    if (selectedOptions.includes(questionSet.brideAnswer)) {
      totalScore += 1;
    }
    if (selectedOptions.includes(questionSet.groomAnswer)) {
      totalScore += 1;
    }

    return totalScore;
  }
}
