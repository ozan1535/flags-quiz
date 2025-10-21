import { View, Text, Alert } from "react-native";
import React, { useContext } from "react";
import { Entypo, FontAwesome, FontAwesome5 } from "@expo/vector-icons";
import EarnRow from "./EarnRow/EarnRow";
import { PlayerInformationContext } from "@/context/PlayerInformation";
import { useRewardedAd } from "@/hooks/useRewardedAd/useRewardedAd";

const Earn = () => {
  const watchAd = useRewardedAd();

  const { money, health, setHealth, setMoney } = useContext(
    PlayerInformationContext
  );
  const handleEarn = async (type: string) => {
    switch (type) {
      case "getMoney":
        if (watchAd) {
          watchAd();
        }
        break;
      case "getHealth":
        if (money >= 100) {
          setHealth(health + 12);
          setMoney(money - 100);
          Alert.alert(
            "You have collected energy!",
            "You have earned 12 energy points!"
          );
        } else {
          Alert.alert(
            "Insufficient Gold!",
            "You do not have enough gold for this."
          );
        }
        break;

      default:
        break;
    }
  };

  return (
    <View className="w-full h-full items-start justify-start">
      <Text className="w-full mt-10 text-center text-white font-bold text-4xl">
        Earn
      </Text>

      <EarnRow
        icon={
          <FontAwesome5
            name="bitcoin"
            size={40}
            className="-rotate-12 bg-white rounded-full"
            color="orange"
          />
        }
        coinAmount="+30"
        rewardText="Free"
        rewardAction={() => handleEarn("getMoney")}
        buttonIcon={<Entypo name="video" size={24} color="white" />}
      />

      <EarnRow
        icon={<FontAwesome name="heart" size={40} color="red" />}
        coinAmount="+12"
        rewardText="100"
        rewardAction={() => handleEarn("getHealth")}
        buttonIcon={
          <FontAwesome5
            name="bitcoin"
            size={24}
            className="-rotate-12 bg-white rounded-full"
            color="orange"
          />
        }
      />
    </View>
  );
};

export default Earn;
