import { useContext, useEffect, useState } from "react";
import { Alert } from "react-native";
import {
  AdEventType,
  RewardedAd,
  RewardedAdEventType,
  TestIds,
} from "react-native-google-mobile-ads";
import { PlayerInformationContext } from "@/context/PlayerInformation";

const adUnitId = __DEV__
  ? TestIds.REWARDED
  : "ca-app-pub-4773122170739043/2554746261";

const rewarded = RewardedAd.createForAdRequest(adUnitId);

export const useRewardedAd = () => {
  const { money, setMoney, seenAdsCount, handleSeenAdsCount } = useContext(
    PlayerInformationContext
  );
  const [canShowAds, setCanShowAds] = useState(true);
  const watchAd = () => {
    if (canShowAds) {
      rewarded.show();
    }
  };

  useEffect(() => {
    const unsubscribeLoaded = rewarded.addAdEventListener(
      AdEventType.ERROR,
      () => {
        setCanShowAds(false);
      }
    );
    const unsubscribeClosed = rewarded.addAdEventListener(
      AdEventType.CLOSED,
      () => {
        rewarded.load();
        if (seenAdsCount < 10) {
          handleSeenAdsCount(seenAdsCount + 1);
        }
        Alert.alert("Congrats!", "You won a reward by watching the ad.");
      }
    );
    const unsubscribeEarned = rewarded.addAdEventListener(
      RewardedAdEventType.EARNED_REWARD,
      (reward) => {
        setMoney(money + 30);
      }
    );

    rewarded.load();

    return () => {
      unsubscribeLoaded();
      unsubscribeEarned();
      unsubscribeClosed();
    };
  }, [money]);

  // No advert ready to show yet
  if (!canShowAds) {
    return null;
  }

  return watchAd;
};
