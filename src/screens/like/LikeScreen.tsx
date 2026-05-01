import { FlatList, StyleSheet, View } from "react-native";
import React, { useState,useEffect } from "react";
import Header from "../../components/Header";
import LinearGradient from "react-native-linear-gradient";
import ProductCard from "../../components/ProductCard";
import { getLikedItemContext } from "../../context/LikeContext";
import { ProductItem } from "../../models/Product";
import { DrawerNavigationProp } from "@react-navigation/drawer";
import { useNavigation } from "@react-navigation/native";
import { RootStackParamList } from "../../types/RootStackParamList";

function LikeScreen(){
    const {likedProducts,removeLikedITem}= getLikedItemContext()
      const drawerNavigation = useNavigation<DrawerNavigationProp<RootStackParamList>>();
    
    const onUnlike=(item:ProductItem)=>{
       removeLikedITem(item);
    
    }
     const onMenuIconTapped=()=>{
      drawerNavigation.openDrawer();
     }
   return(
        <LinearGradient colors={['#FDF0F3', '#FFFBFC']} style={{flex:1}}>
           <View >
              <Header isSecondScreen={false} onLeftIconTap={()=>onMenuIconTapped()}/>
                <View style={styles.container}>
                    <FlatList data={likedProducts} renderItem={({item})=>(<ProductCard loading={false} id={item._id} imageUrl={item.image}
                            name={item.title} price={item.price} isLiked={item.isLiked} 
                            toggleLike={()=>onUnlike(item)} onSelectLike={()=>{}}/>)} />

                            
                </View>
            </View>
                
        </LinearGradient>
   );
}
export default LikeScreen;
const styles=StyleSheet.create({
     container:{
      padding:20,
      gap:20,
      paddingBottom:150
      
    },
})