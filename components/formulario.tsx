import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import logoBatman from "./../assets/bat-sinal-logo.png";

import { Input } from "./input";

interface FormularioProps {
  formData: { nome: string; localizacao: string; mensagem: string };
  handleChange: (name: string, value: string) => void;
  onClose: () => void;
}

export const Formulario = ({
  formData,
  handleChange,
  onClose,
}: FormularioProps) => {
  return (
    <>
      <View style={styles.containerLogoFormulario}>
        <Image source={logoBatman} style={styles.imageFormulario} />
      </View>

      <View style={styles.containerFormulario}>
        <Input
          multiline={false}
          label="Nome"
          value={formData.nome}
          onChangeText={(v) => handleChange("nome", v)}
        />
        <Input
          multiline={true}
          label="Localização"
          value={formData.localizacao}
          onChangeText={(v) => handleChange("localizacao", v)}
        />
        <Input
          multiline={true}
          label="Mensagem"
          value={formData.mensagem}
          onChangeText={(v) => handleChange("mensagem", v)}
        />
      </View>

      <View style={styles.containerButton}>
        <TouchableOpacity style={styles.button} onPress={onClose}>
          <Text style={styles.buttonText}>Enviar</Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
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
