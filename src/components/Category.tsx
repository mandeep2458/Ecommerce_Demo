import { Dispatch, SetStateAction } from 'react';
import { StyleSheet, View,Text,TouchableOpacity } from 'react-native';

type CategoryProps = {
    categoryTitle:string;
  selectedCategory: string;
  onCategorySelected:(categoryTitle:string)=>void;
  setSelectedCategory: Dispatch<SetStateAction<string>>;
};
function Category({categoryTitle,selectedCategory,onCategorySelected}:CategoryProps){
    // const onCategorySelected=(item:string)=>{
    //      setSelectedCategory(item);
    // }
return(
    <TouchableOpacity style={[styles.buttonContainer,selectedCategory==categoryTitle?{
      backgroundColor:'#DC807B'
    }:{
        backgroundColor:'#DFDCDC'
    }]}  onPress={()=>onCategorySelected(categoryTitle)}>
        <Text style={[styles.categoryTitle,selectedCategory==categoryTitle?{
            color:'#FFFF'
        }:{
            color:'#938F8F'
        }]}>{categoryTitle}</Text>
    </TouchableOpacity>
);
}

export default Category;

const styles=StyleSheet.create({
    buttonContainer:{
        // backgroundColor:"#DC807B",
        backgroundColor:"#DFDCDC",
        padding:10,
        paddingLeft:20,
        paddingRight:20,
        borderRadius:17,
        height:40,
        marginHorizontal:5
    },
    categoryTitle:{
        fontSize:15,
        // color:"white",
        color:"#938F8F",
        fontWeight:"700",
        textAlign:"center",
        verticalAlign:"middle"
       
        
    }
});