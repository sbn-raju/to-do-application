import { View, Text, StyleSheet } from "react-native";
import React from "react";
import StatsCards from "./StatsCards";

const MainCard = () => {
  return (
    <View style={styles.MaincardContainer}>
      <Text style={styles.MaincardTitle}>Dashboard</Text>
      <View style={styles.MaincardStatsContainer}>
        <View style={styles.MaincardStatsAboveContainer}>
          <StatsCards
            number={45}
            icon="home"
            caption="Total"
            bgColor="#E3F2FD"
            borderColor="#1E88E5"
            textColor="#0D47A1"
            iconColor="#1E88E5"
          />
          <StatsCards
            number={25}
            icon="location"
            caption="In Progress"
            bgColor="#E8F5E9"
            borderColor="#43A047"
            textColor="#1B5E20"
            iconColor="#43A047"
          />
        </View>
        <View style={styles.MaincardStatsBelowContainer}>
          <StatsCards
            number={8}
            icon="hourglass"
            caption="Pending"
            bgColor="#FFF8E1"
            borderColor="#FBC02D"
            textColor="#F57F17"
            iconColor="#FBC02D"
          />
          <StatsCards
            number={12}
            icon="compass"
            caption="Completed"
            bgColor="#FDECEA"
            borderColor="#E53935"
            textColor="#B71C1C"
            iconColor="#E53935"
          />
        </View>
      </View>
    </View>
  );
};

export default MainCard;

const styles = StyleSheet.create({
  MaincardContainer: {
    padding: 14,
  },
  MaincardTitle: {
    fontSize: 18,
    fontWeight: 900,
  },
  MaincardStatsContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  MaincardStatsAboveContainer: {
    display: "flex",
    flexDirection: "row",
  },
  MaincardStatsBelowContainer: {
    display: "flex",
    flexDirection: "row",
  },
});
