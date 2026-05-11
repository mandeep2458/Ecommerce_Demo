import {View,StyleSheet,Text,FlatList,Button ,Platform, PermissionsAndroid, Alert, Linking,} from 'react-native';
import React, { useState,useEffect, useRef } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import Header from '../../components/Header';
import ProductCard from '../../components/ProductCard';
import messaging, { getMessaging, getToken, onMessage, registerDeviceForRemoteMessages } from '@react-native-firebase/messaging'
import  SearchBar  from '../../components/SearchBar';
import  Category  from '../../components/Category';
import { ProductItem, ProductResponse } from '../../models/Product';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/RootStackParamList';
import { getLikedItemContext } from '../../context/LikeContext';
import ProductFilterBottomSheet from '../../components/ProductFilterBottomSheet';
import RBSheet from 'react-native-raw-bottom-sheet';
import  AsyncStorage  from "@react-native-async-storage/async-storage";
import NetInfo from '@react-native-community/netinfo';
import { PRODUCTITEMS_KEY } from '../../constants/Constants';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { log } from 'firebase/firestore/pipelines';

const categories:string[]=["All","New","Mens","Womens","Kids"];

  
function HomeScreen(){
    const {likedProducts}= getLikedItemContext()

  const [selectedCategory,setSelectedCategory]=useState("All");
  const [productItems,setProductItems]=useState<ProductItem[]>([]);
  const [allProducts, setAllProducts] = useState<ProductItem[]>([]);
    const [loading, setLoading] = useState(true);

    const [isLiked, setLiked] = useState<boolean>(false);
    const [search,setSearch]=useState<string>("");
    const [max,setMax]=useState<string>("");
      const [min,setmin]=useState<string>("");
  const {addLikedItem}=getLikedItemContext()
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList,'Home'>>();
  const drawerNavigation = useNavigation<DrawerNavigationProp<RootStackParamList>>();
  const refRBSheet=useRef< React.ElementRef<typeof RBSheet>>(null);
  const skeletonData: ProductItem[] = [
  { _id: 0, title: '', price: 0, image: '',oldPrice:"",discountedPrice:0, description: "",
  category: "",
  type: "",
  stock: 0,
  brand: "",
  size: [],
  rating: 0,
  isLiked:false ,isNew:false},  { _id: 0, title: '', price: 0, image: '',oldPrice:"",discountedPrice:0, description: "",
  category: "",
  type: "",
  stock: 0,
  brand: "",
  size: [],
  rating: 0,
  isLiked:false ,isNew:false},  { _id: 0, title: '', price: 0, image: '',oldPrice:"",discountedPrice:0, description: "",
  category: "",
  type: "",
  stock: 0,
  brand: "",
  size: [],
  rating: 0,
  isLiked:false ,isNew:false},  { _id: 0, title: '', price: 0, image: '',oldPrice:"",discountedPrice:0, description: "",
  category: "",
  type: "",
  stock: 0,
  brand: "",
  size: [],
  rating: 0,
  isLiked:false ,isNew:false},
  { _id: 0, title: '', price: 0, image: '',oldPrice:"",discountedPrice:0, description: "",
  category: "",
  type: "",
  stock: 0,
  brand: "",
  size: [],
  rating: 0,
  isLiked:false ,isNew:false},
  { _id: 0, title: '', price: 0, image: '',oldPrice:"",discountedPrice:0, description: "",
  category: "",
  type: "",
  stock: 0,
  brand: "",
  size: [],
  rating: 0,
  isLiked:false ,isNew:false},

];
const selectedCatergoriesOperations={
      all:()=>{
       
      setProductItems(allProducts);
      },
      new:()=>{
        const newItems=allProducts.filter((item)=>item.isNew);
        setProductItems(newItems);
      },
      men:()=>{
          const mensItems=allProducts.filter((item)=>item.category==="men");
            setProductItems(mensItems);
      },
      women:()=>{
            const womensItems=allProducts.filter((item)=>item.category==="women");
            setProductItems(womensItems);
      },
      kids:()=>{
           const kidsItems=allProducts.filter((item)=>item.category==="kids");
            setProductItems(kidsItems);
      }
};
    useEffect(() => {
      requestNotificationAsync();
     loadProducts();
    }, []);
    useEffect(() => {
       const messaging = getMessaging();

        const unsubscribe = onMessage(messaging, async remoteMessage => {
            Alert.alert("A new FCM message arrived!", JSON.stringify(remoteMessage));
          });
          return unsubscribe;
        // const unsubscribe = messaging().onMessage(async remoteMessage => {
        //   Alert.alert('A new FCM message arrived!', JSON.stringify(remoteMessage));
        // });

        // return unsubscribe;
      }, []);
   const setLikedItems=(productItems:ProductItem[])=>{
            console.debug(productItems)
            console.log(productItems);
           let updatedItems= productItems.map((item)=>{
  
                      const isLiked = likedProducts.some(likedProduct => likedProduct._id === item._id);
                      return{
                        ...item,isLiked:isLiked
                      };
                  });
       
                
        
            setAllProducts(updatedItems)
            setProductItems(updatedItems);

   }
      const requestNotificationAsync = async () => {
        try {
            if (Platform.OS !== 'android') {
              requestFCMToken();
              return true;
            }

            if (Platform.Version < 33) {
              requestFCMToken();
              return true;
            }

            const result = await PermissionsAndroid.request(
              PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
            );

      if (result === PermissionsAndroid.RESULTS.GRANTED) {
          requestFCMToken();
          return true;
        }

      if (result === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
            Alert.alert(
              'Permission required',
              'Please enable notifications from app settings.',
              [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Open Settings', onPress: () => Linking.openSettings() },
              ]
            );
            return false;
      }

        Alert.alert('Please allow notification permission');
        return false;
      } catch (error) {
        console.log('Notification permission error:', error);
        return false;
      }
    };
          const requestFCMToken=async()=>{
            try{
                const messaging = getMessaging();
                await registerDeviceForRemoteMessages(messaging);
                const token= getToken(messaging);
                console.log("**token",token);
            }
            catch(error){
              console.log(error);
            }
          }
    async function loadProducts() {
        setLoading(true);
        const cached = await AsyncStorage.getItem(PRODUCTITEMS_KEY);
        if (cached) {
             const parsed = JSON.parse(cached);
            //  setAllProducts(parsed);
            setLikedItems(parsed);
            
             
          
          }
            const internet = await NetInfo.fetch();

              if (!internet.isConnected) {
                 setLoading(false);
                return;
              }
          try{
            fetch(`https://fakestoreapiserver.reactbd.org/api/products`)
            .then(async res => 
              {

                let response=await res.json()
                if(response.data){
                  
                      // setAllProducts(response.data);
                      setLikedItems(response.data)
                      AsyncStorage.setItem(PRODUCTITEMS_KEY,JSON.stringify(response.data));
                      setLoading(false);
                }
              })
              
          
        
          }
          catch(ex){

          }
    
    }
     const onCategoryChanged=(selectedCategory:string)=>{
          setSelectedCategory(selectedCategory);
          switch(selectedCategory){
          case"All": selectedCatergoriesOperations.all() 
          break;
          case"New": selectedCatergoriesOperations.new()
          break;
           case "Mens":selectedCatergoriesOperations.men()
           break;
            case "Womens":selectedCatergoriesOperations.women()
           break;
           case "Kids":selectedCatergoriesOperations.kids()
           break;
          }

          
     }
     const onMenuIconTapped=()=>{
      drawerNavigation.openDrawer();
     }
     const toggleLike=(productItem:ProductItem)=>{
      setProductItems((pItems)=>pItems.map((item)=>{
        if(item._id==productItem._id)
        {
           item.isLiked= !item.isLiked;
         addLikedItem(productItem);
        }
        
         return item;
      })
    )}

          const handleSearch = (text:string) => {
      
      
              const searchedItems = allProducts.filter(item =>
              item.title.toLowerCase().includes(text.toLowerCase())
            );

          setProductItems(searchedItems);
          }
          const applyFilters=()=>{
           
           const filteredItems = allProducts.filter(item =>item.price>=Number(min)&&item.price<=Number(max))
           refRBSheet.current?.close();
            setProductItems(filteredItems)
          }
          const clearFilters=()=>{
               setMax("");
               setmin("");
               setProductItems(allProducts)
               refRBSheet.current?.close();

          }
          const selectProductItem=(productItem:ProductItem)=>{
                    navigation.navigate('ProductDetails', { productItem });
              }
            const handleFilterOption=()=>{
              refRBSheet.current?.open();
            }
  return(
    <LinearGradient colors={['#FDF0F3', '#FFFBFC']} style={{flex:1}}>
          <View >
              <Header isSecondScreen={false} onLeftIconTap={()=>onMenuIconTapped()}/>
                <View style={styles.container}>
                
                    <FlatList data={loading ? skeletonData : productItems} keyExtractor={(_, index) => index.toString()}
                              contentContainerStyle={{paddingBottom:150}} showsVerticalScrollIndicator={false} ListHeaderComponent={<>
                      <View style={{ gap:20,}}>
                          <Text style={styles.title}>Match Your Style</Text>
                          <SearchBar searchInput="Test" updateSearch={(input)=>handleSearch(input)} onSearchFilterTapped={()=>handleFilterOption()}/>
                          <FlatList data={categories} renderItem={({item})=>(<Category categoryTitle={item} onCategorySelected={onCategoryChanged}
                                      selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory}/>)}
                                      horizontal={true} showsHorizontalScrollIndicator={false} />
                      </View>
                      </>} numColumns={2} renderItem={({item})=>loading?(<ProductCard id={0} imageUrl="" name=""
                          price={0} isLiked={false} toggleLike={() => {}} onSelectLike={() => {}}
                          loading={true} />):
                          (<ProductCard id={item._id} imageUrl={item.image}
                            name={item.title} price={item.price} isLiked={item.isLiked} loading={false}
                            toggleLike={()=>toggleLike(item)} onSelectLike={()=>selectProductItem(item)}/>)} />
                </View>
           
          </View>
          <ProductFilterBottomSheet refRBSheet={refRBSheet} min={min} max={max} setMax={setMax} setMin={setmin} 
          applyFilters={applyFilters} clearFilters={clearFilters}/>
      </LinearGradient>
  );
 
}
export default HomeScreen;
const styles=StyleSheet.create({
    container:{
      padding:20,
      gap:20,
      
    },
    title:{
      fontSize:24,
      color:"#00000"
    },
    

});