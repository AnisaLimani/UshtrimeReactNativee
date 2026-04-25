import React, { useState } from 'react';
import {View,Text,Button,StyleSheet} from 'react-native';

export default function ShowHide(){
    const [show,setShow]=useState(true);

    return(
        <View style={styles.box}>
            <Text style={styles.title}>Show/Hide Component</Text>
            <Button title="Toggle text" onPress={()=>setShow(!show)}/>
                {show ? <Text style={styles.text}>Hello Students!</Text>:null}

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
        fontWeight:'bold',
        marginBottom:10,
    },
    text:{
        fontSize:18,
        marginTop:10,
    },
});