import Header from "@/components/header";
import Kpi from "@/components/kpi";
import { View, StyleSheet } from "react-native";


export default function Index() {
  return (
    <View style={styles.container}>
      <Header />
      <Kpi value="Valor 1" description="Primeira Descrição"></Kpi>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#e2e2e2",
    rowGap: 15,
  }
})