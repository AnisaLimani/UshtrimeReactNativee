import React, { useState } from 'react';
import {View,Text,Button,StyleSheet,TextInput} from 'react-native';

export default function Login(){
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const[message,setMessage]=useState("");

    const handleLogin=()=>{
        if(email==="admin@test.com" && password==="1234"){
            setMessage("Login succesful");
        }else{
            setMessage("Invalid credentials");
        }
    };

    return(
        <View style={styles.container}>
            <Text style={styles.title}>Login</Text>

            <TextInput
              style={styles.input}
              placeholder="Email"
              onChangeText={setEmail}
              value={email}
            />
             <TextInput
              style={styles.input}
              placeholder="Password"
              secureTextEntry
              onChangeText={setPassword}
              value={password}
            />
               
               <Button title="Login" onPress={handleLogin}/>
               <Text styles={styles.message}>{message}</Text>
        </View>
    );
}

const styles=StyleSheet.create({
    container:{
        padding:20
    },
    title:{
        fontSize:22,
        marginBottom:10
    },
    input:{
        borderWidth:1,
        marginBottom:10,
        padding:10,
        borderRadius:5
    },
    message:{
        marginTop:10
    }
});