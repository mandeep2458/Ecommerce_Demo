import {View,StyleSheet,Text,Image,TouchableOpacity} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons'
import Skeleton from "react-native-reanimated-skeleton";
import { launchCamera } from 'react-native-image-picker';
type ProductCardItem = {
  id: number;
  imageUrl: string;
  name: string;
  price: number;
  isLiked: boolean;
  toggleLike: () => void;
  onSelectLike: () => void;
  loading: boolean;
};

function ProductCard({
  imageUrl,
  name,
  price,
  isLiked,
  toggleLike,
  onSelectLike,
  loading,
}: ProductCardItem) {
  return (
      <TouchableOpacity onPress={onSelectLike}>
        <View style={styles.container}>
              <Skeleton isLoading={loading} containerStyle={styles.card}>

          <Image
            source={{
              uri: imageUrl,
              cache: 'force-cache',
            }}
            style={styles.coverImage}/>
           </Skeleton>
          <View style={styles.titleContainer}>
            <Text style={styles.title} numberOfLines={2}>
              {name}
            </Text>
            <Text style={styles.price}>${price}</Text>
          </View>

          <View style={[styles.iconBorder, styles.shadowProp]}>
            <TouchableOpacity onPress={toggleLike}>
              <Ionicons
                size={25}
                color="#E55B5B"
                name={isLiked ? 'heart-sharp' : 'heart-outline'}
              />
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
  );
}
export default  ProductCard;
const styles=StyleSheet.create({
   card: {
    padding: 0,
   
    borderRadius: 12,
    backgroundColor: 'transparent',
  },
    container:{
        flex:1,
        gap:5,
        marginTop:10,
       
       
    },
    titleContainer:{
     paddingLeft:20,
     gap:5,
     flexShrink: 1,

    },
   coverImage:{
    height:256,
    width:160,
    borderRadius:20,
    margin:10
   },
   title:{
    fontSize:17,
    color:'#444444',
    fontWeight:"600",
    flexShrink: 1,
    width:150
   },
   price:{
    fontSize:15,
    color:'#9C9C9C',
    fontWeight:"600"
   },
   iconBorder:{
        backgroundColor:"#FFFF",
        padding:5,
        height:40,
        width:40,
        borderRadius:30,
        alignItems:"center",justifyContent:"center",position:"absolute",right:17,marginTop:17
    },
     shadowProp: {
        shadowColor: '#171717',
        shadowOffset: {width: -2, height: 4},
        shadowOpacity: 0.2,
        shadowRadius: 3,
  },
   
});