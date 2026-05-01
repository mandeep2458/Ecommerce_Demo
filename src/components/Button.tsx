import { TouchableOpacity,StyleSheet, Text } from "react-native";

function Button({title,onClick,isDisabled=true}:{title:string;onClick:()=>void,isDisabled?:boolean}){
  return (<TouchableOpacity style={[styles.buttonStyle,!isDisabled&&{opacity:0.7}]} disabled={!isDisabled} onPress={()=>onClick()}>
                <Text style={styles.buttonTextStyle}>{title}</Text>
         </TouchableOpacity>);
}
export default Button;
const styles=StyleSheet.create({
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