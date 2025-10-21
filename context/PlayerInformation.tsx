import React, { createContext, ReactNode } from "react";
import { IPlayerInformationContext } from "./PlayerInformation.types";
import { defaultValue } from "./PlayerInformation.helpers";
import { usePlayerInfo } from "@/hooks/usePlayerInfo/usePlayerInfo";

export const PlayerInformationContext =
  createContext<IPlayerInformationContext>(defaultValue);

export const PlayerInformationProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const {
    playerInfo,
    handleCorrectAnswers,
    handleSeenAdsCount,
    setName,
    setHealth,
    setMoney,
    pushNewQuestionIndex,
  } = usePlayerInfo();
  return (
    <PlayerInformationContext.Provider
      value={{
        ...playerInfo,
        handleCorrectAnswers,
        handleSeenAdsCount,
        setName,
        setHealth,
        setMoney,
        pushNewQuestionIndex,
      }}
    >
      {children}
    </PlayerInformationContext.Provider>
  );
};
