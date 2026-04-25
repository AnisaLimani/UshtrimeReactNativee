import React, { useState } from 'react';
import {View,Text,Button,StyleSheet} from 'react-native';

export default function Katrori(){
    const[toggle,setToggle]=useState(true);

    return(
         <View style={{width:400,height:400,borderWidth:1,borderRadius:10,justifyContent:"center",alignItems:"center",backgroundColor:toggle?"blue":"red"}}>
            <Button title="Toggle" onPress={() =>{setToggle(!toggle)}}/>

         </View>
    )
}