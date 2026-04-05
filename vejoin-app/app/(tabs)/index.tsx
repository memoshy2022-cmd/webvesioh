import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>Vejoin</Text>
      <Text style={styles.title}>Welcome to Vejoin</Text>
      <Text style={styles.subtitle}>
        Buy, sell, book services, and manage deliveries in one app.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8F0",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  logo: {
    fontSize: 36,
    fontWeight: "800",
    color: "#C47D4E",
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#2C1810",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#7A6558",
    textAlign: "center",
    maxWidth: 320,
    lineHeight: 24,
  },
});