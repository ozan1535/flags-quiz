import * as React from "react";
import { SafeAreaView, StatusBar, Text } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "./Home";
import Play from "./Play";
import "../global.css";
import { PlayerInformationProvider } from "./../context/PlayerInformation";

const Stack = createNativeStackNavigator();

/* const adUnitId = __DEV__
  ? TestIds.ADAPTIVE_BANNER
  : "ca-app-pub-4773122170739043/4519784843"; */

export default function App() {
  /*   const bannerRef = React.useRef<BannerAd>(null); */

  return (
    <SafeAreaView className="flex-1">
      <PlayerInformationProvider>
        <StatusBar barStyle={"dark-content"} />
        <Stack.Navigator>
          <Stack.Screen
            name="Home"
            component={Home}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Play"
            component={Play}
            options={{ headerShown: false }}
          />
        </Stack.Navigator>
      </PlayerInformationProvider>
      {/* <BannerAd
        ref={bannerRef}
        unitId={adUnitId}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
      /> */}
    </SafeAreaView>
  );
}
