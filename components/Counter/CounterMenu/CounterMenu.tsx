import { View } from "react-native";
import React, { useContext } from "react";
import { FontAwesome, FontAwesome5 } from "@expo/vector-icons";
import Counter from "./../Counter";
import Earn from "@/components/Earn/Earn";
import { PlayerInformationContext } from "@/context/PlayerInformation";
import { ICounterMenu } from "./CounterMenu.types";
import { handleModal } from "./CounterMenu.helpers";

const CounterMenu = ({
  canOpenModal = false,
  setModal = null,
}: ICounterMenu) => {
  const { health, money } = useContext(PlayerInformationContext);

  return (
    <View className="w-full px-5 flex-row justify-around items-center">
      <Counter
        item={health}
        icon={
          <FontAwesome
            name="heart"
            size={50}
            className="z-50"
            color="red"
            onPress={() => handleModal(canOpenModal, setModal, <Earn />)}
          />
        }
      />
      <Counter
        item={money}
        icon={
          <FontAwesome5
            name="bitcoin"
            size={50}
            color="orange"
            className="z-50 -rotate-12"
            onPress={() => handleModal(canOpenModal, setModal, <Earn />)}
          />
        }
      />
    </View>
  );
};

export default CounterMenu;
