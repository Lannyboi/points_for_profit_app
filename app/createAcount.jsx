import { StyleSheet, Text, View } from 'react-native'
import { Link } from "expo-router"

const CreateAcount = () => {
  return (
    <View style={styles.container}>
        <Text>Create Acount</Text>
        <Link href={"/"}>Back to home</Link>
    </View>
  )
}

export default CreateAcount

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    }
})