import React from "react";
import { Modal, StatusBar, View } from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import CounterMenu from "../Counter/CounterMenu/CounterMenu";
import { IModalComponent } from "./ModalComponent.types";

const ModalComponent = ({ modal, setModal, component }: IModalComponent) => {
  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1">
        <Modal
          animationType="slide"
          transparent={true}
          visible={modal.modalVisible}
          onRequestClose={() => {
            setModal((prev) => ({ ...prev, modalVisible: !prev.modalVisible }));
          }}
        >
          <View className="flex-1 justify-center items-center bg-black bg-opacity-50">
            <View className="relative w-full h-full bg-slate-700 p-6 justify-between items-center rounded-lg">
              <View className="w-full flex-row justify-between items-center -mt-5">
                <FontAwesome
                  name="arrow-left"
                  size={30}
                  color="white"
                  className="mt-5"
                  onPress={() =>
                    setModal((prev) => ({
                      ...prev,
                      modalVisible: !prev.modalVisible,
                    }))
                  }
                />
                <CounterMenu />
              </View>

              {component}
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default ModalComponent;
