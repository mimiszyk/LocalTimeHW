import React, { useEffect, useRef } from "react";
import { View, Text, Pressable, Animated, ImageBackground } from "react-native";
import styles from "../App.styles";

const Home = ({ navigate }) => {

const fadeAnim = useRef(new Animated.Value(0)).current;
const slideAnim = useRef(new Animated.Value(50)).current;
const imageScale = useRef(new Animated.Value(0.8)).current;

useEffect(() => {
  Animated.parallel([
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }),
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 1000,
      useNativeDriver: true,
    }),
    Animated.spring(imageScale, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }),
  ]).start();
}, []);


return (
  <ImageBackground
    source={require("../assets/beach.avif")}
    style={{ flex: 1 }}
    resizeMode="cover"
  >
    <Animated.View
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        opacity: fadeAnim,
        transform: [{ translateY: slideAnim }],
        backgroundColor: "rgba(0,0,0,0.3)", // optional dark overlay
      }}
    >
      <Text style={[styles.title, { fontSize: 24, color: "white" }]}>
        This is world times service
      </Text>

      <Pressable
        onPress={() => navigate("Ukraine")}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: pressed ? "#ddd" : "white" },
        ]}
      >
        <Text style={styles.buttonText}>Ukraine</Text>
      </Pressable>

      <Pressable
        onPress={() => navigate("Other")}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: pressed ? "#ddd" : "white" },
        ]}
      >
        <Text style={styles.buttonText}>Other</Text>
      </Pressable>
    </Animated.View>
  </ImageBackground>
);
};

export default Home;