import { View, Text } from "react-native";
import { ICounter } from "./Counter.types";

const Counter = ({ item, icon }: ICounter) => {
  return (
    <View className="relative flex-row justify-center items-center mt-5">
      {icon}
      <View className="absolute left-4 justify-center items-center">
        <Text className="text-right w-24 pr-2.5 py-1 text-md rounded-full text-xl font-black bg-white">
          {item}
        </Text>
      </View>
    </View>
  );
};

export default Counter;
