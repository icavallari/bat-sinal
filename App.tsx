import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import logoBatman from "./assets/bat-sinal-logo.png";
import { useState } from "react";
import { Formulario } from "./components/formulario";

type formType = { nome: string; localizacao: string; mensagem: string };

const TelaInicial = ({ onActivate }: { onActivate: () => void }) => {
  return (
    <>
      <View style={styles.containerLogo}>
        <Image source={logoBatman} />
      </View>

      <View style={styles.containerButton}>
        <TouchableOpacity style={styles.button} onPress={onActivate}>
          <Text style={styles.buttonText}>activate bat signal</Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

const TelaFormulario = ({
  formData,
  handleChange,
  onClose,
}: {
  formData: formType;
  handleChange: (name: string, value: string) => void;
  onClose: () => void;
}) => {
  return (
    <Formulario
      formData={formData}
      handleChange={handleChange}
      onClose={onClose}
    />
  );
};

export default function App() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({} as formType);

  const handleChange = (name: string, value: string) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <View style={styles.container}>
      {!showForm ? (
        <TelaInicial onActivate={() => setShowForm((v) => !v)} />
      ) : (
        <TelaFormulario
          formData={formData}
          handleChange={handleChange}
          onClose={() => {
            setShowForm((v) => !v);
            setFormData({} as formType);
          }}
        />
      )}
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
