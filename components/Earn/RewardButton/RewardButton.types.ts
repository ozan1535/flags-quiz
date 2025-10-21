import { ReactNode } from "react";

export interface IRewardButton {
  rewardText: string;
  onPress: () => void;
  buttonIcon: ReactNode;
}
