import { StyleSheet, Text, View, TextInput } from "react-native";

interface InputProps {
  label: string;
  multiline: boolean;
  value: string;
  onChangeText: (text: string) => void;
}

export const Input = ({
  multiline = false,
  label,
  value,
  onChangeText,
}: InputProps) => {
  return (
    <>
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>{label}</Text>
        <TextInput
          style={[styles.input, multiline && styles.textArea]}
          multiline={multiline}
          textAlignVertical="top"
          placeholderTextColor={"##ddd"}
          placeholder={`Informe ${label.toLowerCase()}`}
          onChangeText={onChangeText}
          value={value}
        />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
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
});
