import { IPlayerInformationContext } from "./PlayerInformation.types";

export const defaultValue: IPlayerInformationContext = {
  name: "",
  health: 10,
  money: 50,
  correctAnswersCount: 0,
  seenAdsCount: 0,
  askedQuestionIndexes: [],
  handleCorrectAnswers: () => {},
  handleSeenAdsCount: () => {},
  setName: () => {},
  setHealth: () => {},
  setMoney: () => {},
  pushNewQuestionIndex: () => {},
};
