import { StyleSheet, Text, View } from 'react-native'
import { Link } from "expo-router"

const index = () => {
  return (
    <View style={styles.container}>
      <Text>Login</Text>
      <Link href={"/createAcount"}>Create account</Link>
    </View>
  )
}

export default index

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    }
})