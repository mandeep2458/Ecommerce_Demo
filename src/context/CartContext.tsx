import { createContext, useState, ReactNode, useEffect, useContext } from "react";
import ProductCartItem from "../models/ProductCartItem";
import  AsyncStorage  from "@react-native-async-storage/async-storage";

type CartContextType = {
  carts: ProductCartItem[];
  totalPrice:number;
  addCartItems: (productCartItem: ProductCartItem) => Promise<void>;
  loadCartItems:()=> Promise<void>;
  deleteCartItem:(id:number)=>Promise<void>;
};
    const CART_KEY = 'cart_items';

export const CartContext = createContext<CartContextType|undefined>(undefined);
  
export default function CartProvider({ children }: { children: ReactNode }) {
  
  const [carts, setCarts] = useState<Array<ProductCartItem>>([]);
   let [totalPrice,setTotalPrice]=useState(0);
  useEffect(()=>{
    loadCartItems();
  });
   const addCartItems=async (productCartItem:ProductCartItem)=>{
   const itemExist=  carts.filter((item)=>item.id==productCartItem.id);
      if(itemExist.length==0){
        const newCartItems=[...carts,productCartItem];
        
        AsyncStorage.setItem(CART_KEY,JSON.stringify(newCartItems));
        setCarts(newCartItems);
      }
      else{
          carts.map((item)=>{
            if(item.id==productCartItem.id){
              const index=carts.indexOf(item);
              carts.splice(index,1,productCartItem);
            }
        });
          AsyncStorage.setItem(CART_KEY,JSON.stringify(carts));
          setCarts(carts);

      }
      
     
      
  }
 const loadCartItems=async()=>{
     let carts= await AsyncStorage.getItem(CART_KEY);
     if(carts){
         let newCarts:ProductCartItem[]=JSON.parse(carts);
      setCarts(newCarts);
      totalSumPrice(newCarts);
     }
    
        
 }
   const deleteCartItem=async (id:number)=>{
        let filteredItems=carts.filter((cartItem)=>cartItem.id!=id);
        await AsyncStorage.setItem(CART_KEY, JSON.stringify(filteredItems));
     
        
  }
  const totalSumPrice=(carts:ProductCartItem[])=>{
      let total=carts.reduce((amount,item)=>amount+item.price,0)
       setTotalPrice(total);
  }
  const value = { carts,totalPrice, addCartItems,loadCartItems,deleteCartItem};

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );

 
}
  export  function getCartContext(){
   const cartContext= useContext(CartContext);
    if(!cartContext) 
      throw console.error("CartContext is undefined");
    
    return cartContext
  }