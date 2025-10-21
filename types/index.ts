import { Dispatch, SetStateAction } from "react";
import { ImageSourcePropType } from "react-native";

export interface IModal {
  modalVisible: boolean;
  modalComponent: null | JSX.Element;
}

export interface IQuestionItemsOption {
  name: string | number | ImageSourcePropType;
  isPressed: boolean;
}

export interface IQuestionItems {
  question: string;
  answer: string | number | ImageSourcePropType;
  options: IQuestionItemsOption[];
  media: ImageSourcePropType;
  questionAskingType: number;
}

export interface ICurrentPartyAndPolitician {
  uri: ImageSourcePropType;
  name: string;
  birth: number;
}

export interface ICurrentParty extends ICurrentPartyAndPolitician {
  chairman: string;
}
export interface IPolitician extends ICurrentPartyAndPolitician {
  dead: number | null;
  wasPresident: boolean;
  wasPrimeMinister?: boolean;
}
