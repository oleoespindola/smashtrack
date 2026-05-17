import Header from "@/components/header";
import { View, StyleSheet} from "react-native";


export default function Index() {
  return (
    <View style={styles.container}>
      <Header />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  }
})