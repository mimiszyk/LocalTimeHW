import React, { useEffect, useState } from "react";
import { View, Text, Button } from "react-native";

const UkraineTimer = ({ goBack }) => {
  const refreshIntervalWork = 1000;
  const refreshIntervalStop = Math.pow(refreshIntervalWork, 3);

  const [kyivTime, setKyivTime] = useState(new Date());
  const [intervalTime, setIntervalTime] = useState(refreshIntervalWork);

  useEffect(() => {
    const timer = setInterval(() => {
      setKyivTime(new Date());
    }, intervalTime);
    return () => clearInterval(timer);
  }, [intervalTime]);

  const formatTime = (date) =>
    date.toLocaleString("en-GB", {
      timeZone: "Europe/Kyiv",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

  return (
    <View style={{ alignItems: "center", marginTop: 50 }}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>
        Ukraine (Kyiv): {formatTime(kyivTime)}
      </Text>
      <Button
        title={intervalTime === refreshIntervalWork ? "Stop" : "Start"}
        onPress={() =>
          setIntervalTime((prev) =>
            prev === refreshIntervalWork ? refreshIntervalStop : refreshIntervalWork
          )
        }
      />
      <View style={{ marginTop: 30 }}>
        <Button title="Back" onPress={goBack} />
      </View>
    </View>
  );
};

export default UkraineTimer;