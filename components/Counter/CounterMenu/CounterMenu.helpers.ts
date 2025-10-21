import { IModal } from "@/types";
import { Dispatch, SetStateAction } from "react";

export const handleModal = (
  canOpenModal: boolean,
  setModal: Dispatch<SetStateAction<IModal>> | null,
  component: JSX.Element
) => {
  if (canOpenModal && setModal) {
    setModal((prev) => ({
      ...prev,
      modalVisible: true,
      modalComponent: component,
    }));
  }
};
