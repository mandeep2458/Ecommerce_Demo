import { BottomTabNavigationOptions } from "@react-navigation/bottom-tabs";
import { PlatformPressable } from "@react-navigation/elements";
import { NavigationRoute, ParamListBase } from "@react-navigation/native";
import { useEffect } from "react";
import { Pressable,StyleSheet,View,Text } from "react-native";
import Animated, { interpolate, useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import { icons } from "../constants/Icons";
import AnimatedText from 'react-native-reanimated'
import { getCartContext } from "../context/CartContext";

export function TabbarButton({
    onPress,
    onLongPress,
    isFocused,
    routeName,
    color,
    name
    }:
    {
        onPress:()=>void,
        onLongPress:()=>void,
        isFocused:boolean,
        routeName:string,
        color:string,
        name:string
    }){
    const scale=useSharedValue(0);
      useEffect(()=>{
         scale.value=withSpring(typeof isFocused==='boolean'?(isFocused?1:0):isFocused,{duration:350});
      },[scale,isFocused])
       
      const animatedIconStyle=useAnimatedStyle(()=>{
        const scaleValue=interpolate(scale.value,[0,1],[1,1.2]);
        const top=interpolate(scale.value,[0,1],[0,9]);
        return {transform:[{
          scale:scaleValue
        }],top}
       });
    
    
       const animatedTextStyle=useAnimatedStyle(()=>{
        const scaleValue=interpolate(scale.value,[0,1],[1,0]);
        return {
          transform:[{
          scale:scaleValue,
        }],}
       });
       let {carts}= getCartContext();
       
       return (  <Pressable
            onPress={onPress} 
            onLongPress={onLongPress}
            style={styles.tabbarItem}>
          {
              routeName=="Cart"?(
                              <View>
                                   { carts.length>0&&(
                                      <View style={{borderRadius:7,
                                        backgroundColor:color, justifyContent:"center",alignItems:"center",
                                        height:15,width:15, position:"absolute",top:-10,right:-10,}}>
                                        <Text style={{color:"#ffff",fontSize:10,fontWeight:"500"}}>{carts.length}</Text>
                                  
                                   
                                    
                                      </View>
                                   )
                                      
                                   }
                                   
                                      <Animated.View style={animatedIconStyle}>
                                            {          
                                            icons[routeName as keyof typeof icons]({
                                                  color: isFocused ? "#fff" : "#000",
                                            })}
                                      </Animated.View>
                                </View>
             
                                  
                                ):(
                                   <Animated.View style={animatedIconStyle}>
                                      {          
                                      icons[routeName as keyof typeof icons]({
                                            color: isFocused ? "#fff" : "#000",
                                      })}
                                      </Animated.View>
                                )
          }
         
          
            <AnimatedText.Text style={[{ color: isFocused ? "#E55B5B" : "#000" },animatedTextStyle]}>
              {name}
            </AnimatedText.Text>
          </Pressable>);
}
       const styles=StyleSheet.create({
         tabbarItem:{
            flex:1,
            justifyContent:'center',
            alignItems:'center',
            gap:5
    }})