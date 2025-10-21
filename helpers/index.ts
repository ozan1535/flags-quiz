import { Dispatch, SetStateAction } from "react";
import { Alert, ImageSourcePropType, Vibration } from "react-native";
import {
  ICurrentParty,
  IModal,
  IPolitician,
  IQuestionItems,
  IQuestionItemsOption,
} from "@/types";
import { handleModal } from "@/components/Counter/CounterMenu/CounterMenu.helpers";

export const openModal = (
  setModal: Dispatch<SetStateAction<IModal>>,
  comp: JSX.Element
) => {
  setModal((prev) => ({ ...prev, modalVisible: true, modalComponent: comp }));
};

export const getRandomNumber = (number: number) => {
  return Math.floor(Math.random() * number);
};

/* export const getSelectedPartyOrLeaderItems = (
  questionType: number,
  countries: ICurrentParty[],
  askedQuestionIndexes,
  pushNewQuestionIndex
) => {
  const getRandomItem = (array: ICurrentParty[] | IPolitician[]) =>
    array[getRandomNumber(array.length)];

  if ([0].includes(questionType)) {
    return getRandomItem(countries);
  }

  return getRandomItem(countries);
}; */

/* export const getSelectedPartyOrLeaderItems = (
  questionType: number,
  countries: ICurrentParty[],
  askedQuestionIndexes: number[], // Assuming this is an array of indexes
  pushNewQuestionIndex: (index: number | string) => void // Assuming it's a function to store the new question index
) => {
  const getRandomItem = (array: ICurrentParty[] | IPolitician[]) =>
    array[getRandomNumber(array.length)];
  // Filter out countries that have already been asked
  const filteredCountries = countries.filter(
    (_, index) => !askedQuestionIndexes.includes(index)
  );

  if ([0].includes(questionType)) {
    // If there are any countries left after filtering, pick one
    if (filteredCountries.length > 0) {
      const randomCountry = getRandomItem(filteredCountries);
      // Optionally, push the new question index into the askedQuestionIndexes if needed
      pushNewQuestionIndex(countries.indexOf(randomCountry));
      return randomCountry;
    }
    if (filteredCountries.length === 0) {
      pushNewQuestionIndex("delete");
      return getSelectedPartyOrLeaderItems(
        questionType,
        countries,
        askedQuestionIndexes,
        pushNewQuestionIndex
      );
    }
  }

  // If questionType isn't 0, still return a random country from filtered list
  if (filteredCountries.length > 0) {
    const randomCountry = getRandomItem(filteredCountries);
    pushNewQuestionIndex(countries.indexOf(randomCountry));
    return randomCountry;
  }

  pushNewQuestionIndex("delete");
  getSelectedPartyOrLeaderItems(
    questionType,
    countries,
    askedQuestionIndexes,
    pushNewQuestionIndex
  );
}; */

export const getSelectedPartyOrLeaderItems = (
  questionType: number,
  countries: ICurrentParty[],
  askedQuestionIndexes: number[], // Array of indexes already asked
  pushNewQuestionIndex: (index: number | string) => void // Function to update the indexes
) => {
  const getRandomItem = (array: ICurrentParty[] | IPolitician[]) =>
    array[getRandomNumber(array.length)];

  // Filter out countries that have already been asked
  const filteredCountries = countries.filter(
    (_, index) => !askedQuestionIndexes.includes(index)
  );

  // If no countries are left to pick, reset the asked indexes
  if (filteredCountries.length === 0) {
    // Clear the asked question indexes so we can start fresh
    pushNewQuestionIndex("delete");
    // After resetting, we should call the function again with the same parameters
    return getSelectedPartyOrLeaderItems(
      questionType,
      countries,
      [], // Reset the asked indexes to start fresh
      pushNewQuestionIndex
    );
  }

  let randomCountry;

  if ([0].includes(questionType)) {
    // If questionType is 0, pick a random country from filtered list
    randomCountry = getRandomItem(filteredCountries);
  } else {
    // If not, pick a random country from filtered list
    randomCountry = getRandomItem(filteredCountries);
  }

  // Add the index of the selected country to the asked question indexes
  pushNewQuestionIndex(countries.indexOf(randomCountry));

  return randomCountry; // Return the selected country
};

export const getSelectedPropertyOfCurrentPartiesOrLeaders = (
  items: ICurrentParty[] | IPolitician[],
  type: keyof (ICurrentParty | IPolitician)
) => {
  return items.map((item) => item[type]);
};

export const getRandomOptions = (
  filteredItems: (string | ImageSourcePropType)[]
) => {
  const uniqueItems = [...new Set(filteredItems)];

  return uniqueItems
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)
    .map((party) => ({
      name: party.name,
      isPressed: false,
      image: party.image,
    }));
};

export const getFinalOptions = (
  type: keyof (ICurrentParty | IPolitician),
  selectedPartyItems: IPolitician | ICurrentParty,
  filteredItems: (string | ImageSourcePropType)[]
) => {
  return [
    {
      name: selectedPartyItems[type],
      isPressed: false,
      image: selectedPartyItems.image,
    },
    ...getRandomOptions(filteredItems),
  ].sort(() => Math.random() - 0.5);
};

export const getFinalQuestionItems = (
  items: ICurrentParty[] | IPolitician[],
  property: keyof (ICurrentParty | IPolitician),
  selectedPartyOrLeaderItems: ICurrentParty | IPolitician,
  setQuestionItems: Dispatch<SetStateAction<IQuestionItems>>,
  question: string
) => {
  /* const filteredItems = getSelectedPropertyOfCurrentPartiesOrLeaders(
    items,
    property
  ).filter((item) => item !== selectedPartyOrLeaderItems[property]); */
  const filteredItems = items.filter(
    (item) => item[property] !== selectedPartyOrLeaderItems[property]
  );

  setQuestionItems((prev) => ({
    ...prev,
    question,
    answer: selectedPartyOrLeaderItems[property],
    options: getFinalOptions(
      property,
      selectedPartyOrLeaderItems,
      filteredItems
    ),
    media: selectedPartyOrLeaderItems.image,
  }));
};

export const getQuestionItems = (
  countries: ICurrentParty[],
  setQuestionItems: Dispatch<SetStateAction<IQuestionItems>>,
  setHasCorrectAnswerFound: Dispatch<SetStateAction<boolean>>,
  askedQuestionIndexes,
  pushNewQuestionIndex
) => {
  setHasCorrectAnswerFound(false);
  const questionType = getRandomNumber(1);
  const questionAskingType = getRandomNumber(2);

  setQuestionItems((prev) => ({ ...prev, questionAskingType }));

  const selectedPartyOrLeaderItems = getSelectedPartyOrLeaderItems(
    questionType,
    countries,
    askedQuestionIndexes,
    pushNewQuestionIndex
  );

  switch (questionType) {
    case 0:
      getFinalQuestionItems(
        countries,
        "name",
        selectedPartyOrLeaderItems,
        setQuestionItems,
        selectedPartyOrLeaderItems.name
      );

      break;
    default:
      getFinalQuestionItems(
        countries,
        "name",
        selectedPartyOrLeaderItems,
        setQuestionItems,
        selectedPartyOrLeaderItems.name
      );
      break;
  }
};

export const handleAnswer = (
  selectedOption: IQuestionItemsOption,
  health: number,
  setQuestionItems: Dispatch<SetStateAction<IQuestionItems>>,
  options: IQuestionItemsOption[],
  answer: string | number | ImageSourcePropType,
  setMoney: (money: number) => void,
  money: number,
  handleCorrectAnswers: (count: number) => void,
  correctAnswersCount: number,
  countries: ICurrentParty[],
  setHealth: (health: number) => void,
  setHasCorrectAnswerFound: Dispatch<SetStateAction<boolean>>,
  askedQuestionIndexes,
  pushNewQuestionIndex,
  openAd,
  setModal,
  component
) => {
  if (health < 1) {
    showHealthWarning(setModal, component);
    return;
  }

  const updatedOptions = updateOptions(selectedOption, options);
  setQuestionItems((prevState) => ({
    ...prevState,
    options: updatedOptions,
  }));

  if (isCorrectAnswer(selectedOption, answer)) {
    handleCorrectAnswer(
      setMoney,
      money,
      handleCorrectAnswers,
      correctAnswersCount,
      countries,
      setQuestionItems,
      setHasCorrectAnswerFound,
      askedQuestionIndexes,
      pushNewQuestionIndex
    );
    if (openAd) {
      openAd();
    }
  } else {
    Vibration.vibrate();
    handleIncorrectAnswer(setHealth, health);
    if (
      updatedOptions.filter((option) => option.isPressed === false).length === 1
    ) {
      setQuestionItems((prevState) => ({
        ...prevState,
        options: options.map((option) => {
          return { isPressed: true, name: option.name, image: option.image };
        }),
      }));
      setHasCorrectAnswerFound(true);
      setTimeout(() => {
        getQuestionItems(
          countries,
          setQuestionItems,
          setHasCorrectAnswerFound,
          askedQuestionIndexes,
          pushNewQuestionIndex
        );
      }, 750);
    }
  }
};

const showHealthWarning = (setModal, component) => {
  Alert.alert(
    "You're out of energy!",
    "You need to gather more energy to keep going.",
    [
      {
        text: "Ok",
        onPress: () => {
          handleModal(true, setModal, component);
        },
      },
    ]
  );
};

const updateOptions = (
  selectedOption: IQuestionItemsOption,
  options: IQuestionItemsOption[]
) => {
  return options.map((option) =>
    option.name === selectedOption.name
      ? { ...option, isPressed: true }
      : option
  );
};

const isCorrectAnswer = (
  selectedOption: IQuestionItemsOption,
  answer: string | number | ImageSourcePropType
) => {
  return selectedOption.name === answer;
};

const handleCorrectAnswer = (
  setMoney: (money: number) => void,
  money: number,
  handleCorrectAnswers: (count: number) => void,
  correctAnswersCount: number,
  countries: ICurrentParty[],
  setQuestionItems: Dispatch<SetStateAction<IQuestionItems>>,
  setHasCorrectAnswerFound: Dispatch<SetStateAction<boolean>>,
  askedQuestionIndexes,
  pushNewQuestionIndex
) => {
  setHasCorrectAnswerFound(true);
  setMoney(money + 3);
  if (correctAnswersCount < 10) {
    handleCorrectAnswers(correctAnswersCount + 1);
  }
  setTimeout(() => {
    getQuestionItems(
      countries,
      setQuestionItems,
      setHasCorrectAnswerFound,
      askedQuestionIndexes,
      pushNewQuestionIndex
    );
  }, 750);
};

const handleIncorrectAnswer = (
  setHealth: (health: number) => void,
  health: number
) => {
  setHealth(health - 1);
};

export const getBorderColor = (
  isPressed: boolean,
  optionName: string | number | ImageSourcePropType,
  answer: string | ImageSourcePropType
) => {
  if (!isPressed) return "border-white";
  return optionName === answer ? "border-green-500" : "border-red-500";
};
/* 

Check later. It doesn't work when it is used as a helper.
export const getOptionStyles = (option, answer, questionAskingType) => {
  const isPressedAndCorrect = option.isPressed && option.name === answer;
  const isPressedAndIncorrect = option.isPressed && option.name !== answer;

  const baseStyle =
    questionAskingType === 0
      ? "w-full border border-white rounded-lg justify-center items-center p-5 mb-3 min-h-12 flex-wrap"
      : "w-48 m-2 h-28";

  const pressedClass = isPressedAndCorrect
    ? "bg-green-500"
    : isPressedAndIncorrect
    ? "bg-red-500"
    : "";

  return `${baseStyle} ${pressedClass}`;
};

*/
