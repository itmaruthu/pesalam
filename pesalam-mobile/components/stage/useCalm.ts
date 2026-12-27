import { useEffect, useState } from "react";
import { AccessibilityInfo } from "react-native";

/** True when the learner's phone asks for less movement. */
export function useCalm() {
  const [calm, setCalm] = useState(false);
  useEffect(() => {
    let here = true;
    AccessibilityInfo.isReduceMotionEnabled().then((on) => { if (here) setCalm(on); }).catch(() => {});
    const sub = AccessibilityInfo.addEventListener("reduceMotionChanged", setCalm);
    return () => { here = false; sub.remove(); };
  }, []);
  return calm;
}
