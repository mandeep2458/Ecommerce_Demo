import {StyleSheet, View,Image, TouchableOpacity,Text } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useUserImageContext } from '../context/UserImageContext';

function Header({title,isSecondScreen,onLeftIconTap}:
    {title?:string,isSecondScreen:boolean,onLeftIconTap:()=>void}){
        const userContext=useUserImageContext();    
return(
    <View style={styles.container}>
        {
            isSecondScreen?<TouchableOpacity onPress={()=>onLeftIconTap()}>
            <View style={styles.menuIconContainerStyle}>
            <Ionicons name='chevron-back' color={"#E96E6E"} size={24}/></View></TouchableOpacity>:
             <TouchableOpacity onPress={()=>onLeftIconTap()}>
                    <View style={styles.menuIconContainerStyle}>
                     
                       <Image source={require('../assets/menu.png')} style={styles.menuIconStyle}/>
                    </View>
            </TouchableOpacity>
        }
           
          <Text style={styles.title}>{title}</Text>
          <View>
            {
                  userContext.imageUri? 
                      <Image source={{uri:userContext.imageUri}} style={{height:45,width:45,alignSelf:'center',borderRadius:50,}}/>:
          <Image source={require('../assets/user.png')} style={{height:45,width:45}}/>
            }
          </View>

    </View>
);
}
export default Header;
const styles=StyleSheet.create({
    container:{
        padding:20,
        paddingTop:20,
        paddingBottom:0,
        flexDirection:"row",
        justifyContent:"space-between"
    },
    menuIconStyle:{
     height:22,
     width:22,
     justifyContent:"center",
     alignItems:"center",
    },
    menuIconContainerStyle:{
        backgroundColor:"#FFFF",
        padding:10,
        height:44,
        width:44,
        borderRadius:30,
       
    },
     title:{
           fontSize:23,
           color:"black", 
           textAlignVertical:"center"
        }
});