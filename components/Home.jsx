import React from "react";
import { View, Text, Pressable, Platform } from "react-native";
import styles from "../App.styles";

const Home = ({ navigate }) => {
  return (
    <View style={{ alignItems: "center", marginTop: 50 }}>
      <Text style={[styles.title, { fontSize: 22, color: "white" }]}>
        This is world times service
      </Text>

      <Pressable
        onPress={() => navigate("Ukraine")}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: pressed ? "lightgray" : "white" },
        ]}
      >
        <Text style={styles.buttonText}>Ukraine</Text>
      </Pressable>

      <Pressable
        onPress={() => navigate("Other")}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: pressed ? "lightgray" : "white" },
        ]}
      >
        <Text style={styles.buttonText}>Other</Text>
      </Pressable>
    </View>
  );
};

export default Home;