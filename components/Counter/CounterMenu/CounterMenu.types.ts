import { Dispatch, SetStateAction } from "react";
import { IModal } from "../../../types";

export interface ICounterMenu {
  canOpenModal?: boolean;
  setModal?: Dispatch<SetStateAction<IModal>> | null;
}
