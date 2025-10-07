import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import logoBatman from "./assets/bat-sinal-logo.png";

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.containerLogo}>
        <Image source={logoBatman} style={styles.imgLogo} />
      </View>

      <View style={styles.containerButton}>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>activate bat signal</Text>
        </TouchableOpacity>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    paddingTop: 190,
  },
  containerLogo: {
    marginBottom: 100,
  },
  imgLogo: {
    width: 170,
  },
  containerButton: {
    margin: 20,
    width: "90%",
  },
  button: {
    padding: 10,
    alignItems: "center",
    borderRadius: 10,
    backgroundColor: "black",
  },
  buttonText: {
    color: "white",
    fontSize: 20,
    fontWeight: 900,
  },
});
