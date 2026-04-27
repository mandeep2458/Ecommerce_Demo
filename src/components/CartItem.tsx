import { View,Image,StyleSheet,Text,TouchableOpacity } from "react-native";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'

function CartItem({image,title,price,color,size,qty,onDeleteTap}:{image:string,title:string,price:number,color:string,size:string,qty:number,onDeleteTap:()=>void}){
    return(
        <View style={styles.cartContainer}>
            <Image style={styles.cartImage} source={{uri:`${image}`}}/>
            <View style={{gap:10,flex:1}}>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.price}>${price}</Text>
                  <View style={{flexDirection:"row",gap:10}}>
                     <View style={[styles.colorCircle,{backgroundColor:color}]}/>
                       <View style={[styles.sizeValueContainer]}>
                           <Text style={styles.size}>{size}</Text>
                        </View>
                  </View>
            </View>
            <View >
                 <TouchableOpacity onPress={()=>onDeleteTap()}>
                 <MaterialIcons  size={30} name="delete-outline" color={"red"}/>
            </TouchableOpacity>
            <View style={{flexDirection:"row"}}>
               <Text style={[styles.title,{fontSize:13}]}>QTY : </Text>
                 <Text style={[styles.title,{fontSize:13}]}>{qty}</Text>

            </View>
           
            </View>
            

        </View>
    );
}
export default CartItem;
const styles=StyleSheet.create({
     title:{
      fontSize:19,
      color:"#00000"
    },
    cartContainer:{
      padding:20,
      gap:20,
      flexDirection:"row",
      
        
    },
    cartImage:{
        height:125,
        width:100,
        borderRadius:20,
    }, price:{
        fontSize:17,
        color:'#9C9C9C',
        fontWeight:"600"
   },
    colorCircle:{
        height:40,
        width:40,
        borderRadius:30,
       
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
});
