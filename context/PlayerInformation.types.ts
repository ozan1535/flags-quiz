export interface IPlayerInformationContext {
  name: string;
  health: number;
  money: number;
  correctAnswersCount: number;
  seenAdsCount: number;
  askedQuestionIndexes: number[];
  handleCorrectAnswers: (count: number) => void;
  handleSeenAdsCount: (count: number) => void;
  setName: (name: string) => void;
  setHealth: (health: number) => void;
  setMoney: (money: number) => void;
  pushNewQuestionIndex: (index: number | string) => void;
}

export interface IPlayerInfo {
  name: string;
  health: number;
  money: number;
  correctAnswersCount: number;
  seenAdsCount: number;
  askedQuestionIndexes: number[];
}
