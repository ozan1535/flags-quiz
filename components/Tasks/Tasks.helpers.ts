import { AlertStatic } from "react-native";

export const getMoneyAward = (
  award: number,
  type: string,
  handleFunction: (count: number) => void,
  money: number,
  setMoney: (money: number) => void,
  Alert: AlertStatic
) => {
  switch (type) {
    case "answer":
      handleFunction(0);
      break;
    case "ads":
      handleFunction(0);
      break;
    default:
      break;
  }
  setMoney(money + award);
  Alert.alert("Congrats!", `You earned ${award} golds!`);
};
