/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, Text, View } from 'react-native';
import{NavigationContainer} from '@react-navigation/native'
import Entypo from "react-native-vector-icons/Entypo";
import AntDesign from "react-native-vector-icons/AntDesign";

import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import FontAwsome6 from "react-native-vector-icons/FontAwesome6";

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from './src/screens/home/HomeScreen';
import CartScreen from './src/screens/cart/CartScreen';

import ProductDetailsScreen from './src/screens/home/ProductDetailsScreen';

import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ProductItem } from './src/models/Product';
import { RootStackParamList } from './src/types/RootStackParamList';
import LikeScreen from './src/screens/like/LikeScreen';
import CartProvider, { CartContext, getCartContext } from './src/context/CartContext';
import { LikedItemContextProvider } from './src/context/LikeContext';
import { CustomTabbar } from './src/components/CustomTabbar';
import ProfileScreen from './src/screens/profile/ProfileScreen';
import { UserImageContextProvider } from './src/context/UserImageContext';
import LoginScreen from './src/screens/auth/LoginScreen';
import { useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { firebase_auth } from './FirebaseConfig';
import  AsyncStorage  from "@react-native-async-storage/async-storage";
import { UserData_KEY } from './src/constants/Constants';
import { UserContext } from './src/context/UserContext';
import { createDrawerNavigator, DrawerContent, DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';




  const Tab = createBottomTabNavigator();
  const Drawer = createDrawerNavigator();
  const Stack = createNativeStackNavigator<RootStackParamList>();
    

      function TabNavigator(){
              return( <Tab.Navigator tabBar={props=><CustomTabbar {...props}/>} screenOptions={{
                      headerShown:false,
                      tabBarShowLabel:false,
                      tabBarActiveTintColor:"#E55B5B"
                    }}>

               <Tab.Screen name='Home' component={HomeScreen} options={{
                tabBarIcon:({
                  focused,
                  size,
                  color
                })=>{
                  return <Entypo name={"home"} size={size} color={color}/>
                }}}/>

                   <Tab.Screen name='Like' component={LikeScreen} options={{
                    tabBarIcon:({
                      focused,
                      size,
                      color
                    })=>{
                      return <AntDesign name={"heart"} size={size} color={color}/>
                    }
                  }}/>

              <Tab.Screen name='Cart' component={CartScreen}
               options={{
                tabBarIcon:({
                  focused,
                  size,
                  color
                })=>{

                  let {carts}= getCartContext();
                  return (
                    <View style={{position:"relative"}}>

                      <MaterialCommunityIcons name={"cart"} size={size} color={color}/>
                      <View style={{borderRadius:7,backgroundColor:color, justifyContent:"center",
                        alignItems:"center", height:15,width:15, position:"absolute",top:-10,right:-5,}}>
                        <Text style={{color:"#ffff",fontSize:10,fontWeight:"500"}}>{carts.length}</Text>
                      </View>
                    </View>
                );
                }
              }}/>
              <Tab.Screen name='Account' component={ProfileScreen} options={{
                tabBarIcon:({
                  focused,
                  size,
                  color
                })=>{
                  return <FontAwsome6 name={"user-large"} size={20} color={color}/>
                }
              }}/>

                    </Tab.Navigator>);
      }
      function DrawerNavigator(){
        return(
           <Drawer.Navigator  screenOptions={{
                      headerShown:false,}} drawerContent={props=>(
                        <DrawerContentScrollView {...props}>
                           <DrawerItem label={'Home'} onPress={()=>{
                            // props.navigation.navigate('Tabs');
                            // props.navigation.getParent()?.navigate('Home');
                              props.navigation.navigate('Tabs', { screen: 'Home' });

                           }}/>
                             <DrawerItem label={'Like'} onPress={()=>{
                            // props.navigation.navigate('Tabs');
                            // props.navigation.getParent()?.navigate('Like');
                            props.navigation.navigate('Tabs', { screen: 'Like' });

                           }}/>
                            <DrawerItem label={'Cart'} onPress={()=>{
                            // props.navigation.navigate('Tabs');
                            // props.navigation.getParent()?.navigate('Cart');
                             props.navigation.navigate('Tabs', { screen: 'Cart' });

                           }}/>
                             <DrawerItem label={'Profile'} onPress={()=>{
                              props.navigation.navigate('Tabs', { screen: 'Account' });

                            // props.navigation.navigate('Tabs');
                            // props.navigation.getParent()?.navigate('Account');
                           }}/>
                        </DrawerContentScrollView>
                      )}>

                         <Drawer.Screen name="Tabs" component={TabNavigator} />

          </Drawer.Navigator>
        );
      }
      function App() {
         const[user,setUser]=useState<User|null>(null);
           useEffect(()=>{
            getUserData();
              onAuthStateChanged(firebase_auth,(user)=>{
                  setUser(user);
                  if(user){
                      AsyncStorage.setItem(UserData_KEY,JSON.stringify(user));
                  }
                   console.log("Current User:"+user);
              });
           },[]);
            const getUserData=async()=>{
              const loggedInUser= await AsyncStorage.getItem(UserData_KEY);
              if(loggedInUser){
                  const parsed = JSON.parse(loggedInUser);
                 
                  setUser(parsed);
                  
              }
            }
        return (
              <SafeAreaProvider>
                        <SafeAreaView style={{ flex: 1 }} edges={['top']}>
                        <StatusBar barStyle="dark-content" backgroundColor="#FDF0F3"/>
                        <UserContext.Provider value={user}>
                               <CartProvider>
                                      <LikedItemContextProvider>
                                            <UserImageContextProvider> 
                                                  <NavigationContainer>
                                                        <Stack.Navigator screenOptions={
                                                          {
                                                            headerShown:false,
                                                          }}>
                                                            {
                                                              user?(
                                                              // <Stack.Screen name="MainTabs" component={Tabs} />
                                                              <Stack.Screen name="Drawer" component={DrawerNavigator} />
                                                                   
                                                              ):(
                                                                  <Stack.Screen name="Login" component={LoginScreen} />
                                                              )
                                                            }
                                                          <Stack.Screen name="ProductDetails" component={ProductDetailsScreen}  />
                                                          <Stack.Screen name="Cart" component={CartScreen}  />
                                                        </Stack.Navigator>
                                                  </NavigationContainer>
                                            </UserImageContextProvider>
                                            
                                      </LikedItemContextProvider>
                                 </CartProvider>
                        </UserContext.Provider>
                 
              
                </SafeAreaView>
          </SafeAreaProvider>
          
        
        );
}



export default App;
