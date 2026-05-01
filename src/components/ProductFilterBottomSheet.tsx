import { Dispatch, SetStateAction, useState } from "react";
import Button from "./Button";
import {View,Text,StyleSheet, TouchableOpacity, TextInput } from "react-native";
import RBSheet  from "react-native-raw-bottom-sheet";

type RBSheetInstance = React.ElementRef<typeof RBSheet>;

export default function ProductFilterBottomSheet({refRBSheet,min,max,setMax,setMin,applyFilters,clearFilters}:
            {refRBSheet: React.Ref<RBSheetInstance>,min:string,max:string,setMin:Dispatch<SetStateAction<string>>,
            setMax:Dispatch<SetStateAction<string>>,applyFilters:()=>void,clearFilters:()=>void}) {
       
  return (
    
      <RBSheet
       ref={refRBSheet}
        customStyles={{
          wrapper: {
            backgroundColor: 'rgba(0,0,0,0.35)',
           
          },
          draggableIcon: {
            backgroundColor: '#000',
          },
           container: {
                borderTopLeftRadius: 25,
                borderTopRightRadius: 25,
                padding:20,height:350,paddingTop:10
     
    },
        }}
        customModalProps={{
          animationType: 'slide',
          statusBarTranslucent: true,
        }}
        customAvoidingViewProps={{
          enabled: false,
        }}>
       <View style={{padding:10}}>
        
            <Text style={styles.heading}>Filter</Text>          
                <View style={styles.section}>
                    <View style={{   flexDirection: "row",}}>

                       <Text style={styles.sectionTitle}>Price Range</Text>

                    </View>

                    <View style={styles.priceRow}>
                        <TextInput
                        placeholder="Min" value={min}
                        keyboardType="numeric"
                        style={styles.priceInput}
                         onChangeText={(text)=>setMin(text)}
                        />
                        <Text style={styles.dash}>-</Text>
                        <TextInput
                        placeholder="Max" value={max}
                        keyboardType="numeric"
                        style={styles.priceInput}
                        onChangeText={(text)=>setMax(text)}
                        />
                    </View>
               
               
        </View>
             <View style={styles.buttonsContainer}>
              
               <TouchableOpacity style={styles.applyButtonStyle}  onPress={applyFilters}>
                  <Text style={{ fontSize:20,
                        color:"#ffff",
                        fontWeight:"500",
                        alignSelf:"center",}}>Apply</Text>
               </TouchableOpacity>
              <TouchableOpacity style={styles.clearFilterButtonStyle} onPress={clearFilters}>
                  <Text style={{ fontSize:20,
                        color:"#938F8F",
                        fontWeight:"500",
                        alignSelf:"center",}}>Clear All</Text>
               </TouchableOpacity>
            </View>
          
           
       </View>
      </RBSheet>
    
  );

}
    const styles=StyleSheet.create({
          buttonsContainer:  {
             flexDirection:"row",
             verticalAlign:"bottom",
             alignContent:"flex-end",
             alignItems:"flex-end",
             alignSelf:"flex-end"
          },
           applyButtonStyle:{
                    margin:20,
                    backgroundColor:"#DC807B",
                    padding:13,
                    borderRadius:15,
                    width:130
            },
            clearFilterButtonStyle:{
                    margin:20,
                    backgroundColor:"#DFDCDC",
                    padding:13,
                    borderRadius:15,
                    width:130
               },
                 heading: {
                    fontSize: 20,
                    fontWeight: "600",
                    marginBottom: 20,
                },
         
            section: {
                marginBottom: 24,
            },
            sectionTitle: {
                fontSize: 16,
                fontWeight: "600",
                marginBottom: 12,
                alignSelf:"center",
                textAlign:"center"
            },
            priceRow: {
                flexDirection: "row",
                alignItems: "center",
            },
            priceInput: {
                flex: 1,
                height: 48,
                borderWidth: 1,
                borderColor: "#ddd",
                borderRadius: 12,
                paddingHorizontal: 14,
                fontSize: 15,
            },
            dash: {
                marginHorizontal: 10,
                fontSize: 18,
                color: "#666",
            },
            sortContainer: {
                flexDirection: "row",
                flexWrap: "wrap",
                gap: 10,
            },
            sortButton: {
                paddingVertical: 10,
                paddingHorizontal: 14,
                borderRadius: 20,
                backgroundColor: "#f3f3f3",
            },
            selectedSortButton: {
                backgroundColor: "#000",
            },
            sortButtonText: {
                color: "#333",
            },
            selectedSortButtonText: {
                color: "#fff",
            },
            actionRow: {
                flexDirection: "row",
                justifyContent: "space-between",
                marginTop: 10,
            },
  
    });
