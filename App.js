/*03.04.2026*/

import React from "react";
import {View,StyleSheet,ScrollView,Text} from "react-native";


// import Texti from "./components/Text";
// import Butoni from "./components/Butoni";
// import Images from "./components/Images";
// import Links from "./components/Links";
// import TextInput from "./components/TextInput";
//import Divat from "./components/Divat";
import Likes from './components/useState/Likes';
import ShowHide from './components/useState/ShowHide';
import Toggle from './components/useState/Toggle';
import Katrori from './components/useState/Katrori';
import Random from './components/useState/Random';
import Numerimi from './components/useState/Numerimi';
import Login from './components/useState/Login';

export default function App(){
  return(
    <ScrollView>
        <View style={styles.container}>
          <Likes/>
          <ShowHide/>
          <Toggle/>
          <Katrori/>
          <Random/>
          <Numerimi/>
          <Login/>

          


        </View>
    </ScrollView>
    //<Divat>

   // </Divat>
    // <ScrollView>
    //   <View style={styles.container}>
    //       <Texti/>
    //       <View style={styles.line}/>
    //       <Butoni/>
    //       <View style={styles.line}/>
    //       <Images/>
    //       <View style={styles.line}/>
    //       <Links/>
    //       <View style={styles.line}/>
    //       <TextInput/>
    //   </View>
      
    // </ScrollView>
  )
}
 
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff', 
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   line:{
//      width:"80%",
//      height:2,
//      backgroundColor:"black",
//      marginTop:20,

//   },
// });
/*import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Open up App.js to start working on your app!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff', 
    alignItems: 'center',
    justifyContent: 'center',
  },
});
*/

///////Te useState

const styles=StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:"#fff",
    alignItems:'center',
    justifyContent:'center',
  },
});