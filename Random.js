import React, { useState } from 'react';
import {View,Text,Button,StyleSheet} from 'react-native';

export default function Random(){
    const[color,setColor]=useState(true);

    function randomi(){
        let r=Math.floor(Math.random()*256)
        let k=Math.floor(Math.random()*256)
        let l=Math.floor(Math.random()*256)
        let rgb=`rgb(${r},${k},${l})`;

        setColor(rgb)
    }
    return(
        <View style={{width:400,height:400,borderWidth:1,borderRadius:10,justifyContent:"center",alignItems:"center",backgroundColor:color,marginTop:20}}>
            <Button title='mm' onPress={randomi}/>
        </View>
    )
}

