import { View, Text, Alert } from "react-native";
import React, { useContext } from "react";
import Task from "./../Task/Task";
import { PlayerInformationContext } from "@/context/PlayerInformation";
import { getMoneyAward } from "./Tasks.helpers";

const Tasks = () => {
  const {
    money,
    correctAnswersCount,
    seenAdsCount,
    handleCorrectAnswers,
    handleSeenAdsCount,
    setMoney,
  } = useContext(PlayerInformationContext);

  return (
    <View className="w-full h-full items-start justify-start">
      <Text className="w-full mt-10 text-center text-white font-bold text-4xl">
        Tasks
      </Text>
      <Task
        title="Answer 10 questions correctly"
        credit="50"
        itemsLeft={correctAnswersCount}
        onPress={() =>
          correctAnswersCount === 10
            ? getMoneyAward(
                50,
                "answer",
                handleCorrectAnswers,
                money,
                setMoney,
                Alert
              )
            : Alert.alert(
                "You're getting closer to success!",
                "Earn a reward by answering 10 questions correctly!"
              )
        }
      />
      <Task
        title="Watch 10 ads"
        credit="75"
        itemsLeft={seenAdsCount}
        onPress={() =>
          seenAdsCount === 10
            ? getMoneyAward(
                75,
                "ads",
                handleSeenAdsCount,
                money,
                setMoney,
                Alert
              )
            : Alert.alert(
                "Watch ads, earn rewards!",
                "You can earn a reward by watching 10 ads."
              )
        }
      />
    </View>
  );
};

export default Tasks;
