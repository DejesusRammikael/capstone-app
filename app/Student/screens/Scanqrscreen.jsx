import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Scanqrscreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Scan QR</Text>
      <Text style={styles.info}>
        Scanner placeholder — implement scanner logic here.
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 8 },
  info: { fontSize: 16, color: "#666", textAlign: "center" },
});
