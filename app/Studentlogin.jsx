import { useRouter } from "expo-router";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
} from "react-native";
import React, { useState } from "react";

const Studentlogin = () => {
  const [inputText, setinputText] = useState("");
  const [inputpassword, setinputpassword] = useState("");
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Login</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your DYCI email"
        placeholderTextColor="#999"
        onChangeText={(text) => setinputText(text)}
        value={inputText}
      />

      <TextInput
        style={styles.input}
        placeholder="Enter your password"
        placeholderTextColor="#999"
        secureTextEntry={true}
        onChangeText={(text) => setinputpassword(text)}
        value={inputpassword}
      />

      <TouchableOpacity
        style={styles.loginbutton}
        onPress={() => router.push("/Student/studmaincontainer")}
      >
        <Text style={styles.buttonText}>LOGIN</Text>
      </TouchableOpacity>
    </View>
  );
};
export default Studentlogin;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontWeight: "bold",
    fontSize: 30,
    marginBottom: 40,
  },
  input: {
    width: "100%",
    paddingVertical: 15,
    paddingHorizontal: 20,
    marginBottom: 20,
    borderRadius: 50,
    backgroundColor: "#F0F0F0",
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#73B0D1",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  loginbutton: {
    width: "100%",
    paddingVertical: 15,
    marginTop: 20,
    borderRadius: 50,
    backgroundColor: "#73B0D1",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  buttonText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
});
