import { View,Text, StyleSheet, FlatList,Image,TouchableOpacity,ScrollView } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import Header from "../../components/Header";
import { ProductItem, ProductResponse } from '../../models/Product';
import  Button  from '../../components/Button';
import  AsyncStorage  from "@react-native-async-storage/async-storage";
import ProductCartItem from "../../models/ProductCartItem"
import { CartContext, getCartContext } from "../../context/CartContext";
import { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from "../../types/RootStackParamList";
import AntDesign from 'react-native-vector-icons/AntDesign'
import Ionicons from "react-native-vector-icons/Ionicons";
import { getLikedItemContext } from "../../context/LikeContext";

type ProductDetailsPropsType=NativeStackScreenProps<RootStackParamList,'ProductDetails'>;
function ProductDetailsScreen( props:ProductDetailsPropsType ){
    const{navigation,route}=props;
      const {addLikedItem}=getLikedItemContext()
    
    const CART_KEY = 'cart_items';
    
    const cartItems:ProductCartItem[]=[];
    
     
    
      const {addCartItems}=getCartContext()
    
      const { productItem } = route.params;
    
      const[selectedSize,setSelectedSizeValue]=useState("");
      const[selectedColor,setselectedColor]=useState("transparent");
      const [isLiked,setLiked]=useState<boolean>(productItem.isLiked);
      const[quantity,setQuantity]=useState(1);
      const onSelectSize=(selectedSize:string)=>{
        setSelectedSizeValue(selectedSize);
      }
      const selectColor=(color:string)=>{
            setselectedColor(color);
      }
      const colors:string[]=["#9EACB6","#B55E43","#6478BA","#B08A5E","#599157","#3C3C6A"];
      const backIconTapped=()=>{
           navigation.goBack();
      }
      const onAddToCartClicked=(productItem:ProductItem)=>{   
             productItem.price=productItem.price*quantity;

          let item:ProductCartItem={
            id:productItem._id,
            title:productItem.title,
            image:productItem.image,
            color:selectedColor,
            size:selectedSize,
            price:productItem.price,
            quantity:quantity,
          }  
            addCartItems(item);
            navigation.navigate('Cart');
        //   if(cartItems.find((item)=>item.id==productItem._id)){
        //     cartItems.map((productCartItem)=>
        //     {
        //        if(productCartItem.id==productItem._id) {
        //         let index=cartItems.indexOf(productCartItem);
        //         cartItems.splice(index,1,item)
        //        }
        //     })
        //      addCartItems(cartItems);
        //   }else{
        //     const updatedCart = [...cartItems, item];
        //      addCartItems(updatedCart);

        //   }
         
      }
    const addQuantity=()=>{
      setQuantity(prev=>prev+1);
    }
    const removeQuantity=()=>{
        if(quantity==1)
            return;

            setQuantity(prev=>prev-1);

    }
     const onLikeButtonToggle=()=>{
            setLiked(prev=>prev=!prev);
            productItem.isLiked=!productItem.isLiked;
            addLikedItem(productItem);

     }
         
    return(
            <LinearGradient colors={['#FDF0F3', '#FFFBFC']} style={{flex:1}}>
        
                <View >
                     <Header isSecondScreen={true} title="Product Details"  onLeftIconTap={backIconTapped}/>
                     <ScrollView style={{marginTop:20}} contentContainerStyle={{paddingBottom:100}}>
                          <View >
                            <View >
                                <Image source={{
                                uri: productItem.image,
                                cache: 'force-cache',
                            }} style={styles.coverImage}/>
                            <View style={[styles.iconBorder]}>
                                       <TouchableOpacity onPress={()=>onLikeButtonToggle()}>
                                         <Ionicons
                                           size={25}
                                           color="#E55B5B"
                                          
                                           name={isLiked ? 'heart-sharp' : 'heart-outline'}
                                         />
                                       </TouchableOpacity>
                                     </View>
                            </View>
                           
                            <View style={styles.container}>
                                <View style={{ flexDirection:"row",justifyContent:"space-between"}}>

                                 <Text style={{color:"##938F8F",fontWeight:"300"}}>{productItem.brand}</Text>
                                   <View style={{flexDirection:"row"}}>
                                        <Text style={styles.price}>$ {productItem.price}</Text>
                                        <Text style={styles.oldPrice}>$ {productItem.oldPrice}</Text>
                                    </View>
                                
                                </View>
                                <View style={{ flexDirection:"row",justifyContent:"space-between"}}>
                                    <Text style={styles.title}>{productItem.title}</Text>
                                  
                                     <View style={{flexDirection:"row"}}>
                                    <AntDesign name="star" size={20} color={"#D9BB57"}/>
                                    <Text style={{fontSize:17,marginLeft:10}}>{productItem.rating}</Text>
                                </View>

                                </View>
                               
                                <View style={{gap:10}}>
                                    <Text>{productItem.description}</Text>
                                </View>
                                <View style={{flexDirection:"row"}}>
                                    <Text style={{fontWeight:"500",fontSize:15}}>Stock : </Text>
                                    <Text style={{fontSize:15}}>{productItem.stock}</Text>
                                </View>
                                
                                <View style={styles.sizeContainer}>
                                    <Text style={styles.title}>Size</Text>
                                     <FlatList data={productItem.size}  horizontal={true} showsHorizontalScrollIndicator={false}
                                      renderItem={({item})=>(
                                      <TouchableOpacity onPress={()=>onSelectSize(item)}>
                                            <View style={[styles.sizeValueContainer]}>
                                                    <Text style={[styles.size,selectedSize==item?{
                                                        color:"#E55B5B"
                                                    }:{
                                                        color:"#000000"
                                                    }]} >{item}</Text>
                                            </View>
                                      </TouchableOpacity>
                                     
                                      )}/>
                                </View>
                                <View style={{ gap:10}}>
                                    <Text style={styles.title}>Colors</Text>
                                    <FlatList data={colors} horizontal={true} renderItem={({item})=>(<View>
                                        <TouchableOpacity onPress={()=>selectColor(item)}>
                                            <View style={[styles.colorCircleBorder,selectedColor==item?{borderColor:selectedColor}:{
                                                borderColor:"transparent"
                                            }]}>
                                               <View style={[styles.colorCircle,{backgroundColor:item}]}/>

                                            </View>
                                        </TouchableOpacity>
                                    </View>)}/>
                                </View>
                            </View>
                            {/* <TouchableOpacity style={styles.buttonStyle} >
                                <Text style={styles.buttonTextStyle}>Add to Cart</Text>
                            </TouchableOpacity> */}
                            <View style={styles.quantityContainer}>
                               <View style={{flexDirection:"row",justifyContent:'space-between',alignContent:"center"}}>
                                  <TouchableOpacity style={{
                                    backgroundColor:'#DC807B',
                                     borderRadius:70,width:40,height:40,padding:2}} onPress={()=>addQuantity()}>
                                     <Text style={{ fontSize:25,
                                                    color:"#ffff",
                                                    fontWeight:"500",
                                                    alignSelf:"center",
                                                    verticalAlign:'middle',textAlignVertical:'center',
                                                    }}>+</Text>
                                  </TouchableOpacity>
                                   <Text style={[styles.title,{verticalAlign:'middle'}]}>{quantity}</Text>
                                   <TouchableOpacity style={{
                                    backgroundColor:'#DC807B',
                                     borderRadius:70,width:40,height:40,padding:2}} onPress={()=>removeQuantity()}>
                                     <Text style={{ fontSize:25,
                                                    color:"#ffff",
                                                    fontWeight:"500",
                                                    alignSelf:"center",
                                                    verticalAlign:'middle',textAlignVertical:'center'
                                                    }}>-</Text>
                                  </TouchableOpacity>
                               </View>
                            </View>
                            <Button title="Add to Cart" onClick={()=>onAddToCartClicked(productItem)}/>

                        </View>
                     </ScrollView>
                  
                </View>
            </LinearGradient>
    );
}
export default ProductDetailsScreen;
const styles=StyleSheet.create({
    container:{
        padding:15,
        gap:10
    },
    sizeContainer:{
     gap:10
    },
    quantityContainer:{
        backgroundColor:"#fff",
        padding:13,
         borderRadius:30,
         width:250,
         margin:20
    },
    title:{
      fontSize:18,
      color:"#444444",
      fontWeight:"500"
    },price:{
      fontSize:20,
      color:"#DC807B",
      fontWeight:"700",
      
    },
    oldPrice:{
       verticalAlign:"bottom",
       marginLeft:5,
       textDecorationLine:"line-through",
       fontWeight:"500",
       fontSize:13,
       color:"#938F8F"
    },
     coverImage:{
        height:470,
        width:"100%",
    
    
   },
    iconBorder:{
        backgroundColor:"#FFFF",
        padding:5,
        height:40,
        width:40,
        borderRadius:30,
        alignItems:"center",justifyContent:"center",position:"absolute",right:17,marginTop:17
    },
   sizeValueContainer:{
        backgroundColor:"#FFFF",
        height:40,
        width:40,
        borderRadius:30,
        justifyContent:"center",
        alignItems:"center",
        marginHorizontal:10
        
   },
   size:{
      fontSize:17,
      color:"#000000",
      fontWeight:"500",
   },
   
   colorCircle:{
        height:40,
        width:40,
        borderRadius:30,
       
   },
   colorCircleBorder:{
     borderWidth:2,
     borderRadius:30,
     height:50,
     width:50,alignItems:"center",
     alignContent:"center",
     verticalAlign:"middle",
     justifyContent:"center",
    marginHorizontal:3
   },
   buttonStyle:{
    margin:20,
    backgroundColor:"#DC807B",
    padding:15,
     borderRadius:20,
   },
   buttonTextStyle:{
      fontSize:20,
      color:"#ffff",
      fontWeight:"500",
      alignSelf:"center",
      
   }

});
