import { FlatList, StyleSheet, View,Text,Image } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Header from "../../components/Header";
import CartItem from'../../components/CartItem'
import  AsyncStorage  from "@react-native-async-storage/async-storage";
import ProductCartItem from "../../models/ProductCartItem";
import Button from "../../components/Button"
import { CartContext, getCartContext } from "../../context/CartContext";
import { NativeStackNavigationProp, NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../types/RootStackParamList";
import { useNavigation } from "@react-navigation/native";

type CartScreenPropsType=NativeStackScreenProps<RootStackParamList,'CartScreen'>;

function CartScreen(){
   
     const {deleteCartItem,carts,totalPrice}=getCartContext()
     const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList,'CartScreen'>>();
     
 
  
  return(
   <LinearGradient colors={['#FDF0F3', '#FFFBFC']} style={{flex:1}}>
        <View >
              <Header isSecondScreen={true} title="My Cart" onLeftIconTap={()=>{
               navigation.pop();
              }}/>
                
                <View style={styles.container}>
                  {
                    carts.length>0?(
                          <FlatList  data={carts} ListFooterComponent={<>
                          <View style={{padding:20,gap:20}}>
                              <View style={styles.titleAndValueContainer}> 
                                    <Text style={styles.title}>Total:</Text>
                                    <Text style={styles.value}>${totalPrice}</Text>

                              </View>
                              <View style={styles.titleAndValueContainer}> 
                                  <Text style={styles.title}>Shipping:</Text>
                                  <Text style={styles.value}>$00.0</Text>

                              </View>
                              <View style={styles.divider}/>
                              <View style={styles.titleAndValueContainer}> 
                                  <Text style={styles.title}>Grand Total:</Text>
                                  <Text style={styles.value}>${totalPrice}</Text>

                              </View>
                                      <Button title="Checkout" onClick={()=>{}}/>

                          </View>
                  
                    </>} renderItem={({item})=>{
                  return <CartItem image={item.image} title={item.title} qty={item.quantity}
                          size={item.size} price={item.price} color={item.color} onDeleteTap={()=>deleteCartItem(item.id)}/>
                }}/>
                    ):(
                      <View style={styles.emptyView}>
                       <Image source={require("../../assets/empty_cart.png")} style={{height:400,width:400}}/>
                      </View>
                    )
                    
                  }
                     
             
                </View>
              
                
        </View>
   </LinearGradient>
  );
}
export default CartScreen;
const styles=StyleSheet.create({
  container:{
    paddingBottom:150
  },
  emptyView:{
  
   paddingTop:100,
   alignItems:'center',
    verticalAlign:'middle',
  },
  titleAndValueContainer:{
      flexDirection:"row",
      justifyContent:"space-between",
  },
  title:{
   
        fontSize:17,
        color:'#9C9C9C',
        fontWeight:"600"
  },
  value:{
     fontSize:17,
        color:'#9C9C9C',
        fontWeight:"600"
  },
  divider:{
    backgroundColor:"#9C9C9C",
    height:2
  },
  checkOutButton:{
    verticalAlign:"bottom"
  }
});