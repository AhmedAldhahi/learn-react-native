import { Button, StyleSheet } from "react-native"
import { View, Text } from "react-native"

export function ProfileHeader(){
    return (
    <View style={styles.container}>
        <View style={styles.profile}></View>
        <Text style={styles.name}>Name</Text>
        <Button title={"Follow"}></Button> 
    </View>
    )
}

const styles = StyleSheet.create({
    container:{
        justifyContent: 'space-between',
        flexDirection: 'row',
        width: '100%',
        paddingHorizontal:12 

    },
    profile:{
        width:40,
        height:40,
        backgroundColor:'grey',
        borderRadius: '50%'
    },
    name:{
        textAlign: 'center'
    }
})