import React, { useState } from 'react';
import {View,Text,Button,StyleSheet} from 'react-native';

export default function Like(){
    const [liked,setLiked] = useState(false);
    const [likes,setLikes] = useState(100);

    const toggleLike=()=>{
        if(liked){
            setLikes(likes-1);
        } else{
            setLikes(likes+1);
        }
        setLiked(!liked);
    };

    return(
        <View style={styles.container}>
            <Button 
               title={liked? "Unlike" : "Like"}
               onPress={toggleLike}
            />
           <Text>{likes} Likes</Text>
            

        </View>
    );
}

const styles=StyleSheet.create( {
    container:{
        padding:20,
        borderWidth:1,
        borderRadius:5,
        borderColor:"red"
    }
});