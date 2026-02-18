import { View, Text, StyleSheet, ColorValue } from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";

type StatsCardsProps = {
  number: number;
  icon: keyof typeof Ionicons.glyphMap;
  caption: string;

  bgColor?: ColorValue;
  borderColor?: ColorValue;
  textColor?: ColorValue;
  iconColor?: ColorValue;
};

const StatsCards = ({
  number,
  icon,
  caption,
  bgColor = "#FFE4EC",
  borderColor = "#FF4D6D",
  textColor = "#000",
  iconColor = "#000",
}: StatsCardsProps) => {
  return (
    <View
      style={[
        styles.StatsCardContainer,
        { backgroundColor: bgColor, borderColor: borderColor },
      ]}
    >
      <View style={styles.StatsCardTopTitle}>
        <Text style={[styles.StatsCardTitle, { color: textColor }]}>
          {number}
        </Text>

        <Ionicons name={icon} size={30} color={iconColor} />
      </View>

      <Text style={[styles.StatsCardCaption, { color: textColor }]}>
        {caption}
      </Text>
    </View>
  );
};

export default StatsCards;

const styles = StyleSheet.create({
  StatsCardContainer: {
    width: 170,
    height: 140,
    margin: 2,
    padding: 14,
    borderWidth: 2,
    borderRadius: 15,
  },

  StatsCardTopTitle: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: "45%",
  },

  StatsCardTitle: {
    fontSize: 32,
    fontWeight: "bold",
  },

  StatsCardCaption: {
    fontSize: 18,
  },
});
