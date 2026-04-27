import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import  AsyncStorage  from "@react-native-async-storage/async-storage";
import ProductCartItem from "../models/ProductCartItem";
import { ProductItem } from "../models/Product";

// export type Product = {
//   id: number;
//   name: string;
//   price: number;
//   image: string;
//   isLiked:boolean;
// };
    const LIKED_KEY = 'liked_items';

type LikeContextType={
    likedProducts: ProductItem[];
    getLikedItems:()=> Promise<void>;
    addLikedItem: (productCartItem: ProductItem) => Promise<void>;
    removeLikedITem: (productCartItem: ProductItem) => Promise<void>;

}
const LikedITemContext=createContext<LikeContextType|undefined>(undefined);
export function LikedItemContextProvider({ children }: { children: ReactNode }){
   const[likedProducts,setLikedProducts]=useState<Array<ProductItem>>([]);

   useEffect(()=>{
    getLikedItems();

   },[]);
   const  getLikedItems=async()=>{
     const savedLikedItems= await AsyncStorage.getItem(LIKED_KEY);
     if(savedLikedItems){
       const likedItems:ProductItem[]=JSON.parse(savedLikedItems);
       setLikedProducts(likedItems);
     }
   }
      const addLikedItem=async(likedProduct:ProductItem)=>{
          

            if(likedProduct.isLiked){
                  const itemExist=  likedProducts.some((item)=>item._id==likedProduct._id);
                    if(itemExist) return;

                const newItems=[...likedProducts,likedProduct];
                 await AsyncStorage.setItem(LIKED_KEY,JSON.stringify(newItems));
                  setLikedProducts(newItems);
            }
            else{
             const filteredList= likedProducts.filter((item)=>item._id!=likedProduct._id);
              await AsyncStorage.setItem(LIKED_KEY,JSON.stringify(filteredList));

             setLikedProducts(filteredList);
            }
      
        
      

      // }
      // else{
      //  const newItems= likedProducts.filter((item)=>item.id!=likedProduct.id);
      //  await AsyncStorage.setItem(LIKED_KEY,JSON.stringify(newItems));
      //   setLikedProducts(newItems);

      // }

      console.log(likedProducts);
   }
   const removeLikedITem=async(productCartItem:ProductItem)=>{
    const filteredList= likedProducts.filter((item)=>item._id!=productCartItem._id);
              await AsyncStorage.setItem(LIKED_KEY,JSON.stringify(filteredList));

             setLikedProducts(filteredList);
   }
    const value={}
    return <LikedITemContext.Provider value={{likedProducts,getLikedItems,addLikedItem,removeLikedITem}}>{children} 
     </LikedITemContext.Provider>
}
export function getLikedItemContext(){
     const likedITemContext= useContext(LikedITemContext);
        if(!likedITemContext) 
          throw console.error("LikedITemContext is undefined");
        
        return likedITemContext
}

