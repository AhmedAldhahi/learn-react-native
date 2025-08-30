import { StyleSheet } from "react-native"
import { Text, View } from "react-native"

interface UserCardProps {
    name: string,
    role: string,
    showDetails?: boolean
}

export function UserCard({name, role, showDetails = false}: UserCardProps){
    return(
        <View style={styles.card}>
            <Text style={styles.text}>name: {name}</Text>
            <Text style={styles.text}>role: {role}</Text>

            {showDetails && (
                <View>
                <Text>Team: Mobile</Text>
                <Text>Joined: Mobile</Text>
                <Text>Bio: Loves TypeScript </Text>
            </View>
            )}
            
        </View>
    )
}

const styles = StyleSheet.create({
    card:{
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        padding: 20,
        marginBottom: 10
    },
    text:{
        textAlign: 'center',
        fontSize: 10,
        fontWeight: 'bold'
    }
})