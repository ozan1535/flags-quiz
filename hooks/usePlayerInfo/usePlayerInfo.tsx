import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { IPlayerInfo } from "./../../context/PlayerInformation.types";

export const usePlayerInfo = () => {
  const [playerInfo, setPlayerInfo] = useState<IPlayerInfo>({
    name: "",
    health: 10,
    money: 50,
    correctAnswersCount: 0,
    seenAdsCount: 0,
    askedQuestionIndexes: [],
  });

  const handleCorrectAnswers = (count: number) => {
    setPlayerInfo((prevState) => ({
      ...prevState,
      correctAnswersCount: count,
    }));
  };

  const handleSeenAdsCount = (count: number) => {
    setPlayerInfo((prevState) => ({
      ...prevState,
      seenAdsCount: count,
    }));
  };

  const setName = (name: string) => {
    setPlayerInfo((prevState) => ({ ...prevState, name }));
  };

  const setHealth = (health: number) => {
    setPlayerInfo((prevState) => ({ ...prevState, health }));
  };

  const setMoney = (money: number) => {
    setPlayerInfo((prevState) => ({ ...prevState, money }));
  };

  const pushNewQuestionIndex = (newIndex: number | string) => {
    setPlayerInfo((prevState) => ({
      ...prevState,
      askedQuestionIndexes:
        newIndex === "delete"
          ? []
          : [...prevState.askedQuestionIndexes, newIndex as number],
    }));
  };

  useEffect(() => {
    const checkIfUserExists = async () => {
      try {
        const playerData = await AsyncStorage.getItem("playerData");
        if (playerData) {
          setPlayerInfo(JSON.parse(playerData));
        } else {
          const newPlayerData = {
            name: `player${Date.now()}`,
            health: 10,
            money: 50,
            correctAnswersCount: 0,
            seenAdsCount: 0,
            askedQuestionIndexes: [],
          };
          await AsyncStorage.setItem(
            "playerData",
            JSON.stringify(newPlayerData)
          );
          setPlayerInfo(newPlayerData);
        }
      } catch (error) {
        console.error("Error loading player data:", error);
      }
    };

    checkIfUserExists();
  }, []);

  useEffect(() => {
    const savePlayerData = async () => {
      try {
        await AsyncStorage.setItem("playerData", JSON.stringify(playerInfo));
      } catch (error) {
        console.error("Error saving player data:", error);
      }
    };

    if (playerInfo.name) {
      savePlayerData();
    }
  }, [playerInfo]);

  return {
    playerInfo,
    handleCorrectAnswers,
    handleSeenAdsCount,
    setName,
    setHealth,
    setMoney,
    pushNewQuestionIndex,
  };
};
