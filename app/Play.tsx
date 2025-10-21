import { View, Image, Text, TouchableOpacity } from "react-native";
import React, { useContext, useEffect, useState } from "react";
import { FontAwesome } from "@expo/vector-icons";
import { Link } from "expo-router";
import CounterMenu from "@/components/Counter/CounterMenu/CounterMenu";
import { PlayerInformationContext } from "@/context/PlayerInformation";
import { getQuestionItems, handleAnswer } from "@/helpers";
import { IModal, IQuestionItems } from "@/types";
import { countries } from "@/assets/data";
import { useInterstitialAd } from "@/hooks/useInterstitialAd/useInterstitialAd";
import Earn from "@/components/Earn/Earn";
import ModalComponent from "@/components/ModalComponent/ModalComponent";

const Play = () => {
  const openAd = useInterstitialAd();
  const {
    correctAnswersCount,
    handleCorrectAnswers,
    health,
    setHealth,
    money,
    setMoney,
    askedQuestionIndexes,
    pushNewQuestionIndex,
  } = useContext(PlayerInformationContext);

  const [questionItems, setQuestionItems] = useState<IQuestionItems>({
    question: "",
    answer: "",
    options: [],
    media: "",
    questionAskingType: 0,
  });

  const [modal, setModal] = useState<IModal>({
    modalVisible: false,
    modalComponent: null,
  });

  const { modalVisible, modalComponent } = modal;

  const [hasCorrectAnswerFound, setHasCorrectAnswerFound] = useState(false);

  const { question, answer, options, media, questionAskingType } =
    questionItems;
  useEffect(() => {
    getQuestionItems(
      countries,
      setQuestionItems,
      setHasCorrectAnswerFound,
      askedQuestionIndexes,
      pushNewQuestionIndex
    );
  }, []);

  const getOptionStyles = (option, answer, questionAskingType) => {
    const isPressedAndCorrect = option.isPressed && option.name === answer;
    const isPressedAndIncorrect = option.isPressed && option.name !== answer;

    const baseStyle =
      questionAskingType === 0
        ? "w-full border border-white rounded-lg justify-center items-center p-5 mb-3 min-h-12 flex-wrap"
        : "w-[45%] m-2 h-28 rounded-xl";

    const pressedClass = isPressedAndCorrect
      ? "bg-green-500"
      : isPressedAndIncorrect
      ? "bg-red-500"
      : "";

    return `${baseStyle} ${pressedClass}`;
  };

  return (
    <View className={`flex-1 bg-slate-700 justify-between items-center p-5`}>
      <View className="w-full flex-row justify-between items-center">
        <Link href="/Home" className="mt-5">
          <FontAwesome name="arrow-left" size={30} color="white" />
        </Link>
        <CounterMenu />
      </View>

      {modalVisible && (
        <ModalComponent
          modal={modal}
          setModal={setModal}
          component={modalComponent}
        />
      )}

      {questionAskingType === 0 ? (
        <Image
          source={{ uri: media }}
          style={{
            width: "100%",
            height: "30%",
            resizeMode: "contain",
            backgroundColor: "rgba(255,255,255,0.1)",
            borderRadius: 10,
          }}
        />
      ) : (
        <Text className="text-5xl font-bold text-center text-white mt-20 mb-32">
          {question}
        </Text>
      )}

      <View className="mb-10 flex-row flex-wrap justify-between w-full">
        {options.map((option, index) => (
          <TouchableOpacity
            key={index}
            className={getOptionStyles(option, answer, questionAskingType)}
            onPress={() =>
              handleAnswer(
                option,
                health,
                setQuestionItems,
                options,
                answer,
                setMoney,
                money,
                handleCorrectAnswers,
                correctAnswersCount,
                countries,
                setHealth,
                setHasCorrectAnswerFound,
                askedQuestionIndexes,
                pushNewQuestionIndex,
                openAd,
                setModal,
                <Earn />
              )
            }
            disabled={hasCorrectAnswerFound || option.isPressed ? true : false}
          >
            {questionAskingType === 0 ? (
              <Text className="w-full text-lg text-white text-center flex-wrap font-black">
                {option.name}
              </Text>
            ) : (
              <Image
                source={{ uri: option.image }}
                style={{
                  width: "100%",
                  height: "100%",
                  resizeMode: "contain",
                  backgroundColor: "rgba(255,255,255,0.1)",
                  borderRadius: 10,
                }}
              />
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default Play;
