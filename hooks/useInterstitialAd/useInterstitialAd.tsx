import { useEffect, useState } from "react";
import { Platform, StatusBar } from "react-native";
import {
  InterstitialAd,
  AdEventType,
  TestIds,
} from "react-native-google-mobile-ads";

const adUnitId = __DEV__
  ? TestIds.INTERSTITIAL
  : "ca-app-pub-4773122170739043/7803203510";

const interstitial = InterstitialAd.createForAdRequest(adUnitId);

export const useInterstitialAd = () => {
  const [hasAdError, setHasAdError] = useState(false);
  const [count, setCount] = useState(0);
  const openAd = () => {
    setCount((prev) => prev + 1);
    if (!hasAdError && count !== 0 && count % 12 === 0) {
      setTimeout(() => {
        interstitial.show();
      }, 500);
    }
  };

  useEffect(() => {
    const unsubscribeError = interstitial.addAdEventListener(
      AdEventType.ERROR,
      () => {
        setHasAdError(true);
      }
    );

    const unsubscribeOpened = interstitial.addAdEventListener(
      AdEventType.OPENED,
      () => {
        if (Platform.OS === "ios") {
          // Prevent the close button from being unreachable by hiding the status bar on iOS
          StatusBar.setHidden(true);
        }
      }
    );

    const unsubscribeClosed = interstitial.addAdEventListener(
      AdEventType.CLOSED,
      () => {
        if (Platform.OS === "ios") {
          StatusBar.setHidden(false);
        }
        interstitial.load();
      }
    );
    setHasAdError(false);
    // Start loading the interstitial straight away
    interstitial.load();

    // Unsubscribe from events on unmount
    return () => {
      unsubscribeError();
      unsubscribeOpened();
      unsubscribeClosed();
    };
  }, []);

  // No advert ready to show yet
  if (hasAdError) {
    return null;
  }

  return openAd;
};
