import { createContext, useContext, useEffect, useState } from "react";
import  AsyncStorage  from "@react-native-async-storage/async-storage";

type UserImage={
    imageUri:string,
    saveImage:(imageUri:string)=>void
}
let UserImageContext=createContext<UserImage|undefined>(undefined);
export function UserImageContextProvider({children}:{children:any}){
        const PROFILEIMAGE_KEY="profile_image"

    const [imageUri,setimageUri]=useState<string>("");
  
    useEffect(()=>{
       getSavedImageUri();
    },[imageUri]);
    const saveImage=(imageUri:string)=>{
        
                  console.debug(imageUri);
                  setimageUri(imageUri);
                  AsyncStorage.setItem(PROFILEIMAGE_KEY,JSON.stringify(imageUri));
                
    }
    const getSavedImageUri=async ()=>{
        const image=await AsyncStorage.getItem(PROFILEIMAGE_KEY);
         if(image){
            setimageUri(JSON.parse(image));
         }
    }
    return (      
        <UserImageContext.Provider value={{
            imageUri:imageUri,
            saveImage:saveImage,
        }}>
        {children}
        </UserImageContext.Provider>
    )
}
export function useUserImageContext(){
    const userContext=useContext(UserImageContext);
    if(!userContext)
        throw Error("userContext should not be null");

    return userContext;
        
    
}