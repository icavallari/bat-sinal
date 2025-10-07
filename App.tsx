import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  TextInput,
} from "react-native";
import logoBatman from "./assets/bat-sinal-logo.png";
import { useState } from "react";

export default function App() {
  const [showForm, setShowForm] = useState(false);

  const TelaInicial = () => {
    return (
      <>
        <View style={styles.containerLogo}>
          <Image source={logoBatman} />
        </View>

        <View style={styles.containerButton}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => setShowForm((o) => !o)}>
            <Text style={styles.buttonText}>activate bat signal</Text>
          </TouchableOpacity>
        </View>
      </>
    );
  };

  const Input = ({ multiline = false }: { multiline?: boolean }) => {
    return (
      <>
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Label qualquer coisa</Text>
          <TextInput
            style={[styles.input, multiline && styles.textArea]}
            multiline={multiline}
            textAlignVertical="top"
            placeholderTextColor={"##ddd"}
            placeholder="Input qualquer coisa"
          />
        </View>
      </>
    );
  };

  const TelaFormulario = () => {
    return (
      <>
        <View style={styles.containerLogoFormulario}>
          <Image source={logoBatman} style={styles.imageFormulario} />
        </View>

        <View style={styles.containerFormulario}>
          <Input multiline={false} />
          <Input multiline={true} />
          <Input multiline={true} />
        </View>

        <View style={styles.containerButton}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => setShowForm((o) => !o)}>
            <Text style={styles.buttonText}>Enviar</Text>
          </TouchableOpacity>
        </View>
      </>
    );
  };

  return (
    <View style={styles.container}>
      {!showForm ? <TelaInicial /> : <TelaFormulario />}
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: 20,
    backgroundColor: "#fff",
    alignItems: "center",
    paddingTop: 50,
  },
  containerLogo: {
    marginBottom: 100,
    marginTop: 130,
  },
  containerLogoFormulario: {
    borderColor: "#000",
    width: "100%",
  },
  imageFormulario: {
    width: 60,
    height: 50,
  },
  containerFormulario: {
    alignItems: "flex-start",
    width: "100%",
  },
  inputContainer: {
    width: "100%",
    marginVertical: 10,
  },
  inputLabel: {
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    width: "100%",
    padding: 10,
    borderRadius: 10,
  },
  textArea: {
    height: 120,
  },
  containerButton: {
    margin: 20,
    width: "100%",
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
