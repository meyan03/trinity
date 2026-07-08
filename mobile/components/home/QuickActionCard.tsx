import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, AccessibilityInfo } from "react-native";
import { Feather } from "@expo/vector-icons";

interface QuickActionCardProps {
  icon: any;
  title: string;
  subtitle: string;
  darkMode?: boolean;
  onPress?: () => void;
}

export default function QuickActionCard({
  icon,
  title,
  subtitle,
  darkMode = false,
  onPress,
}: QuickActionCardProps) {
  const accessibilityLabel = `Action rapide: ${title}, ${subtitle}`;

  return (
    <TouchableOpacity
      style={[styles.actionCard, darkMode && styles.actionCardDark]}
      onPress={() => {
        onPress?.();
        AccessibilityInfo.announceForAccessibility(`Action rapide ${title} sélectionnée.`);
      }}
      accessible={true}
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={`Touchez pour ${title.toLowerCase()}`}
    >
      <View style={styles.iconContainer} accessible={false}>
        <Feather name={icon} size={24} color={darkMode ? "white" : "black"} />
      </View>
      <View style={styles.textContainer} accessible={false}>
        <Text style={[styles.title, darkMode && styles.titleDark]}>
          {title}
        </Text>
        <Text style={[styles.subtitle, darkMode && styles.subtitleDark]}>
          {subtitle}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  actionCard: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 15,
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    marginBottom: 10,
  },
  actionCardDark: {
    backgroundColor: "#000",
  },
  pressed: {
    opacity: 0.7, // ✅ Added feedback for press interaction
  },
  iconContainer: {
    width: 40,
    alignItems: "center",
  },
  textContainer: {
    flex: 1,
    marginLeft: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
  },
  titleDark: {
    color: "#fff",
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
  subtitleDark: {
    color: "#ddd",
  },
});