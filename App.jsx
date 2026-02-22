import React, { useState } from "react";
import { View, StyleSheet, Platform } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import Home from "./components/Home";
import UkraineTimer from "./components/UkraineTimer";
import OtherTimers from "./components/OtherTimers";

export default function App() {

const backgroundColor = Platform.OS === "ios" ? "blue" : "green";
  const [screen, setScreen] = useState("Home");

  const goToScreen = (screenName) => setScreen(screenName);
  const goBack = () => setScreen("Home");

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.container, { backgroundColor }]} edges={['top', 'bottom']}>
        <View style={{ flex: 1, width: "100%" }}>
          {screen === "Home" && <Home navigate={goToScreen} />}
          {screen === "Ukraine" && <UkraineTimer goBack={goBack} />}
          {screen === "Other" && <OtherTimers goBack={goBack} />}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});