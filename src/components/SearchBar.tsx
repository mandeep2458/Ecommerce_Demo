import { StyleSheet, View,TextInput, TouchableOpacity } from 'react-native';
import Icon from "react-native-vector-icons/Fontisto";
import Ionicons from "react-native-vector-icons/Ionicons";

function SearchBar({searchInput,updateSearch,onSearchFilterTapped}:{searchInput:string,
                    updateSearch:(input:string)=>void,onSearchFilterTapped:()=>void}){
    return( <View style={styles.container}>
                <View style={styles.inputContainer}>
                  <Icon name={'search'} size={20} color={"#c0c0c0"} style={{alignSelf:'center',marginLeft:10}}/>
                  <TextInput placeholder='Search' style={styles.textInput}  onChangeText={updateSearch} />
                </View>
                <TouchableOpacity style={styles.filterButton} onPress={()=>onSearchFilterTapped()}>
                   <Ionicons name='filter-sharp' size={20}/>
                </TouchableOpacity>
            </View>);
}
export default SearchBar;
const styles=StyleSheet.create({
     container:{
       flexDirection:"row",
      justifyContent:"space-between",
     },
    //  inputContainer:{
    //   backgroundColor:"white",
    //   height:55,
    //   flexDirection:"row",
    //   borderRadius:10
    // },
     inputContainer: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "#fff",
      borderRadius: 12,
      paddingHorizontal: 12,
      height: 48,
      marginRight: 10,
      borderWidth: 1,
      borderColor: "#ddd",
  },
    textInput:{
      flex:1,
      fontSize:20,
      marginLeft:10,
      flexDirection:'row',
       alignItems: "center",
       
    },
    filterButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
  },
});
