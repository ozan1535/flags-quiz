import { Dispatch, SetStateAction } from "react";
import { IModal } from "./../../types/index";

export interface IModalComponent {
  modal: IModal;
  setModal: Dispatch<SetStateAction<IModal>>;
  component: JSX.Element | null;
}
