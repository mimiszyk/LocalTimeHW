import React, { useEffect, useState } from "react";
import { View, Text, Button } from "react-native";

const OtherTimers = ({ goBack }) => {
  const refreshIntervalWork = 1000;
  const refreshIntervalStop = Math.pow(refreshIntervalWork, 3);

  const clocks = [
    { name: "Washington", timeZone: "America/New_York", color: "black" },
    { name: "UTC", timeZone: "UTC", color: "black" },
    { name: "Hong Kong", timeZone: "Asia/Hong_Kong", color: "black" },
  ];

  // Use state for each clock interval and time
  const [times, setTimes] = useState(
    clocks.map(() => ({ date: new Date(), interval: refreshIntervalWork }))
  );

  useEffect(() => {
    const timers = clocks.map((clock, index) =>
      setInterval(() => {
        setTimes((prev) => {
          const newTimes = [...prev];
          newTimes[index] = { ...newTimes[index], date: new Date() };
          return newTimes;
        });
      }, times[index].interval)
    );
    return () => timers.forEach((t) => clearInterval(t));
  }, [times]);

  const toggleInterval = (index) => {
    setTimes((prev) => {
      const newTimes = [...prev];
      newTimes[index].interval =
        newTimes[index].interval === refreshIntervalWork
          ? refreshIntervalStop
          : refreshIntervalWork;
      return newTimes;
    });
  };

  const formatTime = (date, timeZone) =>
    date.toLocaleString("en-GB", {
      timeZone,
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

  return (
    <View style={{ alignItems: "center", marginTop: 20 }}>
      {clocks.map((clock, index) => (
        <View key={clock.name} style={{ marginBottom: 10 }}>
          <Text style={{ fontSize: 15, color: clock.color, marginBottom: 5 }}>
            {clock.name}: {formatTime(times[index].date, clock.timeZone)}
          </Text>
          <Button
            title={times[index].interval === refreshIntervalWork ? "Stop" : "Start"}
            onPress={() => toggleInterval(index)}
          />
        </View>
      ))}
      <View style={{ marginTop: 20 }}>
        <Button title="Back" onPress={goBack} />
      </View>
    </View>
  );
};

export default OtherTimers;