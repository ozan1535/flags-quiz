import { View, Text } from "react-native";
import React from "react";
import { FontAwesome5 } from "@expo/vector-icons";
import { ITask } from "./Task.types";

const Task = ({ title, credit, itemsLeft, onPress }: ITask) => {
  return (
    <View className="w-full rounded-xl bg-slate-500 my-5">
      <View className="flex-row justify-between mx-5 my-2">
        <Text className="flex-1 text-xl font-bold text-white">{title}</Text>
        <View className="items-center justify-center bg-slate-700 flex-row px-3 rounded-md">
          <Text className="pr-3 text-white font-bold text-lg">{credit}</Text>
          <FontAwesome5
            name="bitcoin"
            size={18}
            color="orange"
            className="-rotate-12 bg-white rounded-full"
          />
        </View>
      </View>
      <View className="flex-row justify-between items-center mx-5 my-2">
        <View className="relative flex-1 mr-5 h-5 bg-slate-700 rounded-full">
          <View
            style={{
              width: `${itemsLeft * 10}%`,
              backgroundColor: "#4ade80",
            }}
            className="absolute h-full rounded-full"
          ></View>
          <Text className="text-center text-white font-bold">
            {itemsLeft}/10
          </Text>
        </View>
        <View>
          <Text
            className={`px-5 border border-white rounded-md text-white text-lg font-black ${
              itemsLeft === 10 ? "bg-green-400" : ""
            }`}
            onPress={onPress}
          >
            Reward
          </Text>
        </View>
      </View>
    </View>
  );
};

export default Task;
