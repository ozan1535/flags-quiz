import { View, Text, Image } from "react-native";
import { Link } from "expo-router";
import { useState } from "react";
import ModalComponent from "@/components/ModalComponent/ModalComponent";
import Tasks from "@/components/Tasks/Tasks";
import Earn from "@/components/Earn/Earn";
import CounterMenu from "@/components/Counter/CounterMenu/CounterMenu";
import { IModal } from "@/types/index";
import { openModal } from "@/helpers/index";

const Home = () => {
  const [modal, setModal] = useState<IModal>({
    modalVisible: false,
    modalComponent: null,
  });

  const { modalVisible, modalComponent } = modal;

  return (
    <View className="flex-1 bg-slate-700 justify-between items-center">
      <View className="mr-5">
        <CounterMenu canOpenModal={true} setModal={setModal} />
      </View>
      {modalVisible && (
        <ModalComponent
          modal={modal}
          setModal={setModal}
          component={modalComponent}
        />
      )}
      <View className="flex-1 justify-center items-center mb-10 pb-20">
        <View>
          <Image
            source={require("@/assets/images/game-logo.png")}
            className="w-32 h-32 rounded-lg mb-8"
          />
        </View>
        <Link
          href="/Play"
          className="text-white text-5xl font-bold mb-5 font-sans"
        >
          Play
        </Link>
        <Text
          className="text-white text-2xl font-sans text-center"
          onPress={() => openModal(setModal, <Tasks />)}
        >
          Tasks
        </Text>
        <Text
          className="text-white text-2xl font-sans text-center mt-3"
          onPress={() => openModal(setModal, <Earn />)}
        >
          Earn
        </Text>
      </View>
    </View>
  );
};

export default Home;
