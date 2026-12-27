import React,{useEffect,useRef} from "react";
import {AccessibilityInfo,Animated,StyleSheet,Text,View} from "react-native";
import {useT} from "./HomeLanguage";
import type {SpeechTier} from "../lib/speechEval";

const reactions = {
  exact: {face:"🤩", title:"அருமை!", line:"You got it!", bg:"#dcf8df", color:"#145832"},
  close: {face:"😊", title:"நல்ல முயற்சி!", line:"You’re getting closer.", bg:"#fff0bf", color:"#754009"},
  retry: {face:"🤔", title:"மீண்டும் முயல்வோம்!", line:"Let’s listen and try again.", bg:"#e6efff", color:"#203e70"},
};

export function SpeechReaction({tier}:{tier:SpeechTier}){
  const t=useT();
  const item=reactions[tier];
  const motion=useRef(new Animated.Value(0)).current;
  useEffect(()=>{
    let active=true;
    motion.setValue(0);
    AccessibilityInfo.isReduceMotionEnabled().then(reduced=>{
      if(reduced || !active)return;
      Animated.sequence([
        Animated.timing(motion,{toValue:1,duration:230,useNativeDriver:true}),
        Animated.spring(motion,{toValue:0,friction:5,useNativeDriver:true}),
      ]).start();
    }).catch(()=>{});
    return ()=>{active=false;motion.stopAnimation();};
  },[tier,motion]);
  return <View accessibilityLiveRegion="polite" style={[s.panel,{backgroundColor:item.bg}]}>
    <Animated.Text accessible={false} style={[s.face,{transform:[
      {translateY:motion.interpolate({inputRange:[0,1],outputRange:[0,tier==="exact"?-10:-2]})},
      {rotate:motion.interpolate({inputRange:[0,1],outputRange:["0deg",tier==="retry"?"-12deg":"8deg"]})},
      {scale:motion.interpolate({inputRange:[0,1],outputRange:[1,tier==="exact"?1.25:1.06]})},
    ]}]}>{item.face}</Animated.Text>
    <View style={{flex:1}}>
      <Text style={[s.title,{color:item.color}]}>{item.title}{tier==="exact"?" ✨":""}</Text>
      <Text style={{fontWeight:"700",color:item.color}}>{t(item.line)}</Text>
    </View>
  </View>;
}
const s=StyleSheet.create({
  panel:{flexDirection:"row",alignItems:"center",gap:10,padding:12,borderRadius:16,marginVertical:5},
  face:{fontSize:36},title:{fontSize:17,fontWeight:"900"},
});
