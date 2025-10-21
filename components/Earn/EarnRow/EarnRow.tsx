import { View, Text } from "react-native";
import React from "react";
import RewardButton from "./../RewardButton/RewardButton";
import { IEarnRow } from "./EarnRow.types";

const EarnRow = ({
  icon,
  coinAmount,
  rewardText,
  rewardAction,
  buttonIcon,
}: IEarnRow) => {
  return (
    <View className="w-full mt-12 flex-row items-center justify-between">
      <View className="flex-row items-center">
        {icon}
        <Text className="ml-3 text-white text-2xl font-black">
          {coinAmount}
        </Text>
      </View>
      <RewardButton
        rewardText={rewardText}
        onPress={rewardAction}
        buttonIcon={buttonIcon}
      />
    </View>
  );
};

export default EarnRow;
