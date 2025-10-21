import { ReactNode } from "react";

export interface IEarnRow {
  icon: ReactNode;
  coinAmount: string;
  rewardText: string;
  rewardAction: () => void;
  buttonIcon: ReactNode;
}
