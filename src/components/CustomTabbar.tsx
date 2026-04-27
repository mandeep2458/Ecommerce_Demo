import { View ,StyleSheet, LayoutChangeEvent} from 'react-native';
import { useIsFocused, useLinkBuilder, useTheme } from '@react-navigation/native';
import { Text, PlatformPressable } from '@react-navigation/elements';
import {BottomTabBarProps} from '@react-navigation/bottom-tabs'
import React, { useEffect, useState } from 'react';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwsome6 from "react-native-vector-icons/FontAwesome6";
import { JSX } from 'react/jsx-runtime';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, } from 'react-native-reanimated';
import { TabbarButton } from './TabbarButton';


export function CustomTabbar({ state, descriptors, navigation }:BottomTabBarProps) {
  const { colors } = useTheme();
  const { buildHref } = useLinkBuilder();
  type TabIconName = "home" | "like" | "cart" | "account";

 const [dimensions, setDimensions] = useState({height: 20, width: 100})
  
  const buttonwidth = dimensions. width / state. routes. length;
  const onTabbarLayout=(e:LayoutChangeEvent)=>{
    setDimensions({
      height:e.nativeEvent.layout.height,
      width:e.nativeEvent.layout.width,
    })
  }
  const tabPositionX=useSharedValue(0);
  const animatedStyle=useAnimatedStyle(()=>{
    return {
      transform:[{translateX:tabPositionX.value}]
    }
  });
  return (
    <View onLayout={onTabbarLayout} style={styles.tabbar}>
      <Animated.View style={[animatedStyle,{
        position:'absolute',
        backgroundColor:'#E55B5B',
        borderRadius:30,
        marginHorizontal:12,
        height:dimensions.height-15,
        width:buttonwidth-25
      }]}/>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
              ? options.title
              : route.name;
          const name=route.name;
          const isFocused = state.index === index;

          const onPress = () => {
              tabPositionX.value=withSpring(buttonwidth*index,{duration:700})
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
          
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        return (
          <TabbarButton key={route.name} onPress={onPress} onLongPress={onLongPress} isFocused={isFocused} routeName={route.name}
          color={isFocused?'#E55B5B':'#000'} name={name} />
         
        );
      })}
    </View>
  );
}
const styles=StyleSheet.create({
       tabbar: {
            position: "absolute",
            bottom: 30,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            backgroundColor: "#fff",
            marginHorizontal: 80,
            paddingVertical: 10,
            paddingHorizontal: 0,
            borderRadius: 35,
            width:350,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 6 },
            shadowOpacity: 0.15,
            shadowRadius: 8,
            alignSelf:"center",
            elevation: 8,
},

         shadowProp: {
            shadowColor: '#171717',
            shadowOffset: {width: -2, height: 4},
            shadowOpacity: 0.2,
            shadowRadius: 3,
        },

   
    });