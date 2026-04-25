import React, { useState } from 'react';
import {View,Text,Button,StyleSheet} from 'react-native';

export default function Numerimi(){
    const[numri,setNumri]=useState(0);

    return(
        <View style={styles.container }>
            <Text>{numri}</Text>
            <Button title='+' onPress={()=>setNumri(numri+1)}/>
            <Button title='-' onPress={()=>setNumri(numri-1)}/>
            <Button title='reset' onPress={()=>setNumri(0)}/>


        </View>
    )
}
const styles=StyleSheet.create({
    container:{
        width:200,
        height:200,
        backgroundColor:"red",
        justifyContent:"center",
        alignItems:"center",
        gap:10,
        borderRadius:10,
        marginTop:10,
    },
})