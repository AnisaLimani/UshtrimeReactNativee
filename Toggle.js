import React, { useState } from 'react';
import {View,Text,Button,StyleSheet} from 'react-native';

export default function Toggle(){
    const [isOn,setIsOn]=useState(false);

    return(
        <View style={styles.box}>
            <Text style={styles.title}>Toggle</Text>
            <Text style={styles.text}>Status: {isOn ? 'ON':'OFF'}</Text>
            <Button title="Change Status" onPress={()=>setIsOn(!isOn)}/>

        </View>
    );
}

const styles=StyleSheet.create({
    box:{
        marginBottom:20,
        padding:15,
        borderWidth:1,
        borderRadius:10,

    },
    title:{
        fontSize:20,
        fontWeight: 'bold',
        marginBottom:10,
    },
    text:{
        fontSize:18,
        marginBottom:10,
    },
});