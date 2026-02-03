import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function LoginScreen() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [captcha, setCaptcha] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign in</Text>

      <TextInput
        style={styles.input}
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <View style={styles.captchaRow}>
        <View style={styles.captchaBox}>
          <Text style={styles.captchaText}>2 W 2 M F</Text>
        </View>

        <TouchableOpacity style={styles.refreshBtn}>
          <Text style={styles.refreshText}>↻</Text>
        </TouchableOpacity>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Enter captcha"
        value={captcha}
        onChangeText={setCaptcha}
      />

      <TouchableOpacity style={styles.signInBtn}>
        <Text style={styles.signInText}>Sign in</Text>
      </TouchableOpacity>

      <Text style={styles.forgot}>Forgot password?</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    justifyContent: "center",
    padding: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 25,
  },
  input: {
    height: 45,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 15,
    marginBottom: 14,
  },
  captchaRow: {
    flexDirection: "row",
    marginBottom: 14,
  },
  captchaBox: {
    flex: 1,
    height: 45,
    backgroundColor: "#f4f6f8",
    borderRadius: 10,
    justifyContent: "center",
    paddingHorizontal: 14,
  },
  captchaText: {
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 3,
    color: "#2f7a5a",
  },
  refreshBtn: {
    width: 55,
    height: 45,
    marginLeft: 10,
    backgroundColor: "#5cab84",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  refreshText: {
    color: "#ffffff",
    fontSize: 18,
  },
  signInBtn: {
    height: 45,
    backgroundColor: "#5cab84",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
  },
  signInText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
  forgot: {
    textAlign: "center",
    marginTop: 14,
    color: "#666666",
    fontSize: 14,
  },
});