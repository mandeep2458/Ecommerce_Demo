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
import { UserContextProvider } from './src/context/UserContext';



  const Tab = createBottomTabNavigator();
  const Stack = createNativeStackNavigator<RootStackParamList>();
    
     
      function Tabs(){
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
             
              <Tab.Screen name='Cart' component={CartScreen} options={{
                tabBarIcon:({
                  focused,
                  size,
                  color
                })=>{
                  
                  let {carts}= getCartContext();
                  return (
                    <View style={{position:"relative"}}>

                      <MaterialCommunityIcons name={"cart"} size={size} color={color}/>
                      <View style={{borderRadius:7,
                        backgroundColor:color, justifyContent:"center",alignItems:"center",
                        height:15,width:15, position:"absolute",top:-10,right:-5,}}>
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
      function App() {
          
            
        return (
          
              <SafeAreaProvider>
                        <SafeAreaView style={{ flex: 1 }} edges={['top']}>
                        <StatusBar barStyle="dark-content" backgroundColor="#FDF0F3"/>
                  <CartProvider>
                     <LikedItemContextProvider>
                           <UserContextProvider>
                                <NavigationContainer>
                                      <Stack.Navigator screenOptions={
                                        {
                                          headerShown:false,
                                        }}>
                                        <Stack.Screen name="MainTabs" component={Tabs} />
                                        <Stack.Screen name="ProductDetails" component={ProductDetailsScreen}  />
                                        <Stack.Screen name="CartScreen" component={CartScreen}  />
                                      </Stack.Navigator>
                                </NavigationContainer>
                           </UserContextProvider>
                           
                     </LikedItemContextProvider>
                          

                  
                  </CartProvider>
              
                </SafeAreaView>
          </SafeAreaProvider>
          
        
        );
}



export default App;
