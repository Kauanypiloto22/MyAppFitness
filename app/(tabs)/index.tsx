import { View, Text, StyleSheet } from "react-native"
import AppBar from "../AppBar";

export default function Home() {
  return (
    <View style={styles.container}>
      <AppBar title="My App Fitness" />
      <View style={styles.content}>
        <Text style={styles.text}>  Seja bem-vindo!</Text>

      </View>
    </View>

  );
}

const styles = StyleSheet.create({
  container: {
    height: 60,
    backgroundColor: "#ffa7e8",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  text: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
