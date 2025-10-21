import { Text, TouchableOpacity } from "react-native";
import React from "react";
import { IRewardButton } from "./RewardButton.types";

const RewardButton = ({ rewardText, onPress, buttonIcon }: IRewardButton) => {
  return (
    <TouchableOpacity
      className="w-28 flex-row items-center justify-center border p-2 rounded-lg border-white"
      onPress={onPress}
    >
      {buttonIcon}
      <Text className="ml-2 text-white text-md font-bold">{rewardText}</Text>
    </TouchableOpacity>
  );
};

export default RewardButton;
