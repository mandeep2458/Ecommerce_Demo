import { StyleSheet, Text, View,Image, TouchableOpacity, Alert, PermissionsAndroid, Platform } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5'
import FontAwesome from 'react-native-vector-icons/FontAwesome'

import {CameraOptions, launchCamera, launchImageLibrary} from 'react-native-image-picker';
import { useContext, useEffect, useRef, useState } from "react";
import RBSheet from "react-native-raw-bottom-sheet";
import  AsyncStorage  from "@react-native-async-storage/async-storage";
import { useUserContext } from "../../context/UserContext";
function ProfileScreen()
{
    const [imageUri,setimageUri]=useState<string|undefined>(undefined);
    const actionSheetRef = useRef<React.ElementRef<typeof RBSheet>> (null);
   
    const userContext=useUserContext();
    
    let options:CameraOptions={
                    mediaType: 'photo',
                    cameraType: 'back',
                    saveToPhotos: false,
                    quality: 0.8,
                };
  
    const onProfileImageTapped=async()=>{
            actionSheetRef.current?.open();
    }
   
    const onCameraOpen=async()=>{
        actionSheetRef.current?.close();
         if (Platform.OS === "android") {
                  const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.CAMERA
                  );

                  if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
                    return;
                  }
                }
            console.log("Camera opening:");

                const result = await launchCamera(options);
                console.log("Camera result:", JSON.stringify(result, null, 2));

                const uri = result.assets?.[0]?.uri;
                if(uri)
                   userContext.saveImage(uri);
               
            
    }
     const openGallery=async()=>{
          actionSheetRef.current?.close();
          const result=await launchImageLibrary(options);
          if(result){
                const uri=result.assets?.[0].uri;
                if(uri)
                  userContext.saveImage(uri);
            }
          
    }
    return(<LinearGradient colors={['#FDF0F3', '#FFFBFC']} style={{flex:1}}>
    <View style={styles.container}>
        <View style={{alignSelf:'center'}}>
            <TouchableOpacity style={{
                borderRadius:50,padding:3,
                borderWidth: 2, width:100,
                borderColor: '#E55B5B',
                borderStyle: 'solid',alignSelf:'center',position:"absolute"
                }} onPress={()=>onProfileImageTapped()}>
                  {
                    userContext.imageUri?<Image source={{uri:userContext.imageUri}} style={{height:90,width:90,alignSelf:'center',borderRadius:50,}}/>:
                      <Image source={require("../../assets/user.png")} style={{height:90,width:90,alignSelf:'center'}}/>

                    

                  }  

            </TouchableOpacity>
                 <View style={[styles.iconBorder, styles.shadowProp]}>
            
                  <FontAwesome5 name="camera" size={20} color={'red'}/>
                </View>
        </View>
       <RBSheet ref={actionSheetRef}  customStyles={{
          wrapper: {
            backgroundColor: 'rgba(0,0,0,0.35)',
           
          },
         
           container: {
                borderTopLeftRadius: 25,
                borderTopRightRadius: 25,
                padding:20,
                height:200
     
    },
        }}>
         <View style={{padding:15,gap:30}}>
            <TouchableOpacity style={{ flexDirection:"row",gap:30}} onPress={()=>onCameraOpen()}>
               <FontAwesome5 name="camera" size={20}/>
               <Text style={{fontSize:17}}>Capture from camera</Text>
            </TouchableOpacity>   
             <TouchableOpacity style={{ flexDirection:"row",gap:30}} onPress={()=>openGallery()}>
               <FontAwesome name="photo" size={20}/>
               <Text style={{fontSize:17}}>Upload from gallery</Text>
            </TouchableOpacity>   
         </View>
    </RBSheet>
    </View>
   
    </LinearGradient>)
}
export default ProfileScreen;
const styles=StyleSheet.create({
    container:{
      padding:20,
     
      
    },iconBorder:{
        backgroundColor:"#FFFF",
        padding:5,
        height:40,
        width:40,
        borderRadius:30,
        alignItems:"center",
        justifyContent:"center",
        position:"absolute",
        bottom:-100,
        left:20,
        marginTop:17,
        
    },
     shadowProp: {
    shadowColor: '#171717',
    shadowOffset: {width: -2, height: 4},
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
});