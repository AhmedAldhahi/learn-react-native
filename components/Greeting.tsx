import { View,Text, StyleSheet } from "react-native";


export function Greeting({name}: {name: string}){
    return <View style={styles.card}>
        <Text style={styles.title} >Hello, {name}</Text>
        <Text>Welcome to my page. </Text>
    </View>
}

const styles = StyleSheet.create({
    card:{
        display: 'flex',
        justifyContent:'center',
        alignItems:'center',
        padding: 16,
        borderWidth: 1,
        margin:10,
        borderRadius: 10

    },
    title: {
        textAlign: 'center',
        fontWeight: "800",
        marginBottom: 10,
        fontSize: 16
    }
})
